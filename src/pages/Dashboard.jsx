import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaBaby, FaPhoneAlt, FaEnvelope, FaCalendarAlt, FaClock, FaCalendarCheck, FaRegWindowClose, FaHistory, FaCheckCircle, FaTrashAlt, FaPen, FaCoins, FaTimes, FaMapMarkerAlt, FaIdBadge, FaSignOutAlt, FaArrowRight, FaHome, FaChartBar, FaClipboardList } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/dashboard.css';

const MOCK_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'];

/* ─── Animation Variants ─── */
const pageVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const statCardVariant = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const tabContentVariant = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.2 } },
};

const bookingCardVariant = {
  hidden: { opacity: 0, x: -15 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.07, duration: 0.35, ease: 'easeOut' },
  }),
};

export default function Dashboard() {
  const { bookings, cancelBooking, rescheduleBooking, centres, logout, userProfile, isAuthenticated, addToast } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('upcoming');

  // Reschedule Modal State
  const [rescheduleTargetId, setRescheduleTargetId] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('');
  const [rescheduleError, setRescheduleError] = useState('');

  // Segregate Bookings
  const upcomingBookings = bookings.filter((b) => b.status === 'upcoming');
  const pastBookings = bookings.filter((b) => b.status === 'completed');
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');

  const getTargetList = () => {
    switch (activeTab) {
      case 'completed': return pastBookings;
      case 'cancelled': return cancelledBookings;
      default: return upcomingBookings;
    }
  };

  const currentList = getTargetList();

  // Stats data
  const statsData = [
    { icon: <FaClipboardList />, count: bookings.length, label: 'Total Bookings', color: 'primary' },
    { icon: <FaCalendarCheck />, count: upcomingBookings.length, label: 'Upcoming Tours', color: 'secondary' },
    { icon: <FaCheckCircle />, count: pastBookings.length, label: 'Completed Tours', color: 'success' },
    { icon: <FaCoins />, count: 150, label: 'Reward Points', color: 'warning' },
  ];

  // Profile fallback
  const profileInfo = userProfile || (bookings.length > 0 ? {
    username: bookings[0].parentName.toLowerCase().replace(/\s+/g, '_'),
    name: bookings[0].parentName,
    email: bookings[0].email,
    phone: bookings[0].phone,
    address: 'Not set yet',
  } : {
    username: 'parent_user',
    name: 'Parent Name',
    email: 'parent@example.com',
    phone: '9999999999',
    address: 'Not set yet',
  });

  // Tab definitions
  const tabs = [
    { key: 'upcoming', label: 'Upcoming', icon: <FaCalendarCheck />, count: upcomingBookings.length },
    { key: 'completed', label: 'Completed', icon: <FaHistory />, count: pastBookings.length },
    { key: 'cancelled', label: 'Cancelled', icon: <FaRegWindowClose />, count: cancelledBookings.length },
  ];

  const handleOpenReschedule = (booking) => {
    setRescheduleTargetId(booking.id);
    setNewDate(booking.date);
    setNewSlot(booking.timeSlot);
    setRescheduleError('');
  };

  const handleSaveReschedule = (e) => {
    e.preventDefault();
    if (!newDate) { setRescheduleError('Please pick a new date'); return; }
    if (!newSlot) { setRescheduleError('Please choose a new time slot'); return; }

    const selectedDate = new Date(newDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) { setRescheduleError('Appointment date must be in the future'); return; }

    rescheduleBooking(rescheduleTargetId, newDate, newSlot);
    setRescheduleTargetId(null);
    if (addToast) addToast('Tour rescheduled successfully!', 'success');
  };

  return (
    <motion.div
      className="dashboard-page"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >

        <div className="section-container">

          {/* ═══════════════ A. WELCOME BANNER ═══════════════ */}
          <motion.div
            className="dash-welcome-banner glass-container"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="dash-welcome-content">
            <h1 className="dash-welcome-title">
              Welcome back, {profileInfo.name?.split(' ')[0] || 'Parent'}! <span className="wave-emoji">👋</span>
            </h1>
            <p className="dash-welcome-subtitle">Here's your tour booking overview</p>
          </div>
        </motion.div>

        {/* ═══════════════ B. STATS OVERVIEW CARDS ═══════════════ */}
        <motion.div
          className="dash-stats-row"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`dash-stat-card dash-stat-${stat.color}`}
              variants={statCardVariant}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <div className={`dash-stat-icon-wrap dash-stat-icon-${stat.color}`}>
                {stat.icon}
              </div>
              <div className="dash-stat-info">
                <span className="dash-stat-count">{stat.count}</span>
                <span className="dash-stat-label">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ═══════════════ C. TWO-COLUMN LAYOUT ═══════════════ */}
        <div className="dash-main-grid">

          {/* ─── Left Column: Profile Card ─── */}
          <motion.div
            className="dash-profile-card glass-card"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="dash-profile-header">
              <div className="dash-avatar-circle">
                <FaUser />
              </div>
              <h3 className="dash-profile-name">{profileInfo.name}</h3>
              <span className="dash-profile-badge">
                <span className="dash-badge-dot"></span>
                Active Parent
              </span>
            </div>

            <div className="dash-profile-divider"></div>

            <div className="dash-profile-details">
              <div className="dash-detail-row">
                <div className="dash-detail-icon-wrap"><FaIdBadge /></div>
                <div className="dash-detail-text">
                  <span className="dash-detail-label">Username</span>
                  <span className="dash-detail-value">{profileInfo.username || 'parent_user'}</span>
                </div>
              </div>

              <div className="dash-detail-row">
                <div className="dash-detail-icon-wrap"><FaEnvelope /></div>
                <div className="dash-detail-text">
                  <span className="dash-detail-label">Email Address</span>
                  <span className="dash-detail-value">{profileInfo.email}</span>
                </div>
              </div>

              <div className="dash-detail-row">
                <div className="dash-detail-icon-wrap"><FaPhoneAlt /></div>
                <div className="dash-detail-text">
                  <span className="dash-detail-label">Mobile Number</span>
                  <span className="dash-detail-value">+91 {profileInfo.phone}</span>
                </div>
              </div>

              <div className="dash-detail-row">
                <div className="dash-detail-icon-wrap"><FaMapMarkerAlt /></div>
                <div className="dash-detail-text">
                  <span className="dash-detail-label">Address</span>
                  <span className="dash-detail-value">{profileInfo.address || 'Not set yet'}</span>
                </div>
              </div>
            </div>

            <div className="dash-profile-divider"></div>

            <div className="dash-profile-actions">
              <Link to="/account" className="dash-edit-profile-btn">
                <FaPen /> Edit Profile
              </Link>
              <button onClick={logout} className="dash-signout-btn">
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </motion.div>

          {/* ─── Right Column: Bookings Management ─── */}
          <motion.div
            className="dash-bookings-card glass-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {/* Tab Bar */}
            <div className="dash-tabs-bar">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`dash-tab-btn ${activeTab === tab.key ? 'dash-tab-active' : ''}`}
                >
                  {tab.icon}
                  <span className="dash-tab-label">{tab.label}</span>
                  <span className="dash-tab-count">{tab.count}</span>
                  {activeTab === tab.key && (
                    <motion.div
                      className="dash-tab-indicator"
                      layoutId="tabIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="dash-tab-content">
              <AnimatePresence mode="wait">
                {currentList.length > 0 ? (
                  <motion.div
                    key={activeTab}
                    variants={tabContentVariant}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="dash-bookings-list"
                  >
                    {currentList.map((booking, index) => {
                      const branch = centres.find(c => c.id === booking.centreId);
                      return (
                        <motion.div
                          key={booking.id}
                          className="dash-booking-item"
                          custom={index}
                          variants={bookingCardVariant}
                          initial="hidden"
                          animate="visible"
                          whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
                        >
                          <div className="dash-booking-main">
                            <div className="dash-booking-header-row">
                              <h4 className="dash-booking-centre">{branch?.name || 'Centre Tour'}</h4>
                              {booking.status === 'completed' && (
                                <span className="dash-status-pill dash-status-completed">
                                  <FaCheckCircle /> Completed
                                </span>
                              )}
                              {booking.status === 'cancelled' && (
                                <span className="dash-status-pill dash-status-cancelled">
                                  <FaTimes /> Cancelled
                                </span>
                              )}
                              {booking.status === 'upcoming' && (
                                <span className="dash-status-pill dash-status-upcoming">
                                  <FaCalendarCheck /> Upcoming
                                </span>
                              )}
                            </div>

                            {branch?.address && (
                              <p className="dash-booking-address">
                                <FaMapMarkerAlt /> {branch.address}
                              </p>
                            )}

                            <div className="dash-booking-meta">
                              <span className="dash-meta-chip">
                                <FaCalendarAlt /> {booking.date}
                              </span>
                              <span className="dash-meta-chip">
                                <FaClock /> {booking.timeSlot}
                              </span>
                              <span className="dash-meta-chip">
                                <FaBaby /> {booking.childName} (Age {booking.childAge})
                              </span>
                            </div>

                            {booking.notes && (
                              <p className="dash-booking-notes">
                                <strong>Notes:</strong> {booking.notes}
                              </p>
                            )}
                          </div>

                          {booking.status === 'upcoming' && (
                            <div className="dash-booking-actions">
                              <button
                                onClick={() => handleOpenReschedule(booking)}
                                className="dash-action-btn dash-action-reschedule"
                                aria-label="Reschedule Appointment"
                              >
                                <FaPen /> Reschedule
                              </button>
                              <button
                                onClick={() => cancelBooking(booking.id)}
                                className="dash-action-btn dash-action-cancel"
                                aria-label="Cancel Appointment"
                              >
                                <FaTrashAlt /> Cancel
                              </button>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty-state"
                    variants={tabContentVariant}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="dash-empty-state"
                  >
                    <div className="dash-empty-icon">
                      {activeTab === 'upcoming' ? <FaCalendarAlt /> : activeTab === 'completed' ? <FaCheckCircle /> : <FaRegWindowClose />}
                    </div>
                    <h3 className="dash-empty-title">No {activeTab} tours found</h3>
                    <p className="dash-empty-text">
                      {activeTab === 'upcoming'
                        ? "You don't have any upcoming tour visits. Book a centre tour to get started!"
                        : activeTab === 'completed'
                        ? 'No completed tours yet. Your visited tours will appear here.'
                        : 'No cancelled bookings. Great — all your plans are intact!'}
                    </p>
                    <div className="dash-empty-actions">
                      {activeTab === 'upcoming' && (
                        <Link to="/booking" className="glass-btn glass-btn-primary">
                          <FaCalendarAlt /> Book a Tour
                        </Link>
                      )}
                      <Link to="/centres" className="glass-btn glass-btn-secondary">
                        <FaMapMarkerAlt /> Browse Centres
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════ E. QUICK ACTIONS ROW ═══════════════ */}
        <motion.div
          className="dash-quick-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link to="/booking" className="dash-quick-btn dash-quick-primary">
            <FaCalendarAlt />
            <span>Book New Tour</span>
            <FaArrowRight className="dash-quick-arrow" />
          </Link>
          <Link to="/centres" className="dash-quick-btn dash-quick-secondary">
            <FaHome />
            <span>Browse Centres</span>
            <FaArrowRight className="dash-quick-arrow" />
          </Link>
          <Link to="/account" className="dash-quick-btn dash-quick-accent">
            <FaUser />
            <span>View Account</span>
            <FaArrowRight className="dash-quick-arrow" />
          </Link>
        </motion.div>

      </div>

      {/* ═══════════════ D. RESCHEDULE MODAL ═══════════════ */}
      <AnimatePresence>
        {rescheduleTargetId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="dash-modal-overlay"
            onClick={() => setRescheduleTargetId(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="dash-modal-box glass-container"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dash-modal-header">
                <div className="dash-modal-title-row">
                  <FaCalendarAlt className="dash-modal-icon" />
                  <h3>Reschedule Tour Visit</h3>
                </div>
                <button
                  onClick={() => setRescheduleTargetId(null)}
                  className="dash-modal-close"
                  aria-label="Close Reschedule Modal"
                >
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSaveReschedule} className="dash-modal-form">
                <div className="form-group">
                  <label className="form-label">
                    <FaCalendarAlt /> Choose New Date
                  </label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="glass-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FaClock /> Choose New Time Slot
                  </label>
                  <select
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value)}
                    className="glass-input"
                    required
                  >
                    <option value="">-- Select Time Slot --</option>
                    {MOCK_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

                {rescheduleError && <p className="error-text">{rescheduleError}</p>}

                <div className="dash-modal-footer">
                  <button
                    type="button"
                    onClick={() => setRescheduleTargetId(null)}
                    className="glass-btn"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="glass-btn glass-btn-primary"
                  >
                    <FaCalendarCheck /> Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

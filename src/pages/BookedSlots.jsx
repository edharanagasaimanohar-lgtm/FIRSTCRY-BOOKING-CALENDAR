import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarCheck, FaHistory, FaRegWindowClose, FaCalendarAlt, FaChevronLeft, FaMapMarkerAlt, FaClock, FaSchool } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/dashboard.css';

const tabVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25 } }
};

export default function BookedSlots() {
  const { bookings, centres, userProfile } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingBookings = bookings.filter((b) => b.status === 'upcoming');
  const pastBookings = bookings.filter((b) => b.status === 'completed');
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');

  const tabs = [
    { key: 'upcoming', label: 'Upcoming', icon: <FaCalendarCheck />, count: upcomingBookings.length },
    { key: 'completed', label: 'Completed', icon: <FaHistory />, count: pastBookings.length },
    { key: 'cancelled', label: 'Cancelled', icon: <FaRegWindowClose />, count: cancelledBookings.length }
  ];

  const currentList = activeTab === 'completed' ? pastBookings : activeTab === 'cancelled' ? cancelledBookings : upcomingBookings;
  const profileName = userProfile?.name || 'Parent';

  return (
    <div className="dashboard-page booked-slots-page">
      <div className="section-container">
        <div className="section-header">
          <h1 className="section-title text-center">Booked Slots</h1>
          <p className="section-subtitle text-center">
            Track your scheduled visits, completed tours, and cancellations from one page.
          </p>
        </div>

        <motion.div
          className="dashboard-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="dashboard-left-col">
            <div className="glass-card profile-card">
              <div className="profile-header">
                <div className="profile-avatar-container">
                  <FaSchool />
                </div>
                <h3 className="profile-name">{profileName}</h3>
                <span className="profile-tag">Booked Slots Overview</span>
              </div>

              <div className="profile-divider"></div>
              <div className="profile-details-list">
                <div className="profile-detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <div>
                    <span className="detail-label">Upcoming Reservations</span>
                    <span className="detail-value">{upcomingBookings.length}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaHistory className="detail-icon" />
                  <div>
                    <span className="detail-label">Completed Visits</span>
                    <span className="detail-value">{pastBookings.length}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaRegWindowClose className="detail-icon" />
                  <div>
                    <span className="detail-label">Cancelled Visits</span>
                    <span className="detail-value">{cancelledBookings.length}</span>
                  </div>
                </div>
              </div>

              <div className="profile-divider"></div>
              <div className="empty-bookings-state text-center">
                <p>Use the tabs to switch between upcoming bookings, completed tours, and cancelled visits.</p>
                <div className="empty-actions-row mt-4">
                  <Link to="/dashboard" className="glass-btn glass-btn-secondary">
                    <FaChevronLeft /> Dashboard
                  </Link>
                  <Link to="/account" className="glass-btn glass-btn-primary">
                    Account
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-right-col">
            <div className="glass-card visits-card">
              <div className="tabs-header">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                  >
                    {tab.icon}
                    {tab.label}
                    <span className="tab-count">{tab.count}</span>
                  </button>
                ))}
              </div>

              <div className="tab-content-area mt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    variants={tabVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="dashboard-list-wrapper"
                  >
                    {currentList.length > 0 ? (
                      currentList.map((booking, index) => {
                        const centre = centres.find((c) => c.id === booking.centreId);
                        return (
                          <motion.div
                            key={booking.id}
                            className="booking-item-card"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <div className="booking-item-header">
                              <span className={`booking-status-pill booking-status-${booking.status}`}>
                                {booking.status.toUpperCase()}
                              </span>
                              <h3>{centre?.name || 'Booked Centre'}</h3>
                            </div>
                            <div className="booking-item-grid">
                              <div>
                                <strong>Date</strong>
                                <p>{booking.date}</p>
                              </div>
                              <div>
                                <strong>Time</strong>
                                <p>{booking.timeSlot}</p>
                              </div>
                              <div>
                                <strong>Child</strong>
                                <p>{booking.childName} (Age {booking.childAge})</p>
                              </div>
                              <div>
                                <strong>Location</strong>
                                <p>{centre?.area || 'Unknown'}</p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })
                    ) : (
                      <div className="empty-booking-list text-center">
                        <p>No {activeTab} bookings found yet.</p>
                        <Link to="/booking" className="glass-btn glass-btn-primary mt-3">
                          <FaClock /> Book a Slot
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

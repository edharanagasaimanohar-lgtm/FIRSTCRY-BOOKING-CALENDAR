import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaHome, FaIdBadge, FaCalendarAlt, FaSignOutAlt, FaChevronLeft, FaBaby, FaHistory, FaRegWindowClose } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/dashboard.css';

export default function Account() {
  const { userProfile, bookings, logout } = useContext(AppContext);

  const profile = userProfile || {
    username: 'parent_user',
    name: 'Parent Name',
    email: 'parent@example.com',
    phone: '9999999999',
    address: 'Not set yet',
    childName: 'Child Name',
    childAge: '3'
  };

  const totalBookings = bookings.length;
  const upcomingBookings = bookings.filter((booking) => booking.status === 'upcoming').length;
  const completedBookings = bookings.filter((booking) => booking.status === 'completed').length;
  const cancelledBookings = bookings.filter((booking) => booking.status === 'cancelled').length;

  return (
    <div className="dashboard-page account-page">
      <div className="section-container">
        <div className="section-header">
          <h1 className="section-title text-center">Account Holder</h1>
          <p className="section-subtitle text-center">
            Manage your parent profile and personal account details.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="dashboard-grid"
        >
          <div className="dashboard-left-col">
            <div className="glass-card profile-card">
              <div className="profile-header">
                <div className="profile-avatar-container">
                  <FaUser />
                </div>
                <h3 className="profile-name">{profile.name}</h3>
                <span className="profile-tag">Account Holder</span>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-details-list">
                <div className="profile-detail-item">
                  <FaIdBadge className="detail-icon" />
                  <div>
                    <span className="detail-label">Username</span>
                    <span className="detail-value">{profile.username}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaEnvelope className="detail-icon" />
                  <div>
                    <span className="detail-label">Email Address</span>
                    <span className="detail-value">{profile.email}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaHome className="detail-icon" />
                  <div>
                    <span className="detail-label">Address</span>
                    <span className="detail-value">{profile.address}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaBaby className="detail-icon" />
                  <div>
                    <span className="detail-label">Child Details</span>
                    <span className="detail-value">{profile.childName} (Age {profile.childAge})</span>
                  </div>
                </div>
              </div>

              <div className="profile-divider"></div>

              <button
                onClick={logout}
                className="glass-btn w-full justify-center mt-4 profile-logout-btn"
              >
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>

          <div className="dashboard-right-col">
            <div className="glass-card visits-card">
              <h2 className="step-title">Booking & Account Summary</h2>

              <div className="profile-details-list mt-4">
                <div className="profile-detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <div>
                    <span className="detail-label">Total Bookings</span>
                    <span className="detail-value">{totalBookings}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <div>
                    <span className="detail-label">Upcoming Visits</span>
                    <span className="detail-value">{upcomingBookings}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaHistory className="detail-icon" />
                  <div>
                    <span className="detail-label">Completed Visits</span>
                    <span className="detail-value">{completedBookings}</span>
                  </div>
                </div>
                <div className="profile-detail-item">
                  <FaRegWindowClose className="detail-icon" />
                  <div>
                    <span className="detail-label">Cancelled Visits</span>
                    <span className="detail-value">{cancelledBookings}</span>
                  </div>
                </div>
              </div>

              <div className="profile-divider"></div>
              <div className="empty-bookings-state text-center">
                <p>
                  View your personal profile and access your booked slots from the dedicated page below.
                </p>
                <div className="empty-actions-row mt-4">
                  <Link to="/dashboard" className="glass-btn glass-btn-secondary">
                    <FaChevronLeft /> Dashboard
                  </Link>
                  <Link to="/booked-slots" className="glass-btn glass-btn-primary">
                    <FaCalendarAlt /> Booked Slots
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

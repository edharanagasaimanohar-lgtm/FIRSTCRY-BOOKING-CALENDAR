import React, { useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPrint, FaArrowLeft, FaCalendarAlt, FaSchool, FaUser, FaBaby, FaClock, FaIdCard, FaBuilding } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/confirmation.css';

// Custom Confetti Particle Generator
const CONFETTI_COLORS = ['#f97316', '#3b82f6', '#ec4899', '#10b981', '#fbbf24'];
const PARTICLE_COUNT = 45;

export default function Confirmation() {
  const { bookingId } = useParams();
  const { bookings, centres } = useContext(AppContext);

  const booking = bookings.find((b) => b.id === bookingId);

  // Auto trigger print dialogue helper
  const handlePrint = () => {
    window.print();
  };

  if (!booking) {
    return (
      <div className="confirmation-page error-state">
        <div className="section-container text-center">
          <div className="glass-container error-card">
            <h2>Booking Not Found</h2>
            <p>We could not find a tour booking matching this ID. It may have been cancelled or expired.</p>
            <Link to="/" className="glass-btn glass-btn-primary mt-4">
              <FaArrowLeft /> Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const centre = centres.find((c) => c.id === booking.centreId);

  return (
    <div className="confirmation-page">
      {/* Confetti Shower Container */}
      <div className="confetti-overlay no-print">
        {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
          const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
          const xStart = Math.random() * 100; // % width
          const delay = Math.random() * 2; // seconds
          const duration = 2.5 + Math.random() * 2; // seconds
          const size = 6 + Math.random() * 8; // px

          return (
            <motion.div
              key={i}
              className="confetti-particle"
              style={{
                backgroundColor: color,
                left: `${xStart}%`,
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px'
              }}
              initial={{ y: -50, opacity: 1, rotate: 0 }}
              animate={{ 
                y: '105vh', 
                opacity: 0,
                rotate: 360,
                x: Math.random() > 0.5 ? 50 : -50 
              }}
              transition={{
                delay: delay,
                duration: duration,
                ease: 'easeOut',
                repeat: 0
              }}
            />
          );
        })}
      </div>

      <div className="section-container">
        <div className="confirmation-wrapper">
          
          {/* Animated Success Badge */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="success-badge-container no-print"
          >
            <FaCheckCircle className="success-icon" />
            <h1 className="success-heading">Tour Visit Confirmed!</h1>
            <p className="success-subheading">
              Your appointment is registered. We have sent a confirmation copy to <strong>{booking.email}</strong>.
            </p>
          </motion.div>

          {/* High Fidelity Booking Ticket Voucher */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-container ticket-voucher"
          >
            <div className="ticket-header">
              <div className="ticket-brand">
                <FaSchool className="ticket-logo" />
                <span>FirstCry Intellitots Visit Ticket</span>
              </div>
              <div className="ticket-status-badge">
                Confirmed
              </div>
            </div>

            <div className="ticket-body">
              {/* Column 1: Basic Info */}
              <div className="ticket-details-grid">
                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaIdCard /> Booking Reference</span>
                  <span className="ticket-value monospace">{booking.id}</span>
                </div>

                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaBuilding /> School Branch</span>
                  <span className="ticket-value">{centre?.name || booking.centreName}</span>
                </div>

                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaCalendarAlt /> Date of Visit</span>
                  <span className="ticket-value">
                    {new Date(booking.date).toLocaleDateString('default', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaClock /> Preferred Time Slot</span>
                  <span className="ticket-value">{booking.timeSlot}</span>
                </div>

                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaUser /> Parent\'s Name</span>
                  <span className="ticket-value">{booking.parentName}</span>
                </div>

                <div className="ticket-meta-box">
                  <span className="ticket-label"><FaBaby /> Child Name & Age</span>
                  <span className="ticket-value">{booking.childName} (Age {booking.childAge})</span>
                </div>
              </div>

              {/* Sidebar decorative barcode */}
              <div className="ticket-barcode-sidebar no-print">
                <div className="barcode-stripes">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="barcode-stripe" 
                      style={{ width: `${1 + (i % 3)}px`, opacity: i % 4 === 0 ? 0.3 : 1 }}
                    />
                  ))}
                </div>
                <span className="barcode-number">{booking.id}</span>
              </div>
            </div>

            {/* Note/Notice footer */}
            <div className="ticket-footer">
              <p className="notice-header">💡 Important Visitor Guidelines</p>
              <ul className="notice-list">
                <li>Please arrive 10 minutes prior to your preferred slot of <strong>{booking.timeSlot}</strong>.</li>
                <li>Secure visitor parking is available at our main gate entrance.</li>
                <li>Child-proof masks are optional but encouraged during classroom transitions.</li>
              </ul>
            </div>
          </motion.div>

          {/* Post Booking Options */}
          <div className="confirmation-actions-row no-print">
            <Link to="/" className="glass-btn action-sub-btn">
              <FaArrowLeft /> Back to Dashboard
            </Link>
            <Link to="/dashboard" className="glass-btn glass-btn-secondary action-sub-btn">
              Manage Bookings
            </Link>
            <button 
              onClick={handlePrint} 
              className="glass-btn glass-btn-primary action-sub-btn"
            >
              <FaPrint /> Print / Save Ticket
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

import React, { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaStar, FaChild, FaClock, FaShieldAlt, FaCalendarAlt, FaChevronLeft, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/centreDetails.css';

export default function CentreDetails() {
  const { id } = useParams();
  const { centres } = useContext(AppContext);
  
  const centre = centres.find((c) => c.id === id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  if (!centre) {
    return (
      <div className="centre-details-page error-state">
        <div className="section-container text-center">
          <div className="glass-container error-card">
            <h2>Centre Not Found</h2>
            <p>The learning centre location you are trying to view does not exist or has been relocated.</p>
            <Link to="/centres" className="glass-btn glass-btn-primary mt-4">
              <FaArrowLeft /> Back to Centres
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="centre-details-page">
      {/* Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="section-container">
        {/* Navigation back link */}
        <div className="back-link-wrapper no-print">
          <Link to="/centres" className="back-link">
            <FaArrowLeft /> Back to Centres
          </Link>
        </div>

        {/* Centre Header */}
        <div className="details-header">
          <h1 className="centre-name-heading">{centre.name}</h1>
          <div className="details-meta-row">
            <div className="rating-badge">
              <FaStar className="star-icon" /> <span>{centre.rating} ({centre.reviews} reviews)</span>
            </div>
            <div className="meta-badge location">
              <FaMapMarkerAlt /> <span>{centre.city}, {centre.area}</span>
            </div>
            <div className="meta-badge timings">
              <FaClock /> <span>{centre.timings}</span>
            </div>
          </div>
        </div>

        {/* Main Details Grid */}
        <div className="details-grid">
          {/* Left Column: Media & Core Description */}
          <div className="details-left-col">
            {/* Gallery Component */}
            <div className="interactive-gallery">
              <div className="main-display-area" onClick={() => setLightboxImage(centre.images[activeImageIndex])}>
                <img 
                  src={centre.images[activeImageIndex]} 
                  alt={`${centre.name} display active view`} 
                  className="gallery-main-img" 
                />
                <div className="gallery-main-overlay">
                  <span>Click to Zoom</span>
                </div>
              </div>
              <div className="thumbnails-row">
                {centre.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`thumbnail-btn glass-container ${idx === activeImageIndex ? 'active' : ''}`}
                    aria-label={`View image thumbnail ${idx + 1}`}
                  >
                    <img src={img} alt={`${centre.name} thumbnail view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* About Philosophy */}
            <div className="glass-card details-card">
              <h2 className="card-section-title">Our Learning Philosophy</h2>
              <p className="philosophy-text">{centre.description}</p>
            </div>

            {/* Safety & Hygiene */}
            <div className="glass-card details-card">
              <h2 className="card-section-title"><FaShieldAlt className="title-icon text-pink" /> Safety & Hygiene Standards</h2>
              <p className="section-intro-text">
                At FirstCry Intellitots, we implement a multi-layered safety shield because your child\'s physical and emotional safety is our absolute priority.
              </p>
              <ul className="safety-checklist">
                {centre.safety.map((item, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="safety-item"
                  >
                    <FaCheckCircle className="check-icon" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Key Metrics & Sticky Visit Box */}
          <div className="details-right-col">
            {/* Sticky Tour Selector Box */}
            <div className="sticky-visit-box glass-card">
              <span className="sticky-box-price">School Tour visit</span>
              <h3 className="sticky-box-title">Schedule an Inspection</h3>
              <p className="sticky-box-desc">
                Book a personalized parent inquiry tour to explore classrooms, safety grids, outdoor splash zones, and discuss fee models.
              </p>
              
              <div className="sticky-box-divider"></div>

              <div className="sticky-quick-info">
                <div className="quick-info-row">
                  <FaMapMarkerAlt className="info-icon text-orange" />
                  <span>{centre.address}</span>
                </div>
                <div className="quick-info-row">
                  <FaPhoneAlt className="info-icon text-blue" />
                  <a href={`tel:${centre.phone}`}>{centre.phone}</a>
                </div>
                <div className="quick-info-row">
                  <FaEnvelope className="info-icon text-pink" />
                  <a href={`mailto:${centre.email}`}>{centre.email}</a>
                </div>
              </div>

              <Link 
                to={`/booking?centreId=${centre.id}`} 
                className="glass-btn glass-btn-primary sticky-booking-btn w-full text-center justify-center mt-2"
              >
                <FaCalendarAlt /> Book School Visit Now
              </Link>
            </div>

            {/* Facilities & Offerings */}
            <div className="glass-card details-card mt-6">
              <h3 className="card-section-title">Age Group Eligibility</h3>
              <div className="age-groups-tags">
                {centre.ageGroups.map((group, idx) => (
                  <div key={idx} className="age-group-tag glass-container">
                    <FaChild className="tag-icon text-blue" />
                    <span>{group}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* School Amenities */}
            <div className="glass-card details-card mt-6">
              <h3 className="card-section-title">Premium Amenities</h3>
              <div className="facilities-detail-grid">
                {centre.facilities.map((facility, idx) => (
                  <div key={idx} className="facility-detail-chip glass-container">
                    <FaCheckCircle className="chip-icon text-green" />
                    <span>{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-modal"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightboxImage} alt="Details Gallery Lightbox View" />
              <button 
                onClick={() => setLightboxImage(null)} 
                className="lightbox-close-btn"
                aria-label="Close Lightbox"
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

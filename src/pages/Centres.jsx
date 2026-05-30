import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaStar, FaChild, FaChevronRight, FaFilter, FaCalendarAlt } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/centres.css';

export default function Centres() {
  const { centres } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedAge, setSelectedAge] = useState('All');

  // Extract unique cities
  const cities = ['All', ...new Set(centres.map((c) => c.city))];

  // Age group filters mapping
  const ageFilters = [
    { label: 'All Age Groups', value: 'All' },
    { label: 'Toddlers (1-2 yrs)', value: 'Toddlers' },
    { label: 'Preschoolers (2-4 yrs)', value: 'Preschoolers' },
    { label: 'Daycare (1-6 yrs)', value: 'Daycare' }
  ];

  // Filter logic
  const filteredCentres = centres.filter((centre) => {
    const matchesSearch = centre.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          centre.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          centre.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCity = selectedCity === 'All' || centre.city === selectedCity;
    
    const matchesAge = selectedAge === 'All' || centre.ageGroups.some(group => group.includes(selectedAge));

    return matchesSearch && matchesCity && matchesAge;
  });

  return (
    <div className="centres-page">
      {/* Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="section-container">
        <div className="section-header">
          <h1 className="section-title text-center">Our Learning Centres</h1>
          <p className="section-subtitle text-center">
            Find the perfect FirstCry Intellitots branch near you. Explore smart environments, qualified educators, and secure play-zones.
          </p>
        </div>

        {/* Search and Filters Panel */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-container filters-panel"
        >
          <div className="filters-grid">
            {/* Search Input */}
            <div className="filter-item search-input-wrapper">
              <label className="form-label"><FaSearch /> Search Area / Centre Name</label>
              <div className="search-field-container">
                <input 
                  type="text" 
                  placeholder="e.g. HSR Layout, Pune..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="glass-input search-input"
                />
              </div>
            </div>

            {/* City Selection */}
            <div className="filter-item">
              <label className="form-label"><FaMapMarkerAlt /> City</label>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="glass-input"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Age Group Eligibility Selection */}
            <div className="filter-item">
              <label className="form-label"><FaChild /> Age Group</label>
              <select 
                value={selectedAge} 
                onChange={(e) => setSelectedAge(e.target.value)}
                className="glass-input"
              >
                {ageFilters.map((age) => (
                  <option key={age.value} value={age.value}>{age.label}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Centres Results Grid */}
        <div className="centres-results-section">
          <div className="results-header">
            <span className="results-count">
              Showing <strong>{filteredCentres.length}</strong> {filteredCentres.length === 1 ? 'centre' : 'centres'}
            </span>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredCentres.length > 0 ? (
              <motion.div 
                layout 
                className="centres-grid"
              >
                {filteredCentres.map((centre) => (
                  <motion.div
                    layout
                    key={centre.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card centre-card"
                  >
                    <div className="centre-card-img-wrapper">
                      <img src={centre.images[0]} alt={centre.name} className="centre-card-img" />
                      <div className="centre-card-badge-rating">
                        <FaStar className="star-icon" /> {centre.rating}
                      </div>
                      <div className="centre-card-badge-city">
                        {centre.city}
                      </div>
                    </div>

                    <div className="centre-card-content">
                      <h3 className="centre-card-title">{centre.name}</h3>
                      <p className="centre-card-address">
                        <FaMapMarkerAlt className="address-icon" /> {centre.address}
                      </p>

                      <div className="centre-card-info-row">
                        <div className="info-badge">
                          <FaChild className="info-icon" />
                          <span>{centre.ageGroups.length} Age Groups Offered</span>
                        </div>
                      </div>

                      {/* Facilities Preview */}
                      <div className="facilities-preview">
                        {centre.facilities.slice(0, 3).map((facility, idx) => (
                          <span key={idx} className="facility-preview-badge">{facility}</span>
                        ))}
                        {centre.facilities.length > 3 && (
                          <span className="facility-preview-badge-more">+{centre.facilities.length - 3} more</span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="centre-card-actions">
                        <Link 
                          to={`/centres/${centre.id}`} 
                          className="glass-btn centre-action-btn-view"
                        >
                          View Details <FaChevronRight />
                        </Link>
                        <Link 
                          to={`/booking?centreId=${centre.id}`} 
                          className="glass-btn glass-btn-primary centre-action-btn-book"
                        >
                          <FaCalendarAlt /> Book Visit
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="no-results glass-container text-center"
              >
                <h3>No centres found</h3>
                <p>Try clearing your search query or selecting a different city / age eligibility filter.</p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCity('All');
                    setSelectedAge('All');
                  }} 
                  className="glass-btn glass-btn-primary mt-4"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

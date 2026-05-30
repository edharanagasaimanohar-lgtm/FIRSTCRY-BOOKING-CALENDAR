import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaUser, FaBaby, FaEnvelope, FaPhoneAlt, FaStickyNote, FaSchool, FaArrowLeft, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/booking.css';

// Predefined Holidays for 2026
const HOLIDAYS_2026 = {
  '2026-06-25': 'Preschool Summer Carnival Holiday',
  '2026-07-04': 'Teacher Training Seminar Day',
  '2026-08-15': 'Independence Day celebration'
};

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'];

export default function Booking() {
  const { centres, addBooking, isAuthenticated, userPhone } = useContext(AppContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const queryCentreId = searchParams.get('centreId') || '';

  // Form Fields
  const [selectedCentre, setSelectedCentre] = useState(queryCentreId);
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // Default starting June 2026 for demonstration
  const [selectedDate, setSelectedDate] = useState(null); // 'YYYY-MM-DD'
  const [selectedSlot, setSelectedSlot] = useState('');

  // Validations & Errors
  const [errors, setErrors] = useState({});

  // Reset slot when date changes
  useEffect(() => {
    setSelectedSlot('');
  }, [selectedDate]);

  // Auto-fill phone coordinate if parent session is active
  useEffect(() => {
    if (isAuthenticated && userPhone) {
      setPhone(userPhone);
    }
  }, [isAuthenticated, userPhone]);

  // Adjust month navigation
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Helper to format Date to YYYY-MM-DD
  const formatDateString = (year, month, day) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  // Generate Days for Calendar Grid
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay(); // Day of the week (0-6)
    const totalDays = new Date(year, month + 1, 0).getDate(); // Number of days in month

    const days = [];

    // Empty paddings for first week offset
    for (let i = 0; i < firstDayIndex; i++) {
      days.push({ type: 'empty', id: `empty-${i}` });
    }

    // Actual month days
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = formatDateString(year, month, day);
      const tempDate = new Date(year, month, day);
      const isWeekend = tempDate.getDay() === 0 || tempDate.getDay() === 6;
      const isHoliday = HOLIDAYS_2026[dateStr] || null;
      
      // Slot Availability calculations based on date
      // Pseudo-random remaining counts for display
      let slotsLeft = 3;
      if (day % 5 === 0) slotsLeft = 0; // Slot Full!
      else if (day % 3 === 0) slotsLeft = 1; // 1 slot left
      else if (day % 2 === 0) slotsLeft = 4; // 4 slots left

      days.push({
        type: 'day',
        dayNum: day,
        dateStr,
        isWeekend,
        isHoliday,
        slotsLeft: isWeekend || isHoliday ? 0 : slotsLeft
      });
    }

    return days;
  };

  const calendarDays = getDaysInMonth();
  const currentMonthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Input Validation logic
  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!selectedCentre) tempErrors.centre = 'Please select a preschool centre branch';
    if (!parentName.trim()) tempErrors.parentName = 'Parent name is required';
    else if (parentName.trim().length < 3) tempErrors.parentName = 'Name must be at least 3 characters';

    if (!childName.trim()) tempErrors.childName = 'Child name is required';
    if (!childAge) tempErrors.childAge = 'Please select child age group';
    
    if (!email.trim()) tempErrors.email = 'Email address is required';
    else if (!emailRegex.test(email)) tempErrors.email = 'Please enter a valid email structure';

    if (!phone.trim()) tempErrors.phone = 'Mobile number is required';
    else if (!phoneRegex.test(phone)) tempErrors.phone = 'Please enter a valid 10-digit Indian mobile number';

    if (!selectedDate) tempErrors.date = 'Please select a tour visit date';
    if (!selectedSlot) tempErrors.slot = 'Please select a preferred time slot';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Form Submit Hook
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const chosenCentre = centres.find(c => c.id === selectedCentre);

    const bookingData = {
      parentName,
      childName,
      childAge,
      email,
      phone,
      date: selectedDate,
      timeSlot: selectedSlot,
      notes,
      centreId: selectedCentre,
      centreName: chosenCentre?.name || ''
    };

    const booking = addBooking(bookingData);
    navigate(`/confirmation/${booking.id}`);
  };

  return (
    <div className="booking-page">
      {/* Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="section-container">
        <div className="section-header">
          <h1 className="section-title text-center">Schedule a School Visit</h1>
          <p className="section-subtitle text-center">
            Pick a date and fill in visitor details. Walk through our spaces and interact with our expert faculties.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="booking-grid">
          
          {/* Left Side: Booking & Calendar Selection */}
          <div className="booking-left-panel">
            
            {/* Step 1: Branch Selection */}
            <div className="glass-card step-card">
              <h2 className="step-title"><span className="step-num">1</span> Choose Centre Location</h2>
              <div className="form-group mt-4">
                <label className="form-label"><FaSchool /> Selected Branch</label>
                <select
                  value={selectedCentre}
                  onChange={(e) => setSelectedCentre(e.target.value)}
                  className={`glass-input select-branch-dropdown ${errors.centre ? 'input-error' : ''}`}
                >
                  <option value="">-- Select a preschool branch --</option>
                  {centres.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.city})
                    </option>
                  ))}
                </select>
                {errors.centre && <span className="error-text"><FaExclamationTriangle /> {errors.centre}</span>}
              </div>
            </div>

            {/* Step 2: Custom Interactive Calendar */}
            <div className="glass-card step-card mt-6">
              <h2 className="step-title"><span className="step-num">2</span> Select Date & Time Slot</h2>
              
              {/* Custom Calendar Header */}
              <div className="calendar-header mt-4">
                <button 
                  type="button" 
                  onClick={handlePrevMonth} 
                  className="calendar-nav-btn"
                  aria-label="Previous Month"
                >
                  &larr;
                </button>
                <h3 className="calendar-month-title">{currentMonthName}</h3>
                <button 
                  type="button" 
                  onClick={handleNextMonth} 
                  className="calendar-nav-btn"
                  aria-label="Next Month"
                >
                  &rarr;
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="calendar-grid-wrapper mt-4">
                {/* Weekday Titles */}
                <div className="calendar-grid-weekdays">
                  <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                </div>

                <div className="calendar-grid-days">
                  {calendarDays.map((day) => {
                    if (day.type === 'empty') {
                      return <div key={day.id} className="calendar-day day-empty"></div>;
                    }

                    const isSelected = selectedDate === day.dateStr;
                    const isFull = day.slotsLeft === 0 && !day.isWeekend && !day.isHoliday;
                    
                    let dayClass = 'day-active';
                    if (day.isWeekend) dayClass = 'day-weekend';
                    else if (day.isHoliday) dayClass = 'day-holiday';
                    else if (isFull) dayClass = 'day-full';

                    return (
                      <motion.button
                        key={day.dateStr}
                        type="button"
                        whileHover={{ scale: day.isWeekend || day.isHoliday || isFull ? 1 : 1.05 }}
                        whileTap={{ scale: day.isWeekend || day.isHoliday || isFull ? 1 : 0.95 }}
                        onClick={() => {
                          if (!day.isWeekend && !day.isHoliday && !isFull) {
                            setSelectedDate(day.dateStr);
                          }
                        }}
                        className={`calendar-day ${dayClass} ${isSelected ? 'selected' : ''}`}
                        disabled={day.isWeekend || day.isHoliday || isFull}
                      >
                        <span className="day-number">{day.dayNum}</span>
                        
                        {/* Slot counter badges */}
                        {!day.isWeekend && !day.isHoliday && (
                          <span className={`slot-badge ${isFull ? 'full' : day.slotsLeft === 1 ? 'critical' : 'available'}`}>
                            {isFull ? 'Full' : `${day.slotsLeft} Left`}
                          </span>
                        )}
                        {day.isWeekend && <span className="slot-badge weekend">Closed</span>}
                        {day.isHoliday && <span className="slot-badge holiday">Holiday</span>}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {errors.date && <p className="error-text text-center mt-3"><FaExclamationTriangle /> {errors.date}</p>}

              {/* Time Slots Drawer */}
              <AnimatePresence>
                {selectedDate && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="slots-selector-container mt-6"
                  >
                    <div className="sticky-box-divider"></div>
                    <h4 className="slots-title-section"><FaClock /> Available Time Slots</h4>
                    <div className="slots-grid">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`slot-option-btn glass-container ${selectedSlot === slot ? 'selected' : ''}`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.slot && <p className="error-text mt-2"><FaExclamationTriangle /> {errors.slot}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: Visitor Information Validation Form */}
          <div className="booking-right-panel">
            <div className="glass-card step-card">
              <h2 className="step-title"><span className="step-num">3</span> Parents & Child Info</h2>
              
              <div className="visitor-form-fields mt-4">
                
                {/* Parent Name */}
                <div className="form-group">
                  <label className="form-label"><FaUser /> Parent\'s Full Name</label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Shalini Sen"
                    className={`glass-input ${errors.parentName ? 'input-error' : ''}`}
                  />
                  {errors.parentName && <span className="error-text"><FaExclamationTriangle /> {errors.parentName}</span>}
                </div>

                {/* Child Name & Age Row */}
                <div className="child-info-row">
                  <div className="form-group flex-1">
                    <label className="form-label"><FaBaby /> Child\'s Name</label>
                    <input
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="e.g. Aarav"
                      className={`glass-input ${errors.childName ? 'input-error' : ''}`}
                    />
                    {errors.childName && <span className="error-text"><FaExclamationTriangle /> {errors.childName}</span>}
                  </div>

                  <div className="form-group flex-1">
                    <label className="form-label"><FaBaby /> Child\'s Age</label>
                    <select
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      className={`glass-input ${errors.childAge ? 'input-error' : ''}`}
                    >
                      <option value="">-- Age --</option>
                      <option value="1">1 Year</option>
                      <option value="2">2 Years</option>
                      <option value="3">3 Years</option>
                      <option value="4">4 Years</option>
                      <option value="5">5 Years</option>
                      <option value="6">6 Years</option>
                    </select>
                    {errors.childAge && <span className="error-text"><FaExclamationTriangle /> {errors.childAge}</span>}
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="form-group">
                  <label className="form-label"><FaEnvelope /> Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. parent@example.com"
                    className={`glass-input ${errors.email ? 'input-error' : ''}`}
                  />
                  {errors.email && <span className="error-text"><FaExclamationTriangle /> {errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label"><FaPhoneAlt /> Indian Mobile Number</label>
                  <div className="phone-input-field">
                    <span className="country-prefix">+91</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="98765 43210"
                      className={`glass-input input-phone-digits ${errors.phone ? 'input-error' : ''}`}
                      disabled={isAuthenticated}
                    />
                  </div>
                  {errors.phone && <span className="error-text"><FaExclamationTriangle /> {errors.phone}</span>}
                </div>

                {/* Visitor Notes */}
                <div className="form-group">
                  <label className="form-label"><FaStickyNote /> Specific Inquiries / Special Requests (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Please share details regarding toddler food schedules, bus tracking networks, etc."
                    className="glass-input textarea-notes"
                    rows="3"
                  />
                </div>

                {/* Submit Booking visit CTA */}
                <button
                  type="submit"
                  className="glass-btn glass-btn-primary w-full justify-center booking-submit-cta mt-3"
                >
                  <FaCalendarAlt /> Confirm Visit Tour Appointment
                </button>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}

import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const MOCK_CENTRES = [
  {
    id: 'centre-blr-hsr',
    name: 'FirstCry Intellitots - HSR Layout',
    city: 'Bangalore',
    area: 'HSR Layout',
    address: 'Sector 3, 24th Main Road, HSR Layout, Bangalore - 560102',
    phone: '+91 98765 43210',
    email: 'hsr.intellitots@firstcry.com',
    rating: 4.9,
    reviews: 148,
    ageGroups: ['Toddlers (1-2 yrs)', 'Preschoolers (2-4 yrs)', 'Daycare (1-6 yrs)'],
    timings: '08:30 AM - 06:30 PM',
    images: [
      'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=800&q=80'
    ],
    facilities: ['CCTV Surveillance', 'Child-Proof Interiors', 'Pediatric First Aid', 'Nutritious Meals Included', 'Spacious Outdoor Play', 'AC Classrooms', 'Interactive Smart Boards'],
    safety: ['Biometric Access Control for staff & parents', '100% background-checked female support staff', 'Pediatric Nurse on call during operational hours', 'CCTV live feed access for parents'],
    description: 'FirstCry Intellitots HSR Layout offers a warm, inspiring environment where toddlers and young children embark on their foundational learning journey. Combining global pedagogical frameworks with high safety standards, we nurture your child\'s motor skills, emotional growth, and cognitive capabilities in our state-of-the-art facility.'
  },
  {
    id: 'centre-pne-kp',
    name: 'FirstCry Intellitots - Koregaon Park',
    city: 'Pune',
    area: 'Koregaon Park',
    address: 'Lane 5, Koregaon Park, Pune - 411001',
    phone: '+91 98765 43211',
    email: 'kp.intellitots@firstcry.com',
    rating: 4.8,
    reviews: 95,
    ageGroups: ['Toddlers (1-2 yrs)', 'Preschoolers (2-4 yrs)', 'Daycare (1-6 yrs)'],
    timings: '09:00 AM - 06:00 PM',
    images: [
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564981797816-1043d01ad536?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80'
    ],
    facilities: ['Safe Sensory Play Zones', 'Sandpit & Splash Pool', 'Montessori Math Labs', 'Air Purified Environment', 'Dedicated Dining Area', 'CCTV Coverage'],
    safety: ['Strict double-door check-in verification', 'RO-filtered drinking water systems', 'Fire sprinkler and alarm networks', 'Child psychologists available for consultations'],
    description: 'Nestled in the lush greenery of Koregaon Park, our centre balances classroom discoveries with extensive nature-based exploratory learning. Our sensory playgrounds, splash pools, and Montessori labs encourage children to engage their curiosity and build peer bonding under highly experienced teachers.'
  },
  {
    id: 'centre-hyd-gb',
    name: 'FirstCry Intellitots - Gachibowli',
    city: 'Hyderabad',
    area: 'Gachibowli',
    address: 'Telecom Nagar, Gachibowli, Hyderabad - 500032',
    phone: '+91 98765 43212',
    email: 'gachibowli.intellitots@firstcry.com',
    rating: 4.7,
    reviews: 112,
    ageGroups: ['Toddlers (1-2 yrs)', 'Preschoolers (2-4 yrs)', 'Daycare (1-6 yrs)'],
    timings: '08:00 AM - 07:00 PM',
    images: [
      'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564981797816-1043d01ad536?auto=format&fit=crop&w=800&q=80'
    ],
    facilities: ['Interactive Tech Corners', 'Music & Movement Studios', 'In-house Pediatrician Room', 'Steam Sanitized Toys', 'Indoor Gym', 'Nap Rooms for Toddlers'],
    safety: ['GPS-tracked school vans with female guards', 'Biweekly deep sanitation routines', 'Trained child-safety monitors', 'Smoke and gas leakage detectors'],
    description: 'Perfect for working parents, FirstCry Gachibowli offers extended daycare operations with fully equipped nap rooms, specialized nutrition, and tech-integrated curriculum. We emphasize STEM basics, linguistic progress, and physical coordination activities in a secure educational atmosphere.'
  },
  {
    id: 'centre-del-sk',
    name: 'FirstCry Intellitots - Saket',
    city: 'Delhi',
    area: 'Saket',
    address: 'J-Block, Saket District Centre, New Delhi - 110017',
    phone: '+91 98765 43213',
    email: 'saket.intellitots@firstcry.com',
    rating: 4.8,
    reviews: 130,
    ageGroups: ['Preschoolers (2-4 yrs)', 'Daycare (1-6 yrs)'],
    timings: '08:30 AM - 06:30 PM',
    images: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80'
    ],
    facilities: ['Spacious Library & Storytelling Pods', 'Lego Robotics Zones', 'Creative Arts Studio', 'Kid-friendly Kitchenette', 'Indoor Soft Play', 'Mini Theatre Room'],
    safety: ['Central air scrubbing and filtering', 'Strict child collection policies', 'Mandatory staff health monitoring', 'Anti-scuff vinyl flooring'],
    description: 'Located in south Delhi, our Saket branch promotes logical reasoning, literacy, and creative expression through a premium immersive curriculum. Our storytelling spaces, LEGO blocks studio, and art galleries allow children to explore, design, and share their unique creations.'
  }
];

const INITIAL_BOOKINGS = [
  {
    id: 'FC-83921-2026',
    parentName: 'Rohan Sharma',
    childName: 'Aarav Sharma',
    childAge: '3',
    email: 'rohan.sharma@example.com',
    phone: '9876543210',
    date: '2026-06-15',
    timeSlot: '11:00 AM',
    notes: 'Would like to inquire specifically about the daycare food menu and CCTV parent feed setup.',
    centreId: 'centre-blr-hsr',
    status: 'upcoming'
  },
  {
    id: 'FC-71029-2026',
    parentName: 'Priya Patel',
    childName: 'Riya Patel',
    childAge: '1.5',
    email: 'priya.patel@example.com',
    phone: '9123456789',
    date: '2026-05-10',
    timeSlot: '04:00 PM',
    notes: 'Toddler learning material and nap room inspection tour.',
    centreId: 'centre-pne-kp',
    status: 'completed'
  }
];

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Bookings State
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  // Active Toast Alerts State
  const [toasts, setToasts] = useState([]);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth_logged') === 'true';
  });

  const [userPhone, setUserPhone] = useState(() => {
    return localStorage.getItem('auth_phone') || '';
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('auth_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5177';

  // Login/Logout/Signup hooks
  const login = async (username, password) => {
    if (API_BASE_URL) {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username.trim(), password })
        });

        const result = await response.json();
        if (!response.ok) {
          const message = result?.message || 'Unable to sign in. Please check your credentials.';
          addToast(message, 'error');
          return { success: false, message };
        }

        const storedProfile = result.user;
        setIsAuthenticated(true);
        setUserPhone(storedProfile.phone || '');
        setUserProfile(storedProfile);
        localStorage.setItem('auth_logged', 'true');
        localStorage.setItem('auth_phone', storedProfile.phone || '');
        localStorage.setItem('auth_profile', JSON.stringify(storedProfile));
        addToast('Logged in successfully!', 'success');
        return { success: true };
      } catch (err) {
        const message = 'Unable to reach the backend. Please try again later.';
        addToast(message, 'error');
        return { success: false, message };
      }
    }

    const savedProfile = localStorage.getItem('auth_profile');
    const storedProfile = savedProfile ? JSON.parse(savedProfile) : userProfile;

    if (!storedProfile) {
      const message = 'No registered account found. Please sign up first.';
      addToast(message, 'warning');
      return { success: false, message };
    }

    if (storedProfile.username !== username.trim()) {
      const message = 'Username not found. Please sign up first.';
      addToast(message, 'error');
      return { success: false, message };
    }

    if (storedProfile.password !== password) {
      const message = 'Incorrect password. Please try again.';
      addToast(message, 'error');
      return { success: false, message };
    }

    setIsAuthenticated(true);
    setUserPhone(storedProfile.phone || '');
    setUserProfile(storedProfile);
    localStorage.setItem('auth_logged', 'true');
    localStorage.setItem('auth_phone', storedProfile.phone || '');
    addToast('Logged in successfully!', 'success');
    return { success: true };
  };

  const signupUser = async (profileData) => {
    if (API_BASE_URL) {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(profileData)
        });

        const result = await response.json();
        if (!response.ok) {
          const message = result?.message || 'Unable to register. Please try again.';
          addToast(message, 'error');
          return { success: false, message };
        }

        const storedProfile = result.user || profileData;
        setIsAuthenticated(true);
        setUserPhone(storedProfile.phone);
        setUserProfile(storedProfile);
        localStorage.setItem('auth_logged', 'true');
        localStorage.setItem('auth_phone', storedProfile.phone);
        localStorage.setItem('auth_profile', JSON.stringify(storedProfile));
        addToast('Registration completed successfully!', 'success');
        return { success: true };
      } catch (err) {
        const message = 'Unable to reach the backend. Please try again later.';
        addToast(message, 'error');
        return { success: false, message };
      }
    }

    setIsAuthenticated(true);
    setUserPhone(profileData.phone);
    setUserProfile(profileData);
    localStorage.setItem('auth_logged', 'true');
    localStorage.setItem('auth_phone', profileData.phone);
    localStorage.setItem('auth_profile', JSON.stringify(profileData));
    addToast('Registration completed successfully!', 'success');
    return { success: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserPhone('');
    setUserProfile(null);
    localStorage.removeItem('auth_logged');
    localStorage.removeItem('auth_phone');
    localStorage.removeItem('auth_profile');
    addToast('Logged out successfully.', 'info');
  };

  // Sync Theme with DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync Bookings with LocalStorage
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Theme Toggle Function
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    addToast('Theme switched successfully', 'success');
  };

  // Toast Handlers
  const addToast = (message, type = 'info') => {
    const id = Date.now().toString() + Math.random().toString().substr(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Booking CRUD Actions
  const addBooking = (bookingData) => {
    const newBooking = {
      id: `FC-${Math.floor(10000 + Math.random() * 90000)}-${new Date().getFullYear()}`,
      status: 'upcoming',
      ...bookingData
    };
    setBookings((prev) => [newBooking, ...prev]);
    addToast('Centre tour visit successfully booked!', 'success');
    return newBooking;
  };

  const cancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
    addToast('Tour booking cancelled.', 'warning');
  };

  const rescheduleBooking = (id, newDate, newSlot) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, date: newDate, timeSlot: newSlot, status: 'upcoming' } : b
      )
    );
    addToast('Tour booking successfully rescheduled!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        centres: MOCK_CENTRES,
        bookings,
        toasts,
        addToast,
        removeToast,
        addBooking,
        cancelBooking,
        rescheduleBooking,
        isAuthenticated,
        userPhone,
        userProfile,
        login,
        signupUser,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

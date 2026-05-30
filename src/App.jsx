import React, { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ToastContainer from './components/common/ToastContainer';
import AppRoutes from './routes/AppRoutes';

// Scroll to top upon every route transition for premium experience
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-layout">
          {/* Liquid Glass Navigation */}
          <Navbar />
          
          {/* Main App Page routes wrapper */}
          <main className="main-content-viewport">
            <AppRoutes />
          </main>
          
          {/* Notifications Alert portal */}
          <ToastContainer />
          
          {/* Educational styled footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaShieldAlt, FaHeart, FaUtensils, FaClock, FaCheckCircle, FaStar, FaChevronLeft, FaChevronRight, FaPlus, FaMinus, FaCalendarAlt } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/home.css';

// Hero Slider Images
const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80'
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Shalini Sen',
    role: 'Mother of Aarav (3 yrs)',
    rating: 5,
    text: 'Intellitots has completely transformed Aarav! He used to be very shy, but the wonderful teachers and interactive play zones have built his confidence. Booking our visit was incredibly easy and transparent!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 2,
    name: 'Amit Verma',
    role: 'Father of Kiara (4 yrs)',
    rating: 5,
    text: 'The daycare facilities and strict safety protocols are outstanding. As working parents, the live CCTV feeds and child nutritionist plans give us ultimate peace of mind. Highly recommend their centre tour!',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 3,
    name: 'Meera Deshmukh',
    role: 'Mother of Kabir (2 yrs)',
    rating: 5,
    text: 'What wowed me during my tour was the child-proof design and dedicated library pods. The teachers speak so softly, and the entire atmosphere feels alive, positive, and clean.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

const FAQS = [
  {
    question: 'How do I book a centre tour visit?',
    answer: 'Simply click on the "Book Tour" link in our navbar. Choose your preferred preschool centre location, pick an available date on our custom interactive calendar, select a time slot that suits you, and complete the quick visitor details form.'
  },
  {
    question: 'What safety systems do you have in place?',
    answer: 'All our centres feature biometric dual-door access control, 100% background-verified female guards, and continuous CCTV surveillance. We maintain a pediatrics nurse room and perform deep sanitation routines every two hours.'
  },
  {
    question: 'What documents should we bring for the visit?',
    answer: 'No physical documents are strictly required for your initial inquiry tour. However, having a digital copy of your child\'s birth certificate and vaccination records can help speed up the provisional admission discussion.'
  },
  {
    question: 'Are there parking spaces available for visitors?',
    answer: 'Yes! All FirstCry Intellitots centres have dedicated parent drop-off zones and secure visitor parking bays to ensure a hassle-free visit.'
  },
  {
    question: 'What are the school and daycare timings?',
    answer: 'Preschool hours are typically from 09:00 AM to 12:30 PM. Our premium daycare facilities run from 08:30 AM to 06:30 PM. We offer flexible session schedules for toddlers and working parents.'
  }
];

const HIGHLIGHTS = [
  { icon: <FaGraduationCap />, title: 'Experiential Study', desc: 'Integrated global STEM curricula mapping cognitive, social, and fine-motor developmental milestones.' },
  { icon: <FaShieldAlt />, title: 'Triple-Guard Safety', desc: 'Continuous CCTV parent feeds, pediatric support on call, and biometric check-ins.' },
  { icon: <FaUtensils />, title: 'Organic Nutrition', desc: 'Custom meal charts designed by certified pediatric nutritionists, cooked fresh daily.' },
  { icon: <FaHeart />, title: 'High Care Ratio', desc: 'A dedicated 1:6 adult-to-child care ratio, ensuring individualized sensory monitoring.' }
];

export default function Home() {
  const { centres } = useContext(AppContext);
  const [heroIndex, setHeroIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Auto Hero Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto Testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="home-page">
      {/* Background Blobs for Glassmorphism depth */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-slider-bg">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.25, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="hero-slide-img"
              style={{ backgroundImage: `url(${HERO_IMAGES[heroIndex]})` }}
            />
          </AnimatePresence>
          <div className="hero-slider-overlay"></div>
        </div>

        <div className="hero-content-container">
          <div className="hero-grid">
            <motion.div 
              initial={{ x: -80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="hero-text-col"
            >
              <span className="hero-tagline glass-container">
                🌟 Nurturing Minds, Creating Future leaders
              </span>
              <h1 className="hero-title">
                Give Your Child The <span className="gradient-text">Perfect Foundation</span>
              </h1>
              <p className="hero-desc">
                Step inside FirstCry Intellitots. Experience our premium child-safe sensory spaces, interactive study rooms, and modern daycare facilities. Book a personalized school tour today.
              </p>
              <div className="hero-actions">
                <Link to="/booking" className="glass-btn glass-btn-primary hero-btn">
                  <FaCalendarAlt /> Schedule Free Visit
                </Link>
                <Link to="/centres" className="glass-btn hero-btn">
                  Explore Centres
                </Link>
              </div>
            </motion.div>

            {/* Floating Glass Shapes mockups */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, type: 'spring' }}
              className="hero-shapes-col"
            >
              <div className="glass-card shapes-card">
                <div className="shapes-header">
                  <div className="shapes-dot dot-1"></div>
                  <div className="shapes-dot dot-2"></div>
                  <div className="shapes-dot dot-3"></div>
                </div>
                <div className="shapes-body">
                  <div className="stats-box">
                    <span className="stats-number text-orange">50+</span>
                    <span className="stats-label">Premium Centres</span>
                  </div>
                  <div className="stats-box">
                    <span className="stats-number text-blue">20K+</span>
                    <span className="stats-label">Happy Graduates</span>
                  </div>
                  <div className="stats-box">
                    <span className="stats-number text-pink">4.9/5</span>
                    <span className="stats-label">Parent Rating</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SCHOOL HIGHLIGHTS */}
      <section className="highlights-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title text-center">Preschool Learning Re-Imagined</h2>
            <p className="section-subtitle text-center">
              We design our educational centers to support your child\'s health, developmental goals, and creative intelligence.
            </p>
          </div>

          <div className="highlights-grid">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-card highlight-card"
              >
                <div className="highlight-icon">{item.icon}</div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GALLERY PREVIEW */}
      <section className="gallery-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title text-center">Inside Our Playrooms & Studios</h2>
            <p className="section-subtitle text-center">
              Explore sneak previews of our spacious outdoor arenas, organic dining lounges, and sensory labs.
            </p>
          </div>

          <div className="gallery-masonry">
            {centres.flatMap(c => c.images).slice(0, 5).map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`gallery-item item-${idx + 1}`}
                onClick={() => setLightboxImage(img)}
              >
                <img src={img} alt={`Preschool Classroom Scene ${idx + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="view-tag">Zoom View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARENT TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title text-center">Loved By 20,000+ Indian Parents</h2>
            <p className="section-subtitle text-center">
              Hear directly from mothers and fathers who toured our facilities and enrolled their children.
            </p>
          </div>

          <div className="testimonial-slider-container">
            <button onClick={handlePrevTestimonial} className="slider-arrow arrow-left" aria-label="Previous Testimonial">
              <FaChevronLeft />
            </button>

            <div className="testimonial-slide-window">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIndex}
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -100, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card testimonial-card"
                >
                  <div className="testimonial-rating">
                    {[...Array(TESTIMONIALS[testimonialIndex].rating)].map((_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                  <p className="testimonial-text">
                    "{TESTIMONIALS[testimonialIndex].text}"
                  </p>
                  <div className="testimonial-author">
                    <img 
                      src={TESTIMONIALS[testimonialIndex].avatar} 
                      alt={TESTIMONIALS[testimonialIndex].name} 
                      className="author-avatar"
                    />
                    <div className="author-info">
                      <h4 className="author-name">{TESTIMONIALS[testimonialIndex].name}</h4>
                      <span className="author-role">{TESTIMONIALS[testimonialIndex].role}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button onClick={handleNextTestimonial} className="slider-arrow arrow-right" aria-label="Next Testimonial">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="faq-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title text-center">Common Enquiries</h2>
            <p className="section-subtitle text-center">
              Got questions? We have compiled instant answers regarding standard visiting schedules and features.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="faq-item-container">
                  <button 
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className={`faq-trigger glass-card ${isOpen ? 'active' : ''}`}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <span className="faq-toggle-icon">
                      {isOpen ? <FaMinus /> : <FaPlus />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="faq-answer-wrapper"
                      >
                        <div className="faq-answer glass-container">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TOUR BOOKING CTA */}
      <section className="cta-section">
        <div className="section-container">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="glass-container cta-box text-center"
          >
            <h2 className="cta-title text-white">Experience Our Learning Centers Live</h2>
            <p className="cta-desc text-white">
              Schedule a personalized school tour for you and your child. Walk through the smart classrooms, playgrounds, and organic kitchen lounge.
            </p>
            <div className="cta-actions justify-center">
              <Link to="/booking" className="glass-btn glass-btn-primary hero-btn">
                <FaCalendarAlt /> Schedule Your Tour Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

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
              <img src={lightboxImage} alt="Preschool Lightbox View" />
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

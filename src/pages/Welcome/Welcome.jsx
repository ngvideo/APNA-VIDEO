import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Play, Clapperboard, Download, MonitorSmartphone, Users,
  ArrowRight, ChevronRight, Tv, Telescope, Sparkles,
  Film, Video, TrendingUp, Star, Zap,
  Search, Bell, Settings, CheckCircle2, Globe, Shield, Rocket, Quote
} from "lucide-react";
import "./Welcome.css";

/* ============ SCROLL REVEAL HOOK ============ */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Welcome() {
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState("movies");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const movies = useMemo(() => [
    { title: "Action Zone", genre: "Action", color: "movie-red", rating: 8.7, year: 2025, badge: "NEW" },
    { title: "Dark World", genre: "Thriller", color: "movie-blue", rating: 8.2, year: 2024 },
    { title: "Love Stories", genre: "Romance", color: "movie-pink", rating: 7.9, year: 2025 },
    { title: "The Last Battle", genre: "Adventure", color: "movie-orange", rating: 9.1, year: 2025, badge: "TOP" },
    { title: "Mystery Night", genre: "Mystery", color: "movie-purple", rating: 8.4, year: 2024 },
    { title: "Comedy Club", genre: "Comedy", color: "movie-yellow", rating: 7.6, year: 2025 },
    { title: "Space Mission", genre: "Sci-Fi", color: "movie-cyan", rating: 9.3, year: 2025, badge: "HOT" },
    { title: "Wild Kingdom", genre: "Documentary", color: "movie-green", rating: 8.9, year: 2024 },
    { title: "The Secret", genre: "Drama", color: "movie-dark", rating: 8.1, year: 2025 },
    { title: "Final Target", genre: "Action", color: "movie-red", rating: 8.5, year: 2025 },
    { title: "Dream Life", genre: "Romance", color: "movie-pink", rating: 7.8, year: 2024 },
    { title: "Beyond Time", genre: "Fantasy", color: "movie-blue", rating: 8.8, year: 2025, badge: "NEW" }
  ], []);

  const reels = useMemo(() => [
    { title: "Quick Laughs", views: "1.2M", color: "reel-orange" },
    { title: "Dance Moves", views: "856K", color: "reel-pink" },
    { title: "Tech Tips", views: "2.4M", color: "reel-blue" },
    { title: "Food Hacks", views: "3.1M", color: "reel-green" },
    { title: "Travel Diaries", views: "945K", color: "reel-cyan" },
    { title: "Fitness Fuel", views: "1.8M", color: "reel-purple" }
  ], []);

  const reasons = [
    { icon: <Tv />, title: "Enjoy on your TV", description: "Watch on Smart TVs, laptops, and other devices in stunning 4K HDR quality.", number: "01", accent: "reason-red" },
    { icon: <Download />, title: "Download your shows", description: "Save your favourites and enjoy them offline whenever you want, wherever you go.", number: "02", accent: "reason-blue" },
    { icon: <MonitorSmartphone />, title: "Watch everywhere", description: "Stream seamlessly across phone, tablet, laptop, and television without missing a beat.", number: "03", accent: "reason-purple" },
    { icon: <Users />, title: "Create your experience", description: "Discover personalised content and share unforgettable moments with your favourite people.", number: "04", accent: "reason-green" }
  ];

  const stats = [
    { icon: <Film size={20} />, label: "Movies", value: "12K+" },
    { icon: <Video size={20} />, label: "Reels", value: "45K+" },
    { icon: <Users size={20} />, label: "Viewers", value: "8M+" },
    { icon: <Star size={20} />, label: "Rating", value: "4.8" }
  ];

  const features = [
    { icon: <Zap size={18} />, title: "Ultra-Fast Streaming", desc: "Zero buffering with adaptive 4K HDR playback." },
    { icon: <Shield size={18} />, title: "Secure & Private", desc: "End-to-end encrypted, no ads, no trackers." },
    { icon: <Globe size={18} />, title: "Watch Anywhere", desc: "Available in 190+ countries across all devices." },
    { icon: <Rocket size={18} />, title: "Daily New Content", desc: "Fresh movies & reels added every single day." }
  ];

  const testimonials = [
    { name: "Priya S.", role: "Movie Buff", quote: "The best streaming experience I've ever had. The 4K quality is unreal!", avatar: "PS" },
    { name: "Rahul K.", role: "Content Creator", quote: "Uploading reels is so smooth. My audience grew 3x in a month!", avatar: "RK" },
    { name: "Ananya M.", role: "Binge Watcher", quote: "The personalised recommendations are scary good. Never run out of things to watch.", avatar: "AM" }
  ];

  const handleGetStarted = (e) => {
    e.preventDefault();
    if (!email.trim()) { alert("Please enter your email address."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Please enter a valid email address."); return; }
    navigate("/signup", { state: { email } });
  };

  const [trendRef, trendVis] = useReveal();
  const [featureRef, featureVis] = useReveal();
  const [reasonRef, reasonVis] = useReveal();
  const [testRef, testVis] = useReveal();
  const [ctaRef, ctaVis] = useReveal();

  return (
    <div className="apna-page">
      {/* ===== LIQUID BACKGROUND ===== */}
      <div className="apna-bg" aria-hidden="true">
        <div className="liquid-blob blob-1" />
        <div className="liquid-blob blob-2" />
        <div className="liquid-blob blob-3" />
        <div className="liquid-blob blob-4" />
        <div className="liquid-noise" />
      </div>

      {/* ===== NAVBAR (Liquid Glass) ===== */}
      <header className={`apna-navbar ${scrolled ? "scrolled" : ""}`}>
        <Link to="/" className="apna-logo">
          <span className="apna-logo-icon"><Play size={21} fill="white" /></span>
          <span>APNA<span className="apna-logo-red">-VIDEO</span></span>
        </Link>

        <nav className="apna-nav-links">
          <a href="#trending">Trending</a>
          <a href="#features">Features</a>
          <a href="#reasons">Why Us</a>
          <a href="#testimonials">Reviews</a>
        </nav>

        <div className="apna-nav-actions">
          <button className="apna-icon-btn" aria-label="Search"><Search size={17} /></button>
          <button className="apna-icon-btn" aria-label="Notifications">
            <Bell size={17} /><span className="badge-dot" />
          </button>
          <Link to="/login" className="apna-login-btn">Login</Link>
          <Link to="/signup" className="apna-signup-btn">Sign Up</Link>
        </div>
      </header>

      {/* ===== HERO (Poster Collage Background) ===== */}
      <section className="apna-hero">
        <div className="apna-hero-image" />
        <div className="apna-hero-tint" />
        <div className="apna-hero-content">
          <span className="apna-hero-tag liquid-glass">
            <Sparkles size={15} /> YOUR ENTERTAINMENT DESTINATION
          </span>

          <h1 className="apna-hero-title">
            <span className="rgb-text">Unlimited movies,</span>
            <br />
            <span className="rgb-text">shows, and more</span>
          </h1>

          <h3>Starts at ₹149. Cancel at any time.</h3>
          <p>Ready to watch? Enter your email to create or restart your membership.</p>

          <form className="apna-email-form liquid-glass" onSubmit={handleGetStarted}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
            />
            <button type="submit">Get Started <ChevronRight size={21} /></button>
          </form>

          <div className="apna-hero-stats">
            {stats.map((s, i) => (
              <div className="apna-stat liquid-glass tilt-3d" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="apna-stat-icon">{s.icon}</span>
                <span className="apna-stat-value">{s.value}</span>
                <span className="apna-stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="apna-hero-note">
            <Play size={13} fill="currentColor" />
            Movies. Shows. Reels. Entertainment. All in one place.
          </div>
        </div>

        <div className="apna-scroll-indicator"><span /></div>
        <div className="apna-hero-bottom" />
      </section>

      {/* ===== TRENDING ===== */}
      <section id="trending" ref={trendRef} className={`apna-trending-section reveal ${trendVis ? "visible" : ""}`}>
        <div className="apna-section-heading">
          <div>
            <span className="apna-section-label">EXPLORE ENTERTAINMENT</span>
            <h2>Trending <span>Now</span></h2>
          </div>
          <div className="apna-tabs liquid-glass">
            <button className={activeTab === "movies" ? "active" : ""} onClick={() => setActiveTab("movies")}>
              <Film size={15} /> Movies
            </button>
            <button className={activeTab === "reels" ? "active" : ""} onClick={() => setActiveTab("reels")}>
              <Video size={15} /> Reels
            </button>
          </div>
        </div>

        {activeTab === "movies" ? (
          <div className="apna-movie-list">
            {movies.map((movie, index) => (
              <div className="apna-movie-card" key={index}>
                <div className={`apna-movie-poster ${movie.color}`}>
                  <span className="apna-trending-number">{String(index + 1).padStart(2, "0")}</span>
                  {movie.badge && <span className={`apna-poster-tag tag-${movie.badge.toLowerCase()}`}>{movie.badge}</span>}
                  <div className="apna-poster-icon"><Clapperboard size={36} /></div>
                  <span className="apna-poster-title">{movie.title}</span>
                  <span className="apna-poster-genre">{movie.genre}</span>
                  <div className="apna-poster-play"><Play size={17} fill="white" /></div>
                </div>
                <div className="apna-movie-info">
                  <h3>{movie.title}</h3>
                  <p>{movie.genre} · {movie.year} · ⭐ {movie.rating}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="apna-reel-grid">
            {reels.map((reel, index) => (
              <div className={`apna-reel-card tilt-3d ${reel.color}`} key={index}>
                <div className="reel-play"><Play size={28} fill="white" /></div>
                <div className="reel-info liquid-glass">
                  <h4>{reel.title}</h4>
                  <span><TrendingUp size={12} /> {reel.views} views</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="apna-scroll-hint">
          {activeTab === "movies" ? "Scroll horizontally to explore more movies" : "Tap a reel to watch it"}
          <ArrowRight size={15} />
        </p>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" ref={featureRef} className={`apna-features-section reveal ${featureVis ? "visible" : ""}`}>
        <div className="apna-feature-grid">
          {features.map((f, i) => (
            <div className="apna-feature-card liquid-glass tilt-3d" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="apna-feature-icon">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== REASONS ===== */}
      <section id="reasons" ref={reasonRef} className={`apna-reasons-section reveal ${reasonVis ? "visible" : ""}`}>
        <div className="apna-section-heading">
          <div>
            <span className="apna-section-label">THE APNA-VIDEO EXPERIENCE</span>
            <h2>More reasons <span>to join</span></h2>
          </div>
        </div>

        <div className="apna-reasons-grid">
          {reasons.map((reason, index) => (
            <div className={`apna-reason-card liquid-glass ${reason.accent} tilt-3d`} key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="apna-reason-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
              <div className="apna-reason-number">{reason.number}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" ref={testRef} className={`apna-testimonials-section reveal ${testVis ? "visible" : ""}`}>
        <div className="apna-section-heading center">
          <div>
            <span className="apna-section-label">LOVED BY MILLIONS</span>
            <h2>What our <span>viewers say</span></h2>
          </div>
        </div>

        <div className="apna-testimonial-grid">
          {testimonials.map((t, i) => (
            <div className="apna-testimonial-card liquid-glass tilt-3d" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <Quote size={26} className="test-quote" />
              <p>"{t.quote}"</p>
              <div className="test-user">
                <div className="test-avatar">{t.avatar}</div>
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                </div>
                <div className="test-stars">
                  {[...Array(5)].map((_, s) => <Star key={s} size={11} fill="gold" color="gold" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section ref={ctaRef} className={`apna-final-section liquid-glass reveal ${ctaVis ? "visible" : ""}`}>
        <div className="apna-final-glow" />
        <div className="apna-final-icon"><Telescope size={30} /></div>
        <h2>Your next favourite <span>starts here.</span></h2>
        <p>Join over 8 million viewers exploring unlimited entertainment every day.</p>

        <form className="apna-final-form" onSubmit={handleGetStarted}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email for final CTA"
          />
          <Link to="/signup" className="apna-final-btn">
            Join Apna-Video <ArrowRight size={19} />
          </Link>
        </form>

        <div className="apna-final-perks">
          <span><CheckCircle2 size={14} /> No ads</span>
          <span><CheckCircle2 size={14} /> Cancel anytime</span>
          <span><CheckCircle2 size={14} /> 4K HDR</span>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="apna-footer">
        <div className="apna-footer-top">
          <Link to="/" className="apna-footer-logo">APNA<span>-VIDEO</span></Link>
          <p>Streaming the best of movies, shows & reels — anywhere, anytime.</p>
        </div>
        <div className="apna-footer-links">
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <a href="#trending">Trending</a>
          <a href="#features">Features</a>
          <a href="#reasons">Why Us</a>
        </div>
        <div className="apna-footer-bottom">
          <p>© {new Date().getFullYear()} Apna-Video. All rights reserved.</p>
          <div className="footer-socials">
            <span><Globe size={14} /> English</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Welcome;
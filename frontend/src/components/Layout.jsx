import { useEffect, useState, useRef } from 'react';  // ← added useRef
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

const IUCN_SHORT = {
  "Critically Endangered": { label: "CR", color: "#ff4d4d" },
  "Endangered":            { label: "EN", color: "#ffc107" },
  "Vulnerable":            { label: "VU", color: "#17a2b8" },
  "Near Threatened":       { label: "NT", color: "#20c997" },
  "Least Concern":         { label: "LC", color: "#28a745" },
  "Data Deficient":        { label: "DD", color: "#6c757d" },
  "Not Evaluated":         { label: "NE", color: "#6c757d" },
};

function formatTickerItem(detection) {
  const iucn     = IUCN_SHORT[detection.iucn_status] || { label: "??", color: "#aaa" };
  const type     = detection.type === "audio" ? "🎵 Audio Match"
                 : detection.type === "video" ? "🎬 Video Match"
                 : "📷 Visual Match";
  const location = detection.geographic_range?.[0] || "Unknown Location";
  const conf     = detection.confidence ? `${detection.confidence}%` : "—";
  return {
    label: iucn.label,
    color: iucn.color,
    text:  `${detection.common_name} (${type}) - Confidence ${conf} - ${location}`
  };
}

const FALLBACK_ITEMS = [
  { label: "CR", color: "#ff4d4d", text: "Bengal Tiger detected - Confidence 98.2% - S7 Reserve" },
  { label: "EN", color: "#ffc107", text: "African Elephant (Audio Match) - Confidence 94.5% - Amboseli" },
  { label: "VU", color: "#17a2b8", text: "Blue Whale Vocalization - Confidence 89.1% - North Atlantic" },
  { label: "CR", color: "#ff4d4d", text: "Javan Rhino - Confidence 91.0% - Ujung Kulon" },
];

function Layout({ children }) {
  const [tickerItems, setTickerItems] = useState([]);
  const prevTickerKey = useRef(''); // ← tracks last data fingerprint, prevents unnecessary state updates

  useEffect(() => {
    const fetchDetections = async () => {
      try {
        const res   = await fetch("http://localhost:5000/api/detections");
        const data  = await res.json();
        const items = (data.data || [])
          .filter(d => d.identified)
          .slice(0, 20)
          .map(formatTickerItem);

        if (items.length > 0) {
          // Only call setTickerItems if data actually changed
          // This prevents Layout re-render from cascading to child pages
          const newKey = items.map(i => i.text).join('|');
          if (newKey !== prevTickerKey.current) {
            prevTickerKey.current = newKey;
            setTickerItems(items);
          }
        }
      } catch (err) {
        console.error("Ticker fetch failed:", err);
      }
    };

    fetchDetections();
    const interval = setInterval(fetchDetections, 30000);
    return () => clearInterval(interval);
  }, []); // ← empty array — runs once only, never re-registers

  const displayItems = tickerItems.length > 0 ? tickerItems : FALLBACK_ITEMS;

  return (
    <>
      {/* 1. Critical Alert Banner */}
      <div
        className="alert alert-danger text-center mb-0 rounded-0 py-2 border-0"
        style={{ backgroundColor: '#f8d7da', color: '#721c24', fontSize: '14px' }}
      >
        <div className="container-fluid">
          <i className="fas fa-exclamation-triangle me-2"></i>
          <strong>Critical Alert:</strong> Over 1 million species are currently threatened with extinction
          <a
            href="https://www.iucnredlist.org/search"
            target="_blank"
            rel="noopener noreferrer"
            className="ms-2 fw-bold text-decoration-underline"
            style={{ color: '#721c24' }}
          >
            View Endangered Species &rarr;
          </a>
        </div>
      </div>

      {/* 2. Live Ticker */}
      <div
        className="bg-dark text-white py-1 overflow-hidden border-bottom border-success border-opacity-25"
        style={{ fontSize: '12px' }}
      >
        <div className="container-fluid d-flex align-items-center">
          <span
            className="badge bg-success me-3 px-2 py-1 shadow-sm flex-shrink-0"
            style={{ letterSpacing: '1px' }}
          >
            <span className="spinner-grow spinner-grow-sm me-1" role="status" aria-hidden="true"></span>
            LIVE AI MONITORING
          </span>

          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div style={{ display: 'inline-flex', whiteSpace: 'nowrap', animation: 'ticker-scroll 120s linear infinite' }}>
              {[...displayItems, ...displayItems].map((item, i) => (
                <span key={i} className="mx-4">
                  <span className="fw-bold me-1" style={{ color: item.color }}>{item.label}:</span>
                  {item.text}
                </span>
              ))}
            </div>
          </div>

          {tickerItems.length > 0 && (
            <span className="badge bg-success bg-opacity-25 text-success ms-3 flex-shrink-0">
              {tickerItems.length} detections
            </span>
          )}
        </div>
      </div>

      <style>{`
        @keyframes ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hover-success:hover { color: #198754 !important; transition: 0.3s; }
      `}</style>

      {/* 3. Navbar */}
      <Navbar />

      {/* 4. Page Content */}
      <main className="container-fluid p-0">
        {children}
      </main>

      {/* 5. Footer */}
      <footer className="bg-dark text-white pt-5 pb-3 mt-5 border-top border-success border-4">
        <div className="container">
          <div className="row g-4">

            <div className="col-lg-4 col-md-6">
              <h5 className="fw-bold text-success mb-3">
                <i className="fas fa-shield-alt me-2"></i>EWCC PLATFORM
              </h5>
              <h6 className="small fw-bold text-uppercase text-secondary mb-3">
                Endangered Wildlife Conservation Classifier
              </h6>
              <p className="small text-secondary" style={{ lineHeight: '1.6' }}>
                An advanced machine learning initiative dedicated to the real-time detection
                and protection of endangered species worldwide through neural analysis
                of environmental data.
              </p>
              <div className="d-flex gap-3 mt-4">
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle"><i className="fab fa-github"></i></a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3 border-bottom border-success border-2 pb-1 d-inline-block">Modules</h6>
              <ul className="list-unstyled small">
                <li className="mb-2"><Link to="/image-analysis" className="text-decoration-none text-secondary hover-success">Visual Detection</Link></li>
                <li className="mb-2"><Link to="/audio-analysis" className="text-decoration-none text-secondary hover-success">Acoustic Logic</Link></li>
                <li className="mb-2"><Link to="/video-analysis" className="text-decoration-none text-secondary hover-success">Video Intelligence</Link></li>
                <li className="mb-2"><Link to="/species" className="text-decoration-none text-secondary hover-success">Species Repository</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3 border-bottom border-success border-2 pb-1 d-inline-block">Community</h6>
              <ul className="list-unstyled small text-secondary">
                <li className="mb-2"><Link to="/be-an-activist" className="text-decoration-none text-secondary hover-success">Join as Activist</Link></li>
                <li className="mb-2"><Link to="/history" className="text-decoration-none text-secondary hover-success">Detection Logs</Link></li>
                <li className="mb-2"><a href="https://www.iucnredlist.org/" target="_blank" rel="noreferrer" className="text-decoration-none text-secondary hover-success">IUCN Red List</a></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h6 className="fw-bold mb-3 border-bottom border-success border-2 pb-1 d-inline-block">Development Team</h6>
              <div className="p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25">
                <p className="small mb-1 fw-bold text-success">Dept. of Computer Science, AKTU Lucknow</p>
                <div className="row mt-2">
                  <div className="col-6">
                    <ul className="list-unstyled mb-0" style={{ fontSize: '12px' }}>
                      <li className="text-secondary">● Aditya Nagar</li>
                      <li className="text-secondary">● Aditya Chauhan</li>
                    </ul>
                  </div>
                  <div className="col-6">
                    <ul className="list-unstyled mb-0" style={{ fontSize: '12px' }}>
                      <li className="text-secondary">● Harsh Kumar</li>
                      <li className="text-secondary">● Ashu Giri</li>
                    </ul>
                  </div>
                </div>
                <hr className="my-2 border-secondary opacity-25" />
                <p className="small mb-0 text-muted" style={{ fontSize: '11px' }}>
                  <span className="text-white">Project Session: 2025-2026</span>
                </p>
              </div>
            </div>

          </div>

          <hr className="my-4 border-secondary opacity-25" />

          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <p className="small text-secondary mb-0">
                © 2026 <strong>EWCC Platform</strong>. Final Year Major Project.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="small text-secondary mb-0">
                Powered by <span className="text-success">Claude AI</span> & <span className="text-primary">React</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
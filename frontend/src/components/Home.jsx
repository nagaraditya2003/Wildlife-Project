import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const STATUS_CARDS = [
  { label: 'Critically Endangered', count: '8,400+',  color: 'danger',  link: 'cr' },
  { label: 'Endangered',            count: '14,000+', color: 'warning', link: 'en' },
  { label: 'Vulnerable',            count: '15,000+', color: 'primary', link: 'vu' },
  { label: 'Least Concern',         count: '40,000+', color: 'success', link: 'lc' },
];

const HOW_IT_WORKS = [
  { icon: 'fa-upload',       step: '1. Data Upload',      desc: 'Upload wildlife audio recordings, field photographs, or camera trap videos.' },
  { icon: 'fa-brain',        step: '2. AI Analysis',      desc: 'Deep learning models analyze patterns to identify species.' },
  { icon: 'fa-check-circle', step: '3. Detection Result', desc: 'Receive accurate species identification with conservation status.' },
];

const CHALLENGES = [
  { title: 'Biodiversity Crisis',       desc: 'Over 35,500 species are currently threatened with extinction due to habitat loss and climate change.' },
  { title: 'Poaching & Wildlife Crime', desc: 'Illegal hunting and wildlife trafficking threaten already vulnerable populations.' },
  { title: 'Habitat Loss',              desc: 'Deforestation and urban expansion destroy natural ecosystems.' },
  { title: 'Limited Resources',         desc: 'Conservation groups often lack funding and technological tools.' },
];

const SOLUTIONS = [
  { title: 'Machine Learning Identification', desc: 'AI algorithms identify endangered species through image, video, and audio analysis.' },
  { title: 'Anti-Poaching Support',           desc: 'Detect suspicious wildlife activity and support rapid response.' },
  { title: 'Research Support',                desc: 'Provide valuable wildlife monitoring data for scientists.' },
  { title: 'Accessible Conservation Tools',   desc: 'Tools designed for conservation teams and researchers.' },
];

const ANALYSIS_TOOLS = [
  { icon: 'fa-microphone-alt', color: 'success', title: 'Audio Analysis', desc: 'Analyze vocalizations and environmental sounds.',            link: '/audio-analysis', btnClass: 'btn-success',           btnText: 'Open Audio Tool', badge: null },
  { icon: 'fa-camera',         color: 'warning', title: 'Image Analysis', desc: 'Process field photos using visual CNN models.',              link: '/image-analysis', btnClass: 'btn-warning text-white', btnText: 'Open Image Tool', badge: null },
  { icon: 'fa-video',          color: 'success', title: 'Video Analysis', desc: 'Scan wildlife footage for movement and behavior detection.', link: '/video-analysis', btnClass: 'btn-green-main',         btnText: 'Open Video Scan', badge: 'Advanced AI' },
];

const REGIONS = [
  { icon: '🐯', region: 'Asia',          species: 'Tigers • Pandas • Snow Leopards', count: '1200+' },
  { icon: '🦁', region: 'Africa',        species: 'Lions • Elephants • Rhinos',      count: '980+'  },
  { icon: '🐆', region: 'South America', species: 'Jaguars • Macaws • Sloths',       count: '760+'  },
  { icon: '🦘', region: 'Australia',     species: 'Kangaroos • Koalas • Dingoes',    count: '540+'  },
];

const IUCN_COLORS = {
  'Critically Endangered': '#dc3545',
  'Endangered':            '#fd7e14',
  'Vulnerable':            '#ffc107',
  'Near Threatened':       '#17a2b8',
  'Least Concern':         '#28a745',
  'Data Deficient':        '#6c757d',
  'Not Evaluated':         '#6c757d',
};

const RESULT_ROUTE = {
  image: '/image-result',
  audio: '/audio-result',
  video: '/video-result',
};

const FALLBACK_SLIDES = [
  {
    image:           'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/2010-kodiak-bear-1.jpg/1200px-2010-kodiak-bear-1.jpg',
    common_name:     'Kodiak Bear',
    scientific_name: 'Ursus arctos middendorffi',
    iucn_status:     'Least Concern',
    geographic_range: ['Alaska, USA'],
    confidence:      null,
  },
  {
    image:           'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Panthera_tigris_tigris_at_Tierpark_Berlin.jpg/1200px-Panthera_tigris_tigris_at_Tierpark_Berlin.jpg',
    common_name:     'Bengal Tiger',
    scientific_name: 'Panthera tigris tigris',
    iucn_status:     'Endangered',
    geographic_range: ['Sundarbans, India'],
    confidence:      null,
  },
  {
    image:           'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Biharwe_-_Gorilla.jpg/1200px-Biharwe_-_Gorilla.jpg',
    common_name:     'Mountain Gorilla',
    scientific_name: 'Gorilla beringei beringei',
    iucn_status:     'Critically Endangered',
    geographic_range: ['Virunga, DRC'],
    confidence:      null,
  },
];

// ── Hero Carousel ─────────────────────────────────────────────────────────────
function HeroCarousel({ slides, onSlideClick }) {
  const [current, setCurrent] = useState(0);
  const [fading,  setFading]  = useState(false);

  const goTo = useCallback((index) => {
    setFading(true);
    setTimeout(() => { setCurrent(index); setFading(false); }, 350);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, slides.length, goTo]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next, slides.length]);

  if (!slides.length) return null;

  const slide       = slides[current];
  const statusColor = IUCN_COLORS[slide.iucn_status] || '#6c757d';
  const location    = slide.geographic_range?.[0] || '';

  return (
    <div
      style={{
        position:     'relative',
        borderRadius: '30px',
        overflow:     'hidden',
        boxShadow:    '0 20px 60px rgba(0,0,0,0.35)',
        border:       '2px solid rgba(46,125,50,0.6)',
        height:       '420px',
        cursor:       slide._id ? 'pointer' : 'default',
      }}
      onClick={() => slide._id && onSlideClick(slide)}
    >
      <img
        src={slide.image}
        alt={slide.common_name}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          opacity: fading ? 0 : 1, transition: 'opacity 0.35s ease',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)' }} />

      {/* Top-left live badge */}
      <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,0,0,0.50)', backdropFilter: 'blur(6px)', borderRadius: 20, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="live-dot" style={{ width: 7, height: 7, flexShrink: 0 }} />
        <span style={{ color: 'white', fontSize: 11, fontWeight: 700, letterSpacing: '0.5px' }}>LIVE DATABASE</span>
      </div>

      {/* Top-right counter */}
      {/* <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(0,0,0,0.50)', backdropFilter: 'blur(6px)', borderRadius: 20, padding: '4px 12px' }}>
        <span style={{ color: 'white', fontSize: 11, fontWeight: 600 }}>{current + 1} / {slides.length}</span>
      </div> */}

      {/* Bottom overlay */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, opacity: fading ? 0 : 1, transition: 'opacity 0.35s ease' }}>
        <span style={{ background: statusColor, color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 12px', borderRadius: 20, display: 'inline-block', marginBottom: 8 }}>
          {slide.iucn_status || 'Not Evaluated'}
        </span>
        <h4 style={{ color: 'white', fontWeight: 800, marginBottom: 2, fontSize: 22 }}>{slide.common_name || 'Unknown Species'}</h4>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', fontSize: 13, marginBottom: 10 }}>{slide.scientific_name || ''}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>
            {location && <><span style={{ marginRight: 4 }}>📍</span>{location}</>}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {slide.confidence && (
              <span style={{ background: 'rgba(255,255,255,0.18)', color: 'white', fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20, backdropFilter: 'blur(4px)' }}>
                {slide.confidence}% match
              </span>
            )}
            {slide._id && (
              <span style={{ background: '#2E7D32', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>
                View Details →
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, pointerEvents: 'none' }}>
        {slides.map((_, i) => (
          <div key={i} style={{ width: i === current ? 20 : 7, height: 7, borderRadius: 4, background: i === current ? '#2E7D32' : 'rgba(255,255,255,0.5)', transition: 'all 0.3s ease' }} />
        ))}
      </div>

      {/* Arrows */}
      {slides.length > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); goTo((current - 1 + slides.length) % slides.length); }}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: 'white', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>‹</button>
          <button onClick={(e) => { e.stopPropagation(); goTo((current + 1) % slides.length); }}
            style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: 'white', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>›</button>
        </>
      )}
    </div>
  );
}

// ── Main Home Component ───────────────────────────────────────────────────────
function Home() {
  const [slides,  setSlides]  = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/species')
      .then(r => r.json())// Convert the raw data from the server into a JS object
      .then(data => {
        const items = (data.data || []).filter(s => s.identified && s.image);
        setSlides(items.length > 0 ? items : FALLBACK_SLIDES);
        setLoading(false);
      })
      .catch(() => { setSlides(FALLBACK_SLIDES); setLoading(false); });
  }, []);

  const handleSlideClick = (animal) => {
    if (!animal._id) return;
    navigate(RESULT_ROUTE[animal.type] || '/image-result', {
      state: { image: animal.image, result: animal },
    });
  };

  return (
    <React.Fragment>

      {/* ── 1. HERO with nature background ── */}
      <section
        style={{
          position:   'relative',
          overflow:   'hidden',
          // minHeight:  '100vh',
        }}
      >
        {/* Nature background image — misty mountain forest */}
        <div
          style={{
            position:           'absolute',
            inset:              0,
            backgroundImage: `url('/pexels.jpeg')`,
            backgroundSize:     'cover',
            backgroundPosition: 'center',
            backgroundRepeat:   'no-repeat',
            // Low visibility — image is subtle, not distracting
            opacity:            .95,
            zIndex:             0,
          }}
        />

        {/* Very light green tint overlay on top of image */}
        <div
          style={{
            position:   'absolute',
            inset:      0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(240,249,240,0.65) 50%, rgba(255,255,255,0.72) 100%)',
            zIndex:     1,
          }}
        />

        {/* Content sits above both layers */}
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row align-items-center py-5">

            {/* Left: Text */}
            <div className="col-lg-6">
              <div className="d-inline-block badge bg-success bg-opacity-10 text-success border border-success mb-3 px-3 py-2 rounded-pill shadow-sm">
                🛰️ AI-Powered Global Conservation
              </div>
              <h1 className="hero-title">
                Protecting Wildlife <br /> Through Technology.
              </h1>
              <p className="hero-subtitle mb-4">
                Our advanced platform uses deep learning architectures to identify
                endangered species through <strong>Audio, Image, and Video</strong> analysis in real-time.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a href="#upload-section" className="btn btn-green-main px-4 py-3 shadow">
                  Start Detection
                </a>
                <Link to="/be-an-activist" className="btn btn-warning btn-lg px-4 py-2 fw-bold text-white shadow-sm rounded-pill">
                  <i className="fas fa-users me-2"></i>Be an Activist
                </Link>
              </div>
              <div className="row mt-5 pt-4 border-top">
                <div className="col-4">
                  <h4 className="fw-bold mb-0 text-success">94.2%</h4>
                  <small className="text-muted">Accuracy</small>
                </div>
                <div className="col-4 border-start">
                  <h4 className="fw-bold mb-0 text-success">2.4s</h4>
                  <small className="text-muted">Latency</small>
                </div>
                <div className="col-4 border-start">
                  <h4 className="fw-bold mb-0 text-success">500+</h4>
                  <small className="text-muted">Species</small>
                </div>
              </div>
            </div>

            {/* Right: Carousel */}
            <div className="col-lg-6 mt-5 mt-lg-0 ps-lg-5">
              {loading ? (
                <div style={{ height: 420, borderRadius: 20, background: 'rgba(232,245,233,0.8)', border: '2px solid #c8e6c9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                  <div className="spinner-border text-success" />
                  <small className="text-muted">Loading species...</small>
                </div>
              ) : (
                <>
                  <HeroCarousel slides={slides} onSlideClick={handleSlideClick} />
                  <div className="d-flex justify-content-between align-items-center mt-3 px-1">
                    <small className="text-muted">
                      {slides[0]?._id
                        ? `${slides.length} species from your database`
                        : 'Sample data — run an analysis to see yours'}
                    </small>
                    <Link to="/species" className="btn btn-outline-success btn-sm rounded-pill px-3">
                      View All →
                    </Link>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. STATUS CARDS ── */}
      <section className="mb-5 py-5" style={{ backgroundColor: '#c8dbca' }}>
        <div className="container">
          <div className="row g-4 text-center">
            {STATUS_CARDS.map(status => (
              <div className="col-md-3" key={status.link}>
                <div className={'card shadow-sm border-0 border-top border-' + status.color + ' border-4 h-100'}>
                  <div className="card-body py-4">
                    <h6 className={'text-' + status.color + ' fw-bold mb-3'}>{status.label}</h6>
                    <h2 className="display-6 fw-bold">{status.count}</h2>
                    <a
                      href={'https://www.iucnredlist.org/search?redListCategory=' + status.link}
                      target="_blank" rel="noopener noreferrer"
                      className={'btn btn-sm btn-outline-' + status.color + ' rounded-pill mt-2'}
                    >
                      View Species
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. HOW IT WORKS ── */}
      <section className="how-it-works py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-success">How The Platform Works</h2>
            <p className="text-muted">Our AI system analyzes wildlife data in three intelligent stages.</p>
            <hr className="section-divider" />
          </div>
          <div className="row g-4">
            {HOW_IT_WORKS.map(item => (
              <div className="col-md-4" key={item.step}>
                <div className="work-card text-center">
                  <div className="work-icon"><i className={'fas ' + item.icon}></i></div>
                  <h5 className="fw-bold mt-3">{item.step}</h5>
                  <p className="text-muted small">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. WHY CONSERVATION MATTERS ── */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <span className="badge bg-danger mb-3">Urgent Action Needed</span>
          <h2 className="fw-bold text-danger">Why Conservation Matters</h2>
          <p className="text-muted">Biodiversity loss threatens ecosystems that sustain all life on Earth.</p>
        </div>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card border-danger shadow-sm h-100 p-4">
              <h5 className="fw-bold mb-3">
                <i className="fas fa-exclamation-circle text-danger me-2"></i>Conservation Challenges
              </h5>
              <ul className="list-unstyled">
                {CHALLENGES.map(item => (
                  <li className="mb-3" key={item.title}>
                    <strong>{item.title}</strong>
                    <p className="text-muted small">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-success shadow-sm h-100 p-4">
              <h5 className="fw-bold mb-3">
                <i className="fas fa-robot text-success me-2"></i>Our Technological Solution
              </h5>
              <ul className="list-unstyled">
                {SOLUTIONS.map(item => (
                  <li className="mb-3" key={item.title}>
                    <strong>{item.title}</strong>
                    <p className="text-muted small">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <button className="btn btn-success px-4 py-2">
            <i className="fas fa-paw me-2"></i>Help Protect Endangered Species Today
          </button>
        </div>
      </section>

      {/* ── 5. LAUNCH ANALYSIS TOOLS ── */}
      <section id="upload-section" className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-success">Launch Analysis Tools</h2>
            <p className="lead text-muted">Select your data type to begin the AI identification process.</p>
          </div>
          <div className="row g-4 justify-content-center">
            {ANALYSIS_TOOLS.map(tool => (
              <div className="col-md-4" key={tool.title}>
                <div className="card shadow-sm border-0 border-top border-success border-4 p-4 h-100 text-center position-relative">
                  {tool.badge && (
                    <div className="position-absolute top-0 end-0 m-2">
                      <span className="badge bg-success">{tool.badge}</span>
                    </div>
                  )}
                  <div className="mb-3">
                    <i className={'fas ' + tool.icon + ' text-' + tool.color + ' fs-1'}></i>
                  </div>
                  <h4 className="fw-bold">{tool.title}</h4>
                  <p className="small text-muted">{tool.desc}</p>
                  <Link to={tool.link} className={'btn ' + tool.btnClass + ' mt-auto py-2 fw-bold rounded-pill'}>
                    {tool.btnText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. REGIONS ── */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-success">🌍 Global Wildlife Detection Regions</h2>
          <p className="text-muted">AI powered monitoring across major wildlife habitats</p>
        </div>
        <div className="row g-4">
          {REGIONS.map(r => (
            <div className="col-md-3" key={r.region}>
              <div className="region-card text-center p-4 shadow-sm rounded">
                <div className="region-icon">{r.icon}</div>
                <h5 className="mt-3">{r.region}</h5>
                <p className="text-muted small">{r.species}</p>
                <span className="badge bg-success">{r.count} Detections</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </React.Fragment>
  );
}

export default Home;
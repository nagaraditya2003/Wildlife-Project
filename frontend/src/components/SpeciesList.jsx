import { useEffect, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import bg from "/pexels.jpeg";

const REGIONS  = ["All", "Asia", "Africa", "Americas", "South-East Asia", "Europe", "Oceania"];
const STATUSES = ["All", "Critically Endangered", "Endangered", "Vulnerable", "Near Threatened", "Least Concern"];

const IUCN_BADGE = {
  "Critically Endangered": "danger",
  "Endangered":            "warning",
  "Vulnerable":            "warning",
  "Near Threatened":       "info",
  "Least Concern":         "success",
  "Data Deficient":        "secondary",
  "Not Evaluated":         "secondary",
};

const TYPE_ICON = {
  image: "📷",
  audio: "🎵",
  video: "🎬",
};

const RESULT_ROUTE = {
  image: "/image-result",
  audio: "/audio-result",
  video: "/video-result",
};

// ── memo() wraps the WHOLE component — no nested function ─────────────────────
const SpeciesList = memo(function SpeciesList() {
  const [species,       setSpecies]       = useState([]);
  const [searchTerm,    setSearchTerm]    = useState("");
  const [statusFilter,  setStatusFilter]  = useState("All");
  const [regionFilter,  setRegionFilter]  = useState("All");
  const [loading,       setLoading]       = useState(true);
  const navigate = useNavigate();

  // Fetch once on mount — memo prevents this re-running on parent re-render
  useEffect(() => {
    fetch("http://localhost:5000/api/species")
      .then(res => res.json())
      .then(data => { setSpecies(data.data || []); setLoading(false); })
      .catch(err  => { console.error(err); setLoading(false); });
  }, []);

  const deleteSpecies = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete this species record?")) return;
    try {
      await fetch(`http://localhost:5000/api/detections/${id}`, { method: "DELETE" });
      setSpecies(prev => prev.filter(s => s._id !== id));
    } catch {
      alert("Error deleting species");
    }
  };

  const openResultPage = (animal) => {
    const route = RESULT_ROUTE[animal.type] || "/image-result";
    navigate(route, { state: { image: animal.image || null, result: animal } });
  };

  const filtered = species.filter(s => {
    const matchesSearch =
      s.common_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.scientific_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || s.iucn_status === statusFilter;
    const matchesRegion =
      regionFilter === "All" ||
      s.geographic_range?.some(r => r.toLowerCase().includes(regionFilter.toLowerCase()));
    return matchesSearch && matchesStatus && matchesRegion;
  });

  const totalSpecies         = species.length;
  const criticallyEndangered = species.filter(s => s.iucn_status === "Critically Endangered").length;
  const endangered           = species.filter(s => s.iucn_status === "Endangered").length;
  const vulnerable           = species.filter(s => s.iucn_status === "Vulnerable").length;
  const nearThreatened       = species.filter(s => s.iucn_status === "Near Threatened").length;
  const leastConcern         = species.filter(s => s.iucn_status === "Least Concern").length;

  return (
    <div className="bg-light min-vh-100 pb-5">

      {/* Header */}
      <section
  className="text-white py-5 mb-4 shadow-sm"
  style={{
    background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bg}) center/cover no-repeat`
  }}
>
        <div className="container text-center">
          <h1 className="fw-bold mb-2">Species Database</h1>
          <p className="opacity-75">EWCC Global Biodiversity Database</p>
          <div className="col-md-6 mx-auto mt-4">
            <input
              type="text"
              className="form-control form-control-lg rounded-pill border-0 shadow"
              placeholder="Search by common or scientific name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="container">

        {/* Stats Row */}
        <div className="row mb-4 text-center g-3">
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-success">{totalSpecies}</h3>
              <p className="mb-0 small">Total Species</p>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-danger">{criticallyEndangered}</h3>
              <p className="mb-0 small">Critically Endangered</p>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 style={{ color: "#ff7b00" }}>{endangered}</h3>
              <p className="mb-0 small">Endangered</p>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-warning">{vulnerable}</h3>
              <p className="mb-0 small">Vulnerable</p>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-info">{nearThreatened}</h3>
              <p className="mb-0 small">Near Threatened</p>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-success">{leastConcern}</h3>
              <p className="mb-0 small">Least Concern</p>
            </div>
          </div>
        </div>

        <div className="row">

          {/* Sidebar Filter */}
          <div className="col-lg-3 mb-4">
            <div className="card border-0 shadow-sm p-4 rounded-4 sticky-top" style={{ top: "20px" }}>
              <h5 className="fw-bold text-success mb-4">Filters</h5>
              <div className="mb-4">
                <label className="small fw-bold text-muted mb-2 text-uppercase">Region</label>
                <select
                  className="form-select border-0 bg-light py-2"
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                >
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="small fw-bold text-muted mb-2 text-uppercase">IUCN Status</label>
                <select
                  className="form-select border-0 bg-light py-2"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <button
                className="btn btn-outline-danger btn-sm w-100 rounded-pill"
                onClick={() => { setStatusFilter("All"); setRegionFilter("All"); setSearchTerm(""); }}
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Species Grid */}
          <div className="col-lg-9">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status" />
                <p className="mt-3 text-muted">Loading species...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-paw fs-1 text-muted mb-3 d-block"></i>
                <p className="text-muted">No species found. Detections will appear here after analysis.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map((animal, index) => {
                  const badgeColor = IUCN_BADGE[animal.iucn_status] || "secondary";
                  const typeIcon   = TYPE_ICON[animal.type] || "🔍";
                  return (
                    <div className="col-md-6 col-xl-4" key={animal._id || index}>
                      <div
                        className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden"
                        style={{ cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
                        onClick={() => openResultPage(animal)}
                        onMouseEnter={e => {
                          e.currentTarget.style.transform    = "translateY(-4px)";
                          e.currentTarget.style.boxShadow    = "0 8px 25px rgba(0,0,0,0.15)";
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.transform    = "translateY(0)";
                          e.currentTarget.style.boxShadow    = "";
                        }}
                      >
                        <div className={`bg-${badgeColor}`} style={{ height: "6px" }} />

                        {animal.image ? (
                          <img
                            src={animal.image}
                            alt={animal.common_name}
                            style={{ width: "100%", height: "160px", objectFit: "cover" }}
                          />
                        ) : (
                          <div
                            className="d-flex align-items-center justify-content-center bg-light"
                            style={{ height: "160px", fontSize: "3rem" }}
                          >
                            🐾
                          </div>
                        )}

                        <div className="card-body p-3 d-flex flex-column">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className={`badge bg-${badgeColor}`}>
                              {animal.iucn_status || "Not Evaluated"}
                            </span>
                            <span className="badge bg-dark bg-opacity-10 text-dark small">
                              {typeIcon} {animal.type?.toUpperCase() || "—"}
                            </span>
                          </div>

                          <h6 className="fw-bold mb-1">{animal.common_name || "Unknown"}</h6>
                          <p className="fst-italic text-muted small mb-2">{animal.scientific_name || "—"}</p>
                          <p className="small mb-1"><strong>Family:</strong> {animal.family || "—"}</p>
                          <p className="small mb-1"><strong>Population Trend:</strong> {animal.population_trend || "Unknown"}</p>

                          {animal.geographic_range?.length > 0 && (
                            <p className="small text-muted mb-2">
                              📍 {animal.geographic_range.slice(0, 2).join(", ")}
                              {animal.geographic_range.length > 2 && "..."}
                            </p>
                          )}

                          <div className="mt-auto">
                            <div className="d-flex justify-content-between mb-1">
                              <small className="text-muted">Confidence</small>
                              <small className="text-muted">{animal.confidence}%</small>
                            </div>
                            <div className="progress mb-3" style={{ height: "6px" }}>
                              <div
                                className="progress-bar bg-success"
                                style={{ width: `${animal.confidence}%` }}
                              />
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                              <small className="text-muted fst-italic">Click to view details</small>
                              <button
                                className="btn btn-sm btn-outline-danger rounded-pill px-3"
                                onClick={(e) => deleteSpecies(e, animal._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
});

export default SpeciesList;
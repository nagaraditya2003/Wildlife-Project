import { useLocation, useNavigate } from "react-router-dom";

const IUCN_COLORS = {
  "Extinct": "danger",
  "Extinct in Wild": "danger",
  "Critically Endangered": "danger",
  "Endangered": "warning",
  "Vulnerable": "warning",
  "Near Threatened": "info",
  "Least Concern": "success",
  "Data Deficient": "secondary",
  "Not Evaluated": "secondary",
};

function VideoResult() {
  const location = useLocation();
  const navigate = useNavigate();

  // VideoAnalysis.jsx sends: { state: { result: data } }
  const { result } = location.state || {};

  if (!result) {
    return (
      <div className="container py-5 text-center">
        <p>No detection data found. Please try scanning again.</p>
        <button className="btn btn-success" onClick={() => navigate("/video-analysis")}>
          Go Back
        </button>
      </div>
    );
  }

  const badgeColor = IUCN_COLORS[result.iucn_status] || "secondary";

  const saveDetection = async () => {
    try {
      await fetch("http://localhost:5000/api/detections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "video", ...result }),
      });
      alert("✅ Saved to Detection History!");
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden">

        {/* Header */}
        <div className="p-4 text-white bg-success d-flex justify-content-between align-items-center">
          <h3 className="m-0">🎥 Video Detection Result</h3>
          <span className="badge bg-light text-success fw-bold">AI Verified</span>
        </div>

        <div className="card-body p-5">

          {/* Name + Confidence */}
          <div className="mb-4">
            <h1 className="fw-bold text-success mb-1">{result.common_name}</h1>
            <h5 className="text-muted fst-italic mb-3">{result.scientific_name}</h5>

            <div className="d-flex align-items-center mb-3">
              <span className="me-2 fw-bold">Confidence:</span>
              <div className="progress flex-grow-1" style={{ height: "20px" }}>
                <div
                  className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                  style={{ width: `${result.confidence}%` }}
                >
                  {result.confidence}%
                </div>
              </div>
            </div>

            <p className="mb-2">
              <strong>IUCN Status: </strong>
              <span className={`badge bg-${badgeColor} ms-2 fs-6`}>
                {result.iucn_status || "Not Evaluated"}
              </span>
            </p>
            <p className="mb-2"><strong>Population Trend: </strong>{result.population_trend || "Unknown"}</p>
            <p><strong>Estimated Population: </strong>{result.estimated_population || "Unknown"}</p>
          </div>

          <hr className="my-4" />

          <div className="row mb-4">
            <div className="col-md-6 mb-4">
              <h4 className="text-success mb-3">🧬 Classification</h4>
              <ul className="list-group list-group-flush">
                <li className="list-group-item"><strong>Order:</strong> {result.order || "Unknown"}</li>
                <li className="list-group-item"><strong>Family:</strong> {result.family || "Unknown"}</li>
                <li className="list-group-item"><strong>Scientific Name:</strong> <em>{result.scientific_name}</em></li>
              </ul>
            </div>

            <div className="col-md-6 mb-4">
              <h4 className="text-success mb-3">🌍 Geographic Range</h4>
              <ul className="list-group list-group-flush">
                {result.geographic_range?.length > 0
                  ? result.geographic_range.map((r, i) => <li key={i} className="list-group-item">{r}</li>)
                  : <li className="list-group-item">Data not available</li>}
              </ul>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-success mb-3">🌿 Habitat</h4>
            <div className="d-flex flex-wrap gap-2">
              {result.habitat?.length > 0
                ? result.habitat.map((h, i) => (
                    <span key={i} className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2">{h}</span>
                  ))
                : <span>Data not available</span>}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-danger mb-3">⚠️ Threats</h4>
            <div className="d-flex flex-wrap gap-2">
              {result.threats?.length > 0
                ? result.threats.map((t, i) => (
                    <span key={i} className="badge bg-danger bg-opacity-10 text-danger border border-danger px-3 py-2">{t}</span>
                  ))
                : <span>Data not available</span>}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-primary mb-3">🛡️ Conservation Actions</h4>
            <ul className="list-group list-group-flush">
              {result.conservation_actions?.length > 0
                ? result.conservation_actions.map((c, i) => <li key={i} className="list-group-item">✅ {c}</li>)
                : <li className="list-group-item">Data not available</li>}
            </ul>
          </div>

          {result.interesting_facts?.length > 0 && (
            <div className="mb-4">
              <h4 className="text-warning mb-3">💡 Interesting Facts</h4>
              <ul className="list-group list-group-flush">
                {result.interesting_facts.map((f, i) => (
                  <li key={i} className="list-group-item">🔸 {f}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="text-center mt-5 d-flex justify-content-center gap-3 flex-wrap">
            <button className="btn btn-success btn-lg px-5 shadow" onClick={saveDetection}>
              💾 Save to Species Database
            </button>
            <button className="btn btn-outline-secondary btn-lg px-5 shadow-sm" onClick={() => navigate("/video-analysis")}>
              Try Another
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default VideoResult;
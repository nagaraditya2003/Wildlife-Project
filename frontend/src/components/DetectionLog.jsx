import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "/pexels.jpeg";

const TYPE_ICONS = {
  image: { icon: "fa-camera",     color: "text-warning", label: "Image" },
  audio: { icon: "fa-microphone", color: "text-success", label: "Audio" },
  video: { icon: "fa-video",      color: "text-primary", label: "Video" },
};

const IUCN_BADGE = {
  "Critically Endangered": "danger",
  "Endangered":            "warning",
  "Vulnerable":            "warning",
  "Near Threatened":       "info",
  "Least Concern":         "success",
  "Data Deficient":        "secondary",
  "Not Evaluated":         "secondary",
};

const RESULT_ROUTE = {
  image: "/image-result",
  audio: "/audio-result",
  video: "/video-result",
};

function DetectionLog() {
  const [logs,    setLogs]    = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/detections")
      .then(res => res.json())
      .then(data => { setLogs(data.data || []); setLoading(false); })
      .catch(err  => { console.error(err); setLoading(false); });
  }, []);

  const deleteLog = async (e, id) => {
    e.stopPropagation(); // ← prevent row click when deleting
    if (!window.confirm("Delete this detection record?")) return;
    try {
      await fetch(`http://localhost:5000/api/detections/${id}`, { method: "DELETE" });
      setLogs(prev => prev.filter(l => l._id !== id));
    } catch {
      alert("Error deleting record");
    }
  };

  const openResult = (log) => {
    const route = RESULT_ROUTE[log.type] || "/image-result";
    navigate(route, {
      state: {
        image:  log.image || null,
        result: log,
      }
    });
  };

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
          <h1 className="fw-bold mb-2">Detection Log</h1>
          <p className="opacity-75">All species detections recorded by the AI system</p>
        </div>
      </section>

      <div className="container">

        {/* Summary Cards */}
        <div className="row mb-4 text-center g-3">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-success">{logs.length}</h3>
              <p className="mb-0 small">Total Detections</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-warning">{logs.filter(l => l.type === "image").length}</h3>
              <p className="mb-0 small">Image Detections</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-success">{logs.filter(l => l.type === "audio").length}</h3>
              <p className="mb-0 small">Audio Detections</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-primary">{logs.filter(l => l.type === "video").length}</h3>
              <p className="mb-0 small">Video Detections</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status" />
                <p className="mt-3 text-muted">Loading detections...</p>
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-paw fs-1 text-muted mb-3 d-block"></i>
                <p className="text-muted">No detections yet. Start by analyzing an image, audio, or video.</p>
              </div>
            ) : (
              <table className="table table-hover mb-0">
                <thead className="table-success">
                  <tr>
                    <th>#</th>
                    <th>Species</th>
                    <th>Scientific Name</th>
                    <th>Type</th>
                    <th>IUCN Status</th>
                    <th>Confidence</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, index) => {
                    const typeInfo   = TYPE_ICONS[log.type] || { icon: "fa-question", color: "text-muted", label: log.type };
                    const badgeColor = IUCN_BADGE[log.iucn_status] || "secondary";
                    return (
                      <tr
                        key={log._id}
                        onClick={() => openResult(log)}
                        style={{ cursor: "pointer" }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f7f0"}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                        title="Click to view full result"
                      >
                        <td className="text-muted small align-middle">{index + 1}</td>

                        {/* Thumbnail + name */}
                        <td className="align-middle">
                          <div className="d-flex align-items-center gap-2">
                            {log.image ? (
                              <img
                                src={log.image}
                                alt={log.common_name}
                                style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 8, flexShrink: 0 }}
                              />
                            ) : (
                              <div style={{ width: 40, height: 40, borderRadius: 8, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                                🐾
                              </div>
                            )}
                            <span className="fw-bold">{log.common_name || "Unknown"}</span>
                          </div>
                        </td>

                        <td className="fst-italic text-muted small align-middle">{log.scientific_name || "—"}</td>

                        <td className="align-middle">
                          <i className={`fas ${typeInfo.icon} ${typeInfo.color} me-2`}></i>
                          {typeInfo.label}
                        </td>

                        <td className="align-middle">
                          <span className={`badge bg-${badgeColor}`}>
                            {log.iucn_status || "Not Evaluated"}
                          </span>
                        </td>

                        <td className="align-middle">
                          <div className="progress mb-1" style={{ height: "8px", minWidth: "80px" }}>
                            <div className="progress-bar bg-success" style={{ width: `${log.confidence}%` }} />
                          </div>
                          <small className="text-muted">{log.confidence}%</small>
                        </td>

                        <td className="small text-muted align-middle">
                          {new Date(log.createdAt).toLocaleDateString()}
                        </td>

                        <td className="align-middle">
                          <button
                            className="btn btn-sm btn-outline-danger rounded-pill"
                            onClick={(e) => deleteLog(e, log._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Hint below table */}
        {logs.length > 0 && (
          <p className="text-center text-muted small mt-3">
            💡 Click any row to view the full detection result
          </p>
        )}

      </div>
    </div>
  );
}

export default DetectionLog;
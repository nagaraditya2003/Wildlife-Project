import { useState } from "react";
import { useNavigate } from "react-router-dom";

function VideoAnalysis() {
  const [videoFile, setVideoFile]       = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [loading, setLoading]           = useState(false);
  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const analyzeVideo = async () => {
    if (!videoFile) { alert("Please upload a video file first"); return; }

    const formData = new FormData();
    formData.append("video", videoFile); // field name must be "video"

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/identify/video", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      navigate("/video-result", { state: { image: data.image, result: data } });
    } catch (err) {
      alert("Detection failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-success">
        <i className="fas fa-video me-2"></i>Video Analysis
      </h2>
      <div className="card shadow-sm p-4 ai-video-card">
        <input type="file" className="form-control mb-4" accept="video/*" onChange={handleVideoChange} />
        {videoPreview && (
          <div className="video-preview-container mb-4">
            <video src={videoPreview} controls className="video-preview" />
          </div>
        )}
        <div className="ai-status mb-3">
          <span className="live-dot"></span>
          AI STATUS: <span className="text-success fw-bold">READY TO ANALYZE</span>
        </div>
        <button className="btn btn-green-main" onClick={analyzeVideo} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Video"}
        </button>
      </div>
    </div>
  );
}

export default VideoAnalysis;
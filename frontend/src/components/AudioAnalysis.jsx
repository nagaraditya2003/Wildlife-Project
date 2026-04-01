// // function AudioAnalysis() {
// //   return (
// //     <div className="container py-5">

// //       <h2 className="mb-4 text-success">
// //         <i className="fas fa-microphone me-2"></i>
// //         Audio Analysis
// //       </h2>

// //       <div className="card shadow-sm p-4">

// //         <input
// //           type="file"
// //           className="form-control mb-3"
// //           accept=".wav,.mp3,.ogg"
// //         />

// //         <button className="btn btn-success">
// //           Analyze Audio
// //         </button>

// //       </div>

// //     </div>
// //   );
// // }

// // export default AudioAnalysis;  another one form here
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function AudioAnalysis() {

//   const [audio, setAudio] = useState(null);

//   const handleAudioChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setAudio(URL.createObjectURL(file));
//     }
//   };
//   const navigate = useNavigate();

//   return (
//     <div className="container py-5">

//       <h2 className="mb-4 text-success">
//         <i className="fas fa-microphone me-2"></i>
//         Audio Analysis
//       </h2>

//       <div className="card shadow-sm p-4 ai-card">

//         <input
//           type="file"
//           className="form-control mb-4"
//           accept="audio/*"
//           onChange={handleAudioChange}
//         />

//         {/* Audio Preview */}
//         {audio && (
//           <div className="preview-container mb-4">

//             <audio controls className="w-100">
//               <source src={audio} />
//             </audio>

//             <div className="scan-line"></div>

//           </div>
//         )}

//         {/* AI Status */}
//         <div className="ai-status mb-3">
//           <span className="live-dot"></span>
//           AI STATUS: <span className="text-success fw-bold">READY TO ANALYZE</span>
//         </div>

//         <button
//   className="btn btn-green-main"
//   onClick={() => navigate("/audio-result")}
// >
//   Analyze Audio
// </button>

//       </div>

//     </div>
//   );
// }

// export default AudioAnalysis;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AudioAnalysis() {
  const [audioFile, setAudioFile]       = useState(null);
  const [audioPreview, setAudioPreview] = useState(null);
  const [loading, setLoading]           = useState(false);
  const navigate = useNavigate();

  const handleAudioChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAudioFile(file);
      setAudioPreview(URL.createObjectURL(file));
    }
  };

  const analyzeAudio = async () => {
    if (!audioFile) { alert("Please upload an audio file first"); return; }

    const formData = new FormData();
    formData.append("audio", audioFile); // field name must be "audio"

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/identify/audio", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      navigate("/audio-result", { state: { image: data.image, result: data } });
    } catch (err) {
      alert("Detection failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-success">
        <i className="fas fa-microphone me-2"></i>Audio Analysis
      </h2>
      <div className="card shadow-sm p-4 ai-card">
        <input type="file" className="form-control mb-4" accept="audio/*" onChange={handleAudioChange} />
        {audioPreview && (
          <div className="preview-container mb-4">
            <audio controls className="w-100"><source src={audioPreview} /></audio>
          </div>
        )}
        <div className="ai-status mb-3">
          <span className="live-dot"></span>
          AI STATUS: <span className="text-success fw-bold">READY TO ANALYZE</span>
        </div>
        <button className="btn btn-green-main" onClick={analyzeAudio} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Audio"}
        </button>
      </div>
    </div>
  );
}

export default AudioAnalysis;
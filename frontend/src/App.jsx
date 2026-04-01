import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Standard Components
import Navbar from "./components/Navbar";
import Layout from "./components/Layout";
import Home from "./components/Home";

// Page Components (Inputs)
import SpeciesList from "./components/SpeciesList";
import DetectionLog from "./components/DetectionLog";
import AudioAnalysis from "./components/AudioAnalysis";
import VideoAnalysis from "./components/VideoAnalysis";
import ImageAnalysis from "./components/ImageAnalysis";
import ActivistForm from "./components/ActivistForm"; 

// Result Components (Outputs) - ADDED THESE
import AudioResult from "./components/AudioResult";
import ImageResult from "./components/ImageResult";
import VideoResult from "./components/VideoResult";

function App() {
  return (
    <BrowserRouter>
      {/* Layout contains your Navbar, Critical Alert, and Live Ticker */}
      <Layout>
        <Routes>

  {/* Home */}
  <Route path="/" element={<Home />} />

  {/* Activist Page */}
  <Route path="/be-an-activist" element={<ActivistForm />} />

  {/* Species Database */}
  <Route path="/species" element={<SpeciesList />} />

  {/* Detection History */}
  <Route path="/history" element={<DetectionLog />} />

  {/* Analysis Pages */}
  <Route path="/audio-analysis" element={<AudioAnalysis />} />
  <Route path="/image-analysis" element={<ImageAnalysis />} />
  <Route path="/video-analysis" element={<VideoAnalysis />} />

  {/* Result Pages */}
  <Route path="/audio-result" element={<AudioResult />} />
  <Route path="/image-result" element={<ImageResult />} />
  <Route path="/video-result" element={<VideoResult />} />

</Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
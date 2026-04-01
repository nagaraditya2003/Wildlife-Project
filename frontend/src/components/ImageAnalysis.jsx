import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ImageAnalysis() {

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();


  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }

  };


  const analyzeImage = async () => {

    if (!imageFile) {
      alert("Please upload an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", imageFile);

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/identify/detect",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Server error");
      }

      console.log("Detection result:", data);

      navigate("/image-result", {
  state: {
    image: data.image,   // ← now comes from backend response
    result: data
  }
});

    } catch (error) {

      console.error("Frontend Error:", error);
      alert("Detection failed: " + error.message);

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="container py-5">

      <h2 className="mb-4 text-success">Image Analysis</h2>

      <div className="card shadow-sm p-4">

        <input
          type="file"
          className="form-control mb-4"
          accept="image/*"
          onChange={handleImageChange}
        />

        {imagePreview && (
          <img
            src={imagePreview}
            alt="preview"
            className="img-fluid rounded mb-3"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        )}

        <button
          className="btn btn-success"
          onClick={analyzeImage}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Image"}
        </button>

      </div>

    </div>

  );

}

export default ImageAnalysis;
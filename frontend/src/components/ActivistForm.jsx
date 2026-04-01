import { useState } from 'react';

function ActivistForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/activist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSubmitted(true);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Success screen after submission
  if (submitted) {
    return (
      <div className="container py-5 mt-5 text-center">
        <div className="card shadow-lg p-5 border-0 col-md-6 mx-auto">
          <div className="mb-4">
            <i className="fas fa-check-circle text-success" style={{ fontSize: '64px' }}></i>
          </div>
          <h2 className="text-success fw-bold mb-3">Welcome, {formData.name}!</h2>
          <p className="text-muted mb-4">
            You have successfully enrolled as a wildlife conservation activist.
            Together we can protect endangered species.
          </p>
          <button
            className="btn btn-success px-5 py-2 fw-bold"
            onClick={() => setSubmitted(false)}
          >
            Enroll Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card shadow-lg p-5 border-0 rounded-4">

            <div className="text-center mb-4">
              <i className="fas fa-leaf text-success" style={{ fontSize: '40px' }}></i>
              <h2 className="text-success fw-bold mt-3 mb-1">Activist Enrollment</h2>
              <p className="text-muted small">Join our global network of wildlife conservation activists</p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name <span className="text-danger">*</span></label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  required
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address <span className="text-danger">*</span></label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                  onChange={handleChange}
                />
              </div>

              {/* Phone + Location */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    placeholder="+91 XXXXX XXXXX"
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="City, Country"
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Why do you want to join?</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="3"
                  placeholder="Tell us your motivation..."
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 py-2 fw-bold rounded-pill"
                disabled={loading}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2"></span>Submitting...</>
                  : <><i className="fas fa-paw me-2"></i>Submit Enrollment</>
                }
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActivistForm;

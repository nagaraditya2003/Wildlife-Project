import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-forest shadow-lg">
      <div className="container">

        {/* Logo / Brand */}
        <Link className="navbar-brand fw-bold text-white" to="/">
          <i className="fas fa-paw me-2"></i>
          Endangered Wildlife Conservation Classifier
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* Home */}
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                <i className="fas fa-home me-1"></i> Home
              </Link>
            </li>

            {/* Detection Log */}
            <li className="nav-item">
              <Link className="nav-link text-white" to="/history">
                <i className="fas fa-history me-1"></i> Detection Log
              </Link>
            </li>

            {/* Species Database */}
            <li className="nav-item">
              <Link className="nav-link text-white" to="/species">
                <i className="fas fa-database me-1"></i> Species Database
              </Link>
            </li>

            {/* Analyze Dropdown */}
            <li className="nav-item dropdown ms-lg-3">

              <button
                className="btn btn-warning btn-sm dropdown-toggle fw-semibold"
                id="analysisDropdown"
                data-bs-toggle="dropdown"
              >
                <i className="fas fa-upload me-1"></i> Analyze
              </button>

              <ul className="dropdown-menu dropdown-menu-end shadow">

                <li>
                  <Link className="dropdown-item" to="/audio-analysis">
                    <i className="fas fa-microphone me-2"></i>
                    Audio Analysis
                  </Link>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item" to="/image-analysis">
                    <i className="fas fa-camera me-2"></i>
                    Image Analysis
                  </Link>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item" to="/video-analysis">
                    <i className="fas fa-video me-2"></i>
                    Video Analysis
                  </Link>
                </li>

              </ul>

            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;


import { Link } from "react-router-dom";

function SpeciesInfo({ species }) {
  if (!species) return <div className="container mt-5">No species selected</div>;

  return (
    <div className="container">

      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/species">Endangered Species List</Link>
          </li>
          <li className="breadcrumb-item active">{species.name}</li>
        </ol>
      </nav>

      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-lg-8">

          <div className="card mb-4">

            <div className="card-header bg-danger text-white">
              <h1 className="h3 mb-0">{species.name}</h1>
            </div>

            <div className="card-body">

              <p className="text-muted">
                <em>{species.scientific_name}</em>
              </p>

              <span className="badge bg-danger mb-3">
                {species.conservation_status}
              </span>

              <div className="row mb-4">

                <div className="col-md-4 text-center">
                  <i
                    className="fas fa-paw text-danger"
                    style={{ fontSize: "6rem" }}
                  ></i>
                </div>

                <div className="col-md-8">
                  <h2 className="h4 border-bottom pb-2 mb-3">
                    Description
                  </h2>
                  <p>{species.description}</p>
                </div>

              </div>

              {/* Habitat */}
              <div className="card mb-3 bg-dark text-white">
                <div className="card-header">
                  Habitat
                </div>

                <div className="card-body">
                  {species.habitat}
                </div>
              </div>

              {/* Threats */}
              <div className="card mb-3 bg-dark text-white">

                <div className="card-header">
                  Threats
                </div>

                <div className="card-body">
                  <ul>
                    {species.threats?.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Population */}
              {species.population && (
                <div className="alert alert-info">
                  Population: {species.population}
                </div>
              )}

              {/* Fun facts */}
              {species.fun_facts && (
                <div className="card bg-dark text-white">

                  <div className="card-header">
                    Fun Facts
                  </div>

                  <div className="card-body">
                    <ul>
                      {species.fun_facts.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-lg-4">

          <div className="card mb-4">

            <div className="card-header bg-success text-white">
              Detection Options
            </div>

            <div className="card-body">

              <p>
                Upload audio recordings or wildlife images to detect this species.
              </p>

              <div className="d-grid gap-2">
                <Link to="/#upload-section" className="btn btn-primary">
                  Upload Audio
                </Link>

                <Link to="/#upload-section" className="btn btn-warning">
                  Upload Image
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom buttons */}

      <div className="d-flex justify-content-between mt-4">

        <Link to="/species" className="btn btn-outline-secondary">
          Back to Species List
        </Link>

        <Link to="/" className="btn btn-outline-primary">
          Home
        </Link>

      </div>

    </div>
  );
}

export default SpeciesInfo;
import "./App.css";
import PipelineCanvas from "./components/PipelineCanvas";

function App() {
  return (
    <div className="app">

    {/* Application Header */}
    <header className="header">
      <h1>🏗️ DataFlow Architect</h1>
      <p>Design. Visualize. Validate. Document.</p>
    </header>

    {/* Main Content */}
    <main className="main">

      {/* Welcome Section */}
      <section className="welcome">
        <h2>Welcome to DataFlow Architect</h2>

        <p>
          A visual workspace for designing modern data pipeline architectures.
        </p>

        <button
          className="primary-button"
          onClick={() => 
            alert("Pipeline Designer coming soon!")
          }
        >
          Create New Pipeline
        </button>
      </section>

      <section className="pipeline-section">
        <h2>Visual Pipeline Designer</h2>

        <p>
          Drag components around and connct them to design your data architecture.
        </p>

        <PipelineCanvas />
      </section>

      {/* Feature Cards */}
      <section className="features">

        <div className="feature-card">
          <h3>🔗 Design</h3>
          <p>
            Create data pipelines using visual architecture components.
          </p>
        </div>

        <div className="feature-card">
          <h3>📊 Visualize</h3>
          <p>
            Understand how data flows between systems.
          </p>
        </div>

        <div className="feature-card">
          <h3>✅ Validate</h3>
          <p>
            Identify potential architecture design issues.
          </p>
        </div>

        <div className="feature-card">
          <h3>📄 Document</h3>
          <p>
            Export architecture designs and documentation.
          </p>
        </div>

        </section>
        
      </main>

    {/* Footer */}
    <footer className="footer">
      <p>© 2026 DataFlow Architect. All rights reserved. | Version 0.1.0</p>
    </footer>

    </div>
  );
}

export default App;
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="landing">
      <section className="landing__hero" aria-labelledby="landing-heading">
        <h1 id="landing-heading">Plan your path to studying in Germany</h1>
        <p className="landing__lead">
          International students face a complex application process — language
          requirements, APS certification, intake deadlines, and program-specific
          rules. NextStepGermany helps you understand where you stand and what to
          do next.
        </p>
        <Link to="/readiness" className="btn btn--primary btn--large">
          Check My Readiness
        </Link>
      </section>

      <section className="landing__features" aria-labelledby="features-heading">
        <h2 id="features-heading">How it works</h2>
        <ol className="landing__steps">
          <li>Enter your academic profile and language background.</li>
          <li>Receive an AI-powered readiness assessment.</li>
          <li>Review strengths, gaps, and recommended next steps.</li>
        </ol>
      </section>
    </div>
  );
}

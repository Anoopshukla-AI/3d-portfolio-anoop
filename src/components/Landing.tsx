import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { portfolioData } from "../data/portfolio";

const { personalInfo, heroContent } = portfolioData;

const proofPoints = [
  { value: "25/25", label: "eval cases (15+10, two customers)" },
  { value: "9+ / 2 yrs", label: "IT / AI automation" },
  { value: "Immediate", label: "Delhi NCR / Remote" },
];

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1 aria-label="Anoop Shukla, AI Automation Engineer">
              ANOOP
              <br />
              <span>SHUKLA</span>
            </h1>
            <p style={{ maxWidth: "34rem", marginTop: "1rem", lineHeight: 1.6 }}>
              AI Automation Engineer building LangChain, LangGraph, n8n and RAG
              agents for hiring teams in Delhi NCR and remote roles.
            </p>
            <p style={{ marginTop: "0.75rem", fontWeight: 600 }}>
              {heroContent.hireLine}
            </p>
            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
              {proofPoints.map((point) => (
                <div key={point.label}>
                  <strong style={{ display: "block", fontSize: "1.6rem" }}>{point.value}</strong>
                  <span>{point.label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
              <a href="#contact" style={{ padding: "0.7rem 1.4rem", borderRadius: "999px", background: "#22d3ee", color: "#020617", fontWeight: 700, textDecoration: "none" }}>
                Contact Me
              </a>
              <a href={`mailto:${personalInfo.email}`} style={{ padding: "0.7rem 1.4rem", borderRadius: "999px", border: "1px solid currentColor", fontWeight: 600, textDecoration: "none" }}>
                {personalInfo.email}
              </a>
            </div>
          </div>
          <div className="landing-info">
            <h3>AI &amp;</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Automation</div>
              <div className="landing-h2-2">Systems</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Systems</div>
              <div className="landing-h2-info-1">Automation</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

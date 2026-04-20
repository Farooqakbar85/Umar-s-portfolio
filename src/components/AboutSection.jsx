import "./AboutSection.css";

const skills = [
  { name: "Python", icon: "🐍" },
  { name: "R", icon: "📊" },
  { name: "Google Earth Engine", icon: "🌍" },
  { name: "SWAT", icon: "💧" },
  { name: "MODFLOW", icon: "🔬" },
  { name: "ArcGIS / QGIS", icon: "🗺️" },
  { name: "JavaScript", icon: "⚡" },
  { name: "Machine Learning", icon: "🤖" },
];

const interests = [
  "Land use/land cover (LULC) mapping using machine learning models",
  "Geospatial monitoring and modeling of water resources in climate-affected regions",
  "Evapotranspiration (ET) modeling using Eddy Covariance Tower & satellite data",
  "Irrigation expansion mapping using high-resolution remote sensing imagery",
  "Groundwater–surface water interaction modeling using SWAT and MODFLOW",
  "Downscaling GRACE and climate datasets (rainfall, temperature)",
  "Groundwater vulnerability assessment using GIS-based DRASTIC models",
  "Earth system modeling for water policy and climate adaptation planning",
  "Google Earth Engine (GEE) for large-scale environmental data analysis",
];

const mentors = [
  { name: "Dr. Ali Mirchi", role: "Associate Professor", url: "https://experts.okstate.edu/amirchi" },
  { name: "Dr. Arfan Arshad", role: "Water Resources Specialist", url: "https://www.linkedin.com/in/arfanarshad/" },
  { name: "Dr. Sara Alian", role: "Assistant Professor", url: "https://experts.okstate.edu/sara.alian" },
  { name: "Dr. Sumon Datta", role: "Assistant Professor", url: "https://experts.okstate.edu/sumon.datta" },
  { name: "Dr. Kevin Wagner", role: "Associate Professor", url: "https://experts.okstate.edu/kevin.wagner" },
];

export default function AboutSection() {
  return (
    <div className="about-wrap">
      <div className="about-inner">
        <div className="about-left">
          <span className="section-label">About</span>
          <h2 className="about-title">Research at the Intersection of Earth & Data</h2>
          <p className="about-bio">
            I am Muhammad Umar Akbar, working as a Graduate Research Assistant in the Department 
            of Biosystems and Agricultural Engineering at Oklahoma State University, Stillwater.
          </p>
          <p className="about-bio">
            My research integrates ground-based data and remote sensing datasets to advance 
            hydrology, climate change studies, agriculture, water resource planning, and systems 
            modeling — supporting sustainability frameworks in Oklahoma, Texas, and the Irrigated 
            Indus Basin (IIB) in Pakistan.
          </p>

          <div className="skills-grid">
            {skills.map((s) => (
              <div key={s.name} className="skill-chip">
                <span>{s.icon}</span>
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right">
          <div className="interests-card">
            <h3 className="card-heading">Research Interests</h3>
            <ul className="interests-list">
              {interests.map((item, i) => (
                <li key={i} className="interest-item">
                  <span className="interest-dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mentors-section">
        <h3 className="mentors-title">Research Mentors &amp; Collaborators</h3>
        <div className="mentors-grid">
          {mentors.map((m) => (
            <a key={m.name} href={m.url} target="_blank" rel="noreferrer" className="mentor-card">
              <div className="mentor-avatar">{m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
              <div>
                <div className="mentor-name">{m.name}</div>
                <div className="mentor-role">{m.role}</div>
              </div>
              <span className="mentor-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

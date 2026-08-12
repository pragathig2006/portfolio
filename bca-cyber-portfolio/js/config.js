/* ==========================================================================
   EASY PORTFOLIO CONFIGURATION FILE - TAILORED FOR PRAGATHI G
   ========================================================================== */

const defaultConfig = {
  // Your Name & Selected Professional Title
  name: "Pragathi G",
  title: "Full-Stack Web Developer & BCA Specialist | Building Scalable Web Apps",
  
  // Your Contact & Social Links
  email: "pragathi.g@example.com",
  github: "https://github.com/pragathig2006",
  linkedin: "https://www.linkedin.com/in/pragathig",
  twitter: "#",
  
  // Academic & Location Info
  degree: "Bachelor of Computer Applications (BCA)",
  location: "Available Globally / Remote & On-Site"
};

// Load saved configuration from localStorage if available, otherwise use defaultConfig
function loadConfig() {
  const saved = localStorage.getItem('bca_cyber_portfolio_config');
  if (saved) {
    try {
      return { ...defaultConfig, ...JSON.parse(saved) };
    } catch (e) {
      return defaultConfig;
    }
  }
  return defaultConfig;
}

// Save configuration to localStorage
function saveConfig(newConfig) {
  localStorage.setItem('bca_cyber_portfolio_config', JSON.stringify(newConfig));
}

let userConfig = loadConfig();

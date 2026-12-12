import React from "react";

// The ShifaCare mark: a plus with a rose dot, the colour of the jali
const Logo = ({ light = false }) => (
  <span className={light ? "logo logo-light" : "logo"}>
    <svg viewBox="0 0 32 32" aria-hidden="true" className="logo-mark">
      <rect width="32" height="32" rx="9" fill="#0B5563" />
      <rect x="13" y="7" width="6" height="18" rx="2" fill="#fff" />
      <rect x="7" y="13" width="18" height="6" rx="2" fill="#fff" />
      <circle cx="25" cy="7" r="4" fill="#B5536A" stroke="#0B5563" strokeWidth="1.5" />
    </svg>
    <span className="logo-word">ShifaCare</span>
    <span className="logo-urdu" lang="ur">شفا</span>
  </span>
);

export default Logo;

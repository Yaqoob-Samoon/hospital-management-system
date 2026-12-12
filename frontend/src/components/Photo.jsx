import React, { useState } from "react";

// Shows a photo from public/images, or the jali pattern if the file is missing
// hideIfMissing: show nothing at all until the photo is added
const Photo = ({ name, alt, className = "", emptyClass = "photo-empty", hideIfMissing = false }) => {
  const [missing, setMissing] = useState(false);
  if (missing && hideIfMissing) return null;
  if (missing) return <div className={`${className} ${emptyClass}`} aria-hidden="true" />;
  return <img className={className} src={`/images/${name}`} alt={alt} loading="lazy" onError={() => setMissing(true)} />;
};

export default Photo;

import React from "react";

const Avatar = ({ person, size = 44 }) => {
  const url = person?.docAvatar?.url;
  const initials = `${person?.firstName?.[0] || ""}${person?.lastName?.[0] || ""}`;
  return url ? (
    <img className="avatar" src={url} alt="" width={size} height={size} />
  ) : (
    <span className="avatar avatar-initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials.toUpperCase()}
    </span>
  );
};

export default Avatar;

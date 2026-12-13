// Cookie settings shared by login and logout.
// In production the site is served over HTTPS, so cookies are marked secure.
// The Vercel sites forward /api to this server, so the cookie is first-party
// and "lax" is enough (no third-party cookie problems in Safari).
export const cookieOptions = (expires) => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  expires,
});

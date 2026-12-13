import { cookieOptions } from "./cookieOptions.js";

export const generateToken = (user, message, statusCode, res) => {
    const token = user.generateJsonWebToken();
    // Determine the cookie name based on the user's role
    const cookieName = `${user.role.toLowerCase()}Token`;
    user.password = undefined; // never send the hash back
  
    res
      .status(statusCode)
      .cookie(
        cookieName,
        token,
        cookieOptions(new Date(Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000))
      )
      .json({
        success: true,
        message,
        user,
        token,
      });
  };
  
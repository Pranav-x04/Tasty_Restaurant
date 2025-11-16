// Importing for handling token verification(For ensuring the user has logged in)
// to check and decode login tokens (in simple)
const jwt = require("jsonwebtoken");

// Secret key used to verify the JWT token (should be kept safe and stored in environment variables)
const JWT_SECRET = process.env.JWT_SECRET;// Use .env variable in real apps

//To check if a request has a valid token before allowing access to protected APIs
function authenticateToken(req, res, next) 
{
  // Gets the header which contains the token 
  const authHeader = req.headers["authorization"]; // from frontend: Authorization: Bearer <token>

  // Extracts the token part by splitting into 2 part [bearer , actual_token_here]
  const token = authHeader && authHeader.split(" ")[1]; // Extract the token

  if (!token) {
    return res.status(401).json({ error: "Access denied. Token missing." });
  }
  
  try 
  {
    // console.log("🧪 Incoming Token");
    const decoded = jwt.verify(token, JWT_SECRET); //you try to verify it using your secret password.(jwt_secret)
    // If verification is successful, store the decoded user data in the request object for later use
    req.user = decoded;

    // Allow the request to move forward to the next middleware or route handler
    next();
  } 
  catch (err) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
}

module.exports = authenticateToken;

//his middleware checks if the incoming request has a valid token, and only then allows access to protected APIs.
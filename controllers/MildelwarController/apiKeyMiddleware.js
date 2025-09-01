import dotenv from "dotenv";
dotenv.config()
export default function apiKeyAuth(req, res, next) {
  console.log(req.header("x-api-key"));
  
  const apiKey = req.header("x-api-key");

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(403).json({ error: "Forbidden: Invalid API key" });
  }

  next();
}

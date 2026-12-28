require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = Number(process.env.PORT) || 5000;

const validateEnvironment = () => {
  const requiredVariables = ["MONGODB_URI", "JWT_SECRET"];
  const missingVariables = requiredVariables.filter(
    (variable) => !process.env[variable],
  );

  if (missingVariables.length > 0) {
    throw new Error(`Missing environment variables: ${missingVariables.join(", ")}`);
  }
};

const startServer = async () => {
  validateEnvironment();
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Support Ticket API is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Unable to start the server:", error.message);
  process.exit(1);
});

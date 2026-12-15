import "dotenv/config";
import dns from "node:dns";
import http from "node:http";
import app from "./app.js";
import connectDB from "./config/db.js";

// Optional DNS override for environments where the system resolver cannot
// resolve MongoDB Atlas SRV records. Leave DNS_SERVERS unset to use OS DNS.
if (process.env.DNS_SERVERS) {
  const servers = process.env.DNS_SERVERS.split(",").map((value) => value.trim()).filter(Boolean);
  if (servers.length) dns.setServers(servers);
}

const PORT = Number(process.env.PORT) || 5001;
const server = http.createServer(app);

try {
  await connectDB();
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`CinemaForAll API listening on port ${PORT}`);
  });
} catch (error) {
  console.error("Startup failed:", error.message);
  process.exit(1);
}

const shutdown = async (signal) => {
  console.log(`${signal} received; shutting down gracefully.`);
  server.close(async () => {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
    process.exit(0);
  });
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

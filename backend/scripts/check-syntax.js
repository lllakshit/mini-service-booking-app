const { spawnSync } = require("child_process");
const path = require("path");

const files = [
  "app.js",
  "server.js",
  "controllers/bookingController.js",
  "models/bookingModel.js",
  "routes/bookingRoutes.js"
];

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", path.join(process.cwd(), file)], {
    stdio: "inherit"
  });

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}


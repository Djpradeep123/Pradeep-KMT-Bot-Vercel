// Vercel serverless entrypoint. The app can serve dashboard/API requests,
// but WhatsApp sockets and timers are not persistent across function invocations.
const app = require("../server");
module.exports = app;

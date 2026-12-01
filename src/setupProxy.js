const visits = require("../api/visits");

module.exports = function setupProxy(app) {
  app.get("/api/visits", visits);
};

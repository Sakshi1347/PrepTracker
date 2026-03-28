const config = {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "Mukku@9354",
    name: process.env.DB_NAME || "interview_prep"
  }
};

module.exports = config;

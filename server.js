const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const submissionRoutes = require("./src/routes/submissions");
const problemRoutes = require("./src/routes/problems");
const languageRoutes = require("./src/routes/languages");
const { errorHandler } = require("./src/middleware/errorHandler");
const { notFound } = require("./src/middleware/notFound");

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
    message: {
        error: "Too many requests from this IP, please try again later.",
    },
});
app.use(limiter);

// CORS configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,
    })
);

// Logging
app.use(morgan("combined"));

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

// API routes
app.use("/api/submissions", submissionRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/languages", languageRoutes);

// API documentation
app.get("/api", (req, res) => {
    res.json({
        message: "LeetCode API - Code Submission and Execution Service",
        version: "1.0.0",
        endpoints: {
            "GET /health": "Health check",
            "GET /api": "API documentation",
            "POST /api/submissions": "Submit code for execution",
            "GET /api/submissions/:id": "Get submission result",
            "GET /api/problems": "Get all problems",
            "POST /api/problems": "Create a new problem",
            "GET /api/problems/:id": "Get problem by ID",
            "PUT /api/problems/:id": "Update problem",
            "DELETE /api/problems/:id": "Delete problem",
            "GET /api/languages": "Get supported programming languages",
        },
    });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📚 API documentation: http://localhost:${PORT}/api`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});

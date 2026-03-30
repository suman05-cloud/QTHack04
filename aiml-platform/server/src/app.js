const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const { checkConnection } = require('./config/db');
const websocketService = require('./services/websocket.service');

// Routes
const authRoutes = require('./routes/auth.routes');
const modelsRoutes = require('./routes/models.routes');
const datasetsRoutes = require('./routes/datasets.routes');
const jobsRoutes = require('./routes/jobs.routes');
const inferenceRoutes = require('./routes/inference.routes');

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
websocketService.init(server);

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB Connection
checkConnection();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/models', modelsRoutes);
app.use('/api/datasets', datasetsRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/inference', inferenceRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = { app, server };

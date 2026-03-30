const socketIO = require('socket.io');

let io;

const init = (server) => {
  io = socketIO(server, {
    cors: {
      origin: '*', // Adjust for production
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join room for specific job progress updates
    socket.on('subscribe:job', (jobId) => {
      socket.join(`job:${jobId}`);
      console.log(`Socket ${socket.id} subscribed to job: ${jobId}`);
    });

    socket.on('unsubscribe:job', (jobId) => {
      socket.leave(`job:${jobId}`);
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  return io;
};

const sendProgress = (jobId, progressData) => {
  if (io) {
    io.to(`job:${jobId}`).emit('job:progress', progressData);
  }
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

module.exports = {
  init,
  sendProgress,
  getIO,
};

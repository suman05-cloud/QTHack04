import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';

const useWebSocket = (jobId) => {
  const { token } = useAuthStore();
  const { updateJobProgress } = useJobStore();

  useEffect(() => {
    if (!token) return;

    const socket = io('/', {
      auth: { token },
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
      if (jobId) {
        socket.emit('subscribe:job', jobId);
      }
    });

    socket.on('job:progress', (data) => {
      console.log('Job progress data:', data);
      updateJobProgress(data.jobId, data);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    return () => {
      if (jobId) {
        socket.emit('unsubscribe:job', jobId);
      }
      socket.disconnect();
    };
  }, [token, jobId, updateJobProgress]);
};

export { useWebSocket };

import { create } from 'zustand';
import axios from 'axios';

const useJobStore = create((set, get) => ({
  jobs: [],
  activeJobId: null,
  activeJobLogs: [],
  loading: false,

  fetchJobs: async () => {
    set({ loading: true });
    try {
      const response = await axios.get('/api/jobs');
      set({ jobs: response.data.data, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  updateJobProgress: (jobId, progressData) => {
    const { jobs } = get();
    const updatedJobs = jobs.map(job => 
      job.id === jobId ? { ...job, ...progressData } : job
    );
    
    set({ jobs: updatedJobs });
    
    if (get().activeJobId === jobId) {
      set({ activeJobLogs: progressData.logs ? progressData.logs.split('\n') : [] });
    }
  },

  setActiveJob: (jobId) => {
    const job = get().jobs.find(j => j.id === jobId);
    set({ 
      activeJobId: jobId, 
      activeJobLogs: job && job.logs ? job.logs.split('\n') : [] 
    });
  }
}));

export { useJobStore };

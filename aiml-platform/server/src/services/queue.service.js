const Queue = require('bull');
const config = require('../config/env');
const websocketService = require('./websocket.service');
const mlService = require('./ml.service');
const { Job, MLModel } = require('../models');

// Separate queues for training and inference
const trainingQueue = new Queue('training-jobs', config.REDIS_URL);

trainingQueue.process(async (job) => {
  const { jobId, modelId, userId, datasetId } = job.data;
  const dbJob = await Job.findByPk(jobId);
  const model = await MLModel.findByPk(modelId);

  if (!dbJob || !model) throw new Error('Job or Model not found in DB');

  try {
    await dbJob.update({ status: 'running', started_at: new Date() });
    await model.update({ status: 'training' });

    // Calling ML worker for background training (simulated by Python worker)
    const trainRequest = await mlService.train(modelId, datasetId);
    console.log('ML Training Queued in worker:', trainRequest);

    // Continue with simulation as per the requirements for real-time WebSocket progress
    // In a production app, the worker would push progress updates to a shared Redis channel or another way
    for (let i = 1; i <= 10; i++) {
        await new Promise(r => setTimeout(r, 1000));
        const progress = i * 10;
        await dbJob.update({ 
            progress: progress,
            logs: dbJob.logs + `\nEpoch ${i}: loss=${(1/i).toFixed(4)}, accuracy=${(0.5 + i/20).toFixed(4)}`
        });
        
        websocketService.sendProgress(jobId, {
            jobId,
            progress,
            logs: dbJob.logs,
            status: 'running'
        });
    }

    await dbJob.update({ status: 'completed', finished_at: new Date(), progress: 100 });
    await model.update({ status: 'ready', accuracy: 0.95, loss: 0.05 });

    websocketService.sendProgress(jobId, {
        jobId,
        progress: 100,
        status: 'completed',
        result: { accuracy: 0.95, loss: 0.05 }
    });

    return { success: true };
  } catch (error) {
    await dbJob.update({ status: 'failed', logs: dbJob.logs + `\nError: ${error.message}` });
    await model.update({ status: 'failed' });
    
    websocketService.sendProgress(jobId, {
        jobId,
        status: 'failed',
        error: error.message
    });
    
    throw error;
  }
});

const addTrainingJob = async (modelId, userId, datasetId) => {
  const dbJob = await Job.create({
    modelId,
    userId,
    type: 'train',
    status: 'pending',
  });

  const queueJob = await trainingQueue.add({
    jobId: dbJob.id,
    modelId,
    userId,
    datasetId,
  });

  return { dbJob, queueJob };
};

module.exports = {
  addTrainingJob,
  trainingQueue,
};

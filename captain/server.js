const http = require('http');
const app = require('./app');
const RabbitMQ = require('./service/rabbit');
const { initCaptainQueue } = require('./controllers/captain.controller');
const server = http.createServer(app);

const PORT = 3002;

(async () => {
  try {
    await RabbitMQ.connectRabbitMQ(); 
    await initCaptainQueue();         

    server.listen(PORT, () => {
      console.log(`Captain service running on port ${PORT}`);
    });
  } catch (error) {
    console.error(' Failed to start Captain service:', error);
    process.exit(1);
  }
})();
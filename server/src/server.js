import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import { connectDB } from './config/db.js';
import { createServer } from 'http';
import { initSockets } from './sockets/socketHandler.js';

// Connect DB
connectDB();

const httpServer = createServer(app);

// Initialize Socket.IO
initSockets(httpServer);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

import { Server } from 'socket.io';

let ioInstance;

export const initSockets = (httpServer) => {
    ioInstance = new Server(httpServer, {
        cors: { origin: '*', methods: ['GET', 'POST'] }
    });

    ioInstance.on('connection', (socket) => {
        console.log('User connecting to sockets:', socket.id);

        socket.on('join_room', (roomId) => {
            socket.join(roomId);
            console.log(`Socket ${socket.id} joined ${roomId}`);
        });

        socket.on('driver:location:update', (data) => {
            if (data.orderId) {
                ioInstance.to(`order_${data.orderId}`).emit('driver:location:update', data);
            }
        });

        socket.on('disconnect', () => {
            console.log('Socket disconnect:', socket.id);
        });
    });

    return ioInstance;
};

export const getIo = () => ioInstance;

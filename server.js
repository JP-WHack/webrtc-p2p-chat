const WebSocket = require('ws');
const http = require('http');
const express = require('express');

const app = express();
app.use(express.static('public'));

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const clients = new Map();
let clientIdCounter = 0;

wss.on('connection', (ws) => {
    const id = ++clientIdCounter;
    clients.set(id, ws);
    console.log(`[SERVER] New client connected: ID ${id}`);

    ws.send(JSON.stringify({ type: 'yourId', id: id }));

    ws.on('message', (message) => {
        let data;
        try {
            data = JSON.parse(message);
        } catch (e) {
            console.error('[SERVER] Invalid JSON received.');
            return;
        }

        if (data.type === 'signal') {
            const targetId = data.targetId;
            const signalData = data.payload;

            const targetWs = clients.get(targetId);

            if (targetWs && targetWs.readyState === WebSocket.OPEN) {
                targetWs.send(JSON.stringify({
                    type: 'signal',
                    senderId: id,
                    payload: signalData
                }));
                console.log(`[SERVER] Signal from ${id} to ${targetId} (Type: ${signalData.type})`);
            } else {
                console.log(`[SERVER] Target client ${targetId} not found or not ready.`);
            }
        } else if (data.type === 'requestTargetId') {
            const availablePeers = Array.from(clients.keys()).filter(peerId => peerId !== id);
            ws.send(JSON.stringify({
                type: 'availablePeers',
                peers: availablePeers
            }));
        }
        
    });

    ws.on('close', () => {
        clients.delete(id);
        console.log(`[SERVER] Client disconnected: ID ${id}`);
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`[SERVER] Signaling server running on http://localhost:${PORT}`);
    console.log(`[SERVER] Front-end files served from http://localhost:${PORT}`);
});

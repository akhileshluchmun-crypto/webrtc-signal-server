const WebSocket = require("ws");
const port = process.env.PORT || 10000;
const wss = new WebSocket.Server({ port });
console.log("✅ Signaling server running on port " + port);

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.on("message", (message) => {
    // Relay any message to all other clients
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });
  ws.on("close", () => console.log("Client disconnected"));
});

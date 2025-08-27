import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080, host: "0.0.0.0" });

wss.on("connection", function connection(ws) {
  ws.on("error", console.error);

  ws.on("message", function message(data) {
    console.log("received: %s", data);
    wss.clients.forEach((client) => {
      client.send(String(data));
    });
  });

  // ws.send("something");
});

console.log("server running...");

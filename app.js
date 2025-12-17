const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
const chatSocket = require("./socket/chatsocket");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

mongoose
  .connect("mongodb://127.0.0.1:27017/chatapp1")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
chatSocket(io);

server.listen(4444, () => {
  console.log("Server running on 4444");
});

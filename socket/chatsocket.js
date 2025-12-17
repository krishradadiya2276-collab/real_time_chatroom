const Message = require("../models/Message");

const users = {};

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", async ({ username }) => {
      users[socket.id] = { username };

      const messages = await Message.find().sort({ time: 1 }).limit(15);
      socket.emit("loadMessages", messages);

      socket.broadcast.emit("notification",username+"    joined the chat");

      io.emit("userList", Object.values(users));
    });

    socket.on("chatMessage", async (msg) => {
      const user = users[socket.id];
      if (!user) return;

      const message = new Message({
        username: user.username,
        message: msg
      });

      await message.save();
      io.emit("message", message);
    });

    socket.on("typing", () => {
      const user = users[socket.id];
      if (!user) return;
      socket.broadcast.emit("typing",user.username+"    is typing..." );
    });

    socket.on("disconnect", () => {const user = users[socket.id];
      if (user) {
        socket.broadcast.emit(
          "notification",user.username+"    left the chat");
        delete users[socket.id];
        io.emit("userList", Object.values(users));
      }
      console.log("User disconnected:", socket.id);
    });
  });
};

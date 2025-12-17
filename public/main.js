const socket = io();
const username = new URLSearchParams(window.location.search).get("username");

const messages = document.getElementById("messages");
const usersList = document.getElementById("users");
const typing = document.getElementById("typing");
const msgInput = document.getElementById("msg");
const msgForm = document.getElementById("msgForm");
const disconnectBtn = document.getElementById("disconnectBtn");
const lastuserlist = document.getElementById("lastuser");

socket.emit("joinRoom", { username });

function addMessage({ username, message, time }) {
  const t = new Date(time).toLocaleTimeString();

  if (username === "krish") { 
  messages.innerHTML += `<div style="
  max-width:60%;
  background:#dcf8c6;
  color:#000;
  padding:8px 12px;
  margin:8px;
  border-radius:8px 8px 0 8px;
  align-self:flex-end;
  font-family:Arial;
">
 <div style="font-size:12px;font-weight:bold;color:#075e54;margin-bottom:2px;">
    ${username}
  </div>
  <div style="font-size:14px;">
    ${message}
  </div>
  <div style="font-size:10px;color:#555;text-align:right;margin-top:4px;">
    ${t}
  </div>
</div>
`


}
else{
 messages.innerHTML += ` <div style="
  max-width:60%;
  background:#ffffff;
  color:#000;
  padding:8px 12px;
  margin:8px;
  border-radius:8px 8px 8px 0;
  align-self:flex-start;
  font-family:Arial;
">
  <div style="font-size:12px;font-weight:bold;color:#075e54;margin-bottom:2px;">
    ${username}
  </div>
  <div style="font-size:14px;">
    ${message}
  </div>
  <div style="font-size:10px;color:#555;text-align:right;margin-top:4px;">
    ${t}
  </div>
</div>
`;

}
}
socket.on("loadMessages", function (msgs) {
  for (let i = 0; i < msgs.length; i++) {
    addMessage(msgs[i]);
  }
});

socket.on("message", addMessage);

socket.on("notification", msg => {
  messages.innerHTML += `<p class="notify">${msg}</p>`;
});

socket.on("typing", msg => {
  typing.innerText = msg;
  setTimeout(() => typing.innerText = "", 2000);
});

socket.on("userList", users => {
  usersList.innerHTML = users
    .map(user =>`<li>${user.username}</li>`)
    .join("");
});

msgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = msgInput.value;
  if (!msg) return;
  socket.emit("chatMessage", msg);
  msgInput.value = "";
});

msgInput.addEventListener("input", () => socket.emit("typing"));

disconnectBtn.addEventListener("click", () => {
  socket.disconnect();
  window.location.href = "index.html";
});

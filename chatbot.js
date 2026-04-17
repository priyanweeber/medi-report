window.onload = function () {

  const toggle = document.getElementById("chat-toggle");
  const chatbox = document.getElementById("chatbox");

  if (toggle && chatbox) {
    toggle.onclick = function () {
      chatbox.style.display =
        chatbox.style.display === "block" ? "none" : "block";
    };
  }

};

const messages = document.getElementById("chat-messages");

toggle.onclick = function () {
  chatbox.style.display =
    chatbox.style.display === "flex" ? "none" : "flex";
};

function addMessage(text, className) {

  const msg = document.createElement("div");
  msg.className = "message " + className;
  msg.innerText = text;

  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {

  const input = document.getElementById("user-input");
  const text = input.value;

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  const typing = document.createElement("div");
  typing.className = "message bot";
  typing.innerText = "Typing...";
  messages.appendChild(typing);

  const API_KEY = "AIzaSyDcHuuE_jU7c_WEN2S1OWGjGlfUM7kY3BE";

  try {

  const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: text }]
        }
      ]
    })
  }
);

const data = await response.json();

console.log(data); // helps debugging

if (data.candidates && data.candidates.length > 0) {
  const reply = data.candidates[0].content.parts[0].text;
  addMessage(reply, "bot");
} else {
  addMessage("⚠️ AI couldn't respond. Check API key or request.", "bot");
}

  } catch (error) {

    typing.remove();
    console.error(error);
    addMessage("⚠️ Network error. Please check internet.", "bot");

  }

}
function sendMessage() {
  let input = document.getElementById("user-input").value.toLowerCase();
  let chat = document.getElementById("chat-messages");

  let reply = "";

  if (medicineDB[input]) {
    let data = medicineDB[input];

    reply = `
      💊 Medicines: ${data.medicines.join(", ")} <br>
      👨‍⚕️ Doctor: ${data.doctor}
    `;
  } else {
    reply = "❌ Sorry, I don't have data for that.";
  }

  chat.innerHTML += `<p><b>You:</b> ${input}</p>`;
  chat.innerHTML += `<p><b>AI:</b> ${reply}</p>`;
}
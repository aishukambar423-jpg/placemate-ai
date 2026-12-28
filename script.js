const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");

function addMessage(message, type) {
  const div = document.createElement("div");

  div.className = type;
  div.textContent = message;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const question = input.value.trim();

  if (!question || sendBtn.disabled) return;

  addMessage(question, "user-message");

  input.value = "";
  sendBtn.disabled = true;
  sendBtn.textContent = "Wait...";

  const loading = document.createElement("div");
  loading.className = "bot-message";
  loading.textContent = "PlaceMate AI is thinking...";
  chatBox.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question
      })
    });

    const data = await response.json();

    loading.textContent = data.reply ||
      "Sorry, no answer received.";

    if (!response.ok) {
      loading.textContent = data.reply ||
        "Something went wrong.";
    }

  } catch (error) {
    loading.textContent =
      "Unable to connect. Please check your server.";
  }

  sendBtn.disabled = false;
  sendBtn.textContent = "Send";
  input.focus();
}

function askQuestion(question) {
  input.value = question;
  sendMessage();
}
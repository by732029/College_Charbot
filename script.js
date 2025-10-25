// Get elements
const chatbox = document.getElementById('chatbox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Append message to chatbox
function appendMessage(msg, sender) {
  const div = document.createElement('div');
  div.classList.add(sender === 'user' ? 'user-msg' : 'bot-msg');
  div.innerText = msg;
  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Send user message and get bot reply
function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  appendMessage(msg, 'user');
  userInput.value = '';

  fetch('http://localhost:4000/api/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: msg })
  })
  .then(res => res.json())
  .then(data => appendMessage(data.answer, 'bot'))
  .catch(err => appendMessage('Error connecting to server', 'bot'));
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

// Show default greeting on page load
window.addEventListener('DOMContentLoaded', () => {
  const greetings = [
    "Hello! Ask me about fees, courses, or facilities. For example: 'What are the fees for BSc?'",
    "Hi there! I can help you with course fees, facilities, and more.",
    "Welcome! You can ask me anything about our courses and fees."
  ];
  // Pick a random greeting
  const greetingMsg = greetings[Math.floor(Math.random() * greetings.length)];

  // Optional: add small delay to simulate bot typing
  setTimeout(() => appendMessage(greetingMsg, 'bot'), 500);
});


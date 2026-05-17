const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const chatWindow = document.getElementById('chatWindow');

const cannedResponses = [
  "Sure! Tell me more about what you're trying to do.",
  "That sounds interesting—I'd be happy to help!",
  "I can help with ideas, tips, or a quick answer. What exactly do you need?",
  "Let's solve it together. Can you share a few more details?",
  "Absolutely! I'm here to answer your questions."
];

function addMessage(text, type = 'bot') {
  const messageEl = document.createElement('div');
  messageEl.classList.add('message', `${type}-message`);

  const bubble = document.createElement('div');
  bubble.classList.add('message__bubble');
  bubble.innerHTML = `<p>${text}</p>`;

  messageEl.appendChild(bubble);
  chatWindow.appendChild(messageEl);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(userText) {
  const normalized = userText.trim().toLowerCase();

  if (!normalized) {
    return "Please type a message so I can respond.";
  }

  if (normalized.includes('hello') || normalized.includes('hi')) {
    return "Hi there! What can I help you with today?";
  }

  if (normalized.includes('help') || normalized.includes('support')) {
    return "Of course—I'm here to help. What do you need assistance with?";
  }

  if (normalized.includes('thanks') || normalized.includes('thank you')) {
    return "You're welcome! If you want, I can keep helping with anything else.";
  }

  if (normalized.includes('bye') || normalized.includes('goodbye')) {
    return "Goodbye! Come back anytime if you have more questions.";
  }

  return cannedResponses[Math.floor(Math.random() * cannedResponses.length)];
}

chatForm.addEventListener('submit', event => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) {
    return;
  }

  addMessage(text, 'user');
  userInput.value = '';

  setTimeout(() => {
    addMessage(getBotReply(text), 'bot');
  }, 600);
});

const memory = [];

function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const text = input.value.trim();
  if (!text) return;

  input.value = "";

  chatBox.innerHTML += `<div class="message user"><p>${text}</p></div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  const reply = generateReply(text);

  setTimeout(() => {
    chatBox.innerHTML += `<div class="message ai"><p>${reply}</p></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);
}

function generateReply(text) {
  const msg = text.toLowerCase();
  memory.push(msg);

  if (msg.includes("who") || msg.includes("vinicius")) {
    return "Vinícius Santos is a Brazilian Agricultural Technician and undergraduate student in Agronomy at UFAL. His work lies at the intersection of precision agriculture, artificial intelligence, drones, and geostatistical analysis.";
  }

  if (msg.includes("research")) {
    return "His research focuses on AI-driven crop monitoring, UAV imagery, geostatistics, and predictive models for crop yield, especially in sugarcane and corn production systems.";
  }

  if (msg.includes("drone")) {
    return "Vinícius has hands-on experience with UAV mapping and agricultural spraying drones, including maintenance, calibration, and field operations.";
  }

  if (msg.includes("collaboration") || msg.includes("visit")) {
    return "He is open to research collaboration, visiting researcher programs, and international academic opportunities.";
  }

  return "That’s a good question. In general, Vinícius’ work is centered on applying data science and artificial intelligence to solve real-world agricultural problems, combining field knowledge with advanced analytics.";
}

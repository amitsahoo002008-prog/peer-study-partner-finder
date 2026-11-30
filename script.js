const partners = [
  { id: 1, name: "Amit ", subject: "Mathematics", time: "Evening", style: "Doubt Solving", blocked: false, requested: false },
  { id: 2, name: "sahil", subject: "Design Thinking", time: "Morning", style: "Silent Co-working", blocked: false, requested: false },
  { id: 3, name: "Ayush", subject: "Python", time: "Night", style: "Group Discussion", blocked: false, requested: false },
  { id: 4, name: "Sneha Gupta", subject: "HTML", time: "Morning", style: "Group Discussion", blocked: false, requested: false },
  { id: 5, name: "Arjun Mehta", subject: "Orientation of computing", time: "Evening", style: "Doubt Solving", blocked: false, requested: false }
];

let incomingRequests = [
  { id: 101, name: "Ananya Roy", subject: "Mathematics", time: "Evening", style: "Doubt Solving" },
  { id: 102, name: "Vikram Das", subject: "Python", time: "Night", style: "Silent Co-working" }
];

let connectedPartners = [
  { id: 201, name: "Neha Kapoor", messages: ["Hi! Ready to revise HTML & CSS today?"] }
];

let activeChatId = null;

function showSection(id) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderPartners() {
  const sub = document.getElementById('filter-subject').value;
  const time = document.getElementById('filter-time').value;
  const style = document.getElementById('filter-style').value;
  const list = document.getElementById('partner-list');
  list.innerHTML = "";

  const filtered = partners.filter(p => !p.blocked &&
    (sub === "All" || p.subject === sub) &&
    (time === "All" || p.time === time) &&
    (style === "All" || p.style === style)
  );

  if (filtered.length === 0) {
    list.innerHTML = "<p>No matching study partners found.</p>";
    return;
  }

  filtered.forEach(p => {
    list.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p><strong>Subject:</strong> ${p.subject}</p>
        <p><strong>Availability:</strong> ${p.time}</p>
        <p><strong>Style:</strong> ${p.style}</p>
        <div class="actions">
          <button class="btn-primary" onclick="sendRequest(${p.id})" ${p.requested ? 'disabled' : ''}>
            ${p.requested ? 'Request Sent ✓' : 'Send Request'}
          </button>
          <button class="btn-danger" onclick="blockUser(${p.id})">Block / Report</button>
        </div>
      </div>
    `;
  });
}

function sendRequest(id) {
  const user = partners.find(p => p.id === id);
  user.requested = true;
  alert(`Study partner request sent to ${user.name}!`);
  renderPartners();
}

function blockUser(id) {
  const user = partners.find(p => p.id === id);
  if (confirm(`Are you sure you want to report and block ${user.name}?`)) {
    user.blocked = true;
    renderPartners();
  }
}

function renderRequests() {
  const list = document.getElementById('request-list');
  document.getElementById('req-count').innerText = incomingRequests.length;
  list.innerHTML = incomingRequests.length === 0 ? "<p>No pending requests.</p>" : "";

  incomingRequests.forEach(req => {
    list.innerHTML += `
      <div class="card">
        <h3>${req.name}</h3>
        <p><strong>Subject:</strong> ${req.subject}</p>
        <p><strong>Availability:</strong> ${req.time}</p>
        <p><strong>Style:</strong> ${req.style}</p>
        <div class="actions">
          <button class="btn-primary" onclick="handleRequest(${req.id}, true)">Accept</button>
          <button class="btn-secondary" onclick="handleRequest(${req.id}, false)">Reject</button>
        </div>
      </div>
    `;
  });
}

function handleRequest(id, accepted) {
  const index = incomingRequests.findIndex(r => r.id === id);
  const req = incomingRequests[index];
  if (accepted) {
    connectedPartners.push({ id: req.id, name: req.name, messages: ["Hey! Thanks for accepting my study request."] });
    alert(`You are now connected with ${req.name}! Check Messages tab.`);
  }
  incomingRequests.splice(index, 1);
  renderRequests();
  renderChatUsers();
}

function renderChatUsers() {
  const container = document.getElementById('chat-users');
  container.innerHTML = "<h4>Connected Partners</h4><br>";
  connectedPartners.forEach(p => {
    container.innerHTML += `<button class="chat-user-btn" onclick="openChat(${p.id})">${p.name}</button>`;
  });
}

function openChat(id) {
  activeChatId = id;
  const partner = connectedPartners.find(p => p.id === id);
  document.getElementById('chat-header').innerText = `Chatting with ${partner.name}`;
  document.getElementById('msg-input').disabled = false;
  document.getElementById('send-btn').disabled = false;
  renderMessages();
}

function renderMessages() {
  const partner = connectedPartners.find(p => p.id === activeChatId);
  const box = document.getElementById('chat-messages');
  box.innerHTML = "";
  partner.messages.forEach((m, i) => {
    const cls = i === 0 ? "them" : "me";
    box.innerHTML += `<div class="msg ${cls}">${m}</div>`;
  });
}

function sendMessage() {
  const input = document.getElementById('msg-input');
  if (!input.value.trim() || !activeChatId) return;
  const partner = connectedPartners.find(p => p.id === activeChatId);
  partner.messages.push(input.value);
  input.value = "";
  renderMessages();
}

function saveProfile(e) {
  e.preventDefault();
  const isPublic = document.getElementById('privacy-toggle').checked;
  document.getElementById('profile-status').innerText = `✅ Profile saved! Public visibility is currently: ${isPublic ? 'ON' : 'OFF'}.`;
}

renderPartners();
renderRequests();
renderChatUsers();

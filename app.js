const agentData = [
  ["🧭", "Orchestrator", "Breaks instructions into smaller tasks", "Coordinator"],
  ["🔎", "Research Agent", "Finds and compares information", "Planned"],
  ["🛡️", "Security & OSINT", "Organises lawful security research", "Planned"],
  ["📝", "Document Agent", "Drafts structured reports", "Planned"],
  ["📊", "Data Agent", "Cleans and analyses supplied data", "Planned"],
  ["💼", "Business Agent", "Maps business workflows", "Planned"],
  ["✉️", "Communication Agent", "Prepares messages for review", "Planned"]
];

const AGENTOS_API = "https://agentos-api.atuldubey0013.workers.dev";
const taskKey = "agentos_demo_tasks_v1";

const agentsEl = document.querySelector("#agents");
const tasksEl = document.querySelector("#tasks");
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const agentSelect = document.querySelector("#agentSelect");

agentData.slice(1).forEach(a => {
  const el = document.createElement("article");
  el.className = "agent";
  el.innerHTML = `
    <div class="emoji">${a[0]}</div>
    <strong>${a[1]}</strong>
    <small>${a[2]}</small>
    <div class="tag">${a[3]}</div>
  `;
  agentsEl.appendChild(el);
});

let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem(taskKey) || "[]");
  if (!Array.isArray(tasks)) tasks = [];
} catch {
  tasks = [];
}

function save() {
  localStorage.setItem(taskKey, JSON.stringify(tasks));
  render();
}

function render() {
  tasksEl.replaceChildren();

  if (!tasks.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No tasks yet. Add an instruction above.";
    tasksEl.appendChild(p);
    return;
  }

  tasks.slice().reverse().forEach(t => {
    const card = document.createElement("article");
    card.className = "task";

    const top = document.createElement("div");
    top.className = "task-top";

    const name = document.createElement("strong");
    name.textContent = t.agent;

    const state = document.createElement("span");
    state.className = "state";
    state.textContent = t.status || "Saved locally";

    top.append(name, state);

    const p = document.createElement("p");
    p.textContent = t.text;

    const result = document.createElement("p");
    result.textContent = t.result || "";

    const time = document.createElement("time");
    time.textContent = t.time;

    const runButton = document.createElement("button");
    runButton.type = "button";
    runButton.textContent = t.status === "Running..." ? "Running..." : "Run Agent";
    runButton.disabled = t.status === "Running...";
    runButton.addEventListener("click", () => runTask(t.id));

    card.append(top, p, result, time, runButton);
    tasksEl.appendChild(card);
  });
}

taskForm.addEventListener("submit", e => {
  e.preventDefault();

  const value = taskInput.value.trim();

  if (!value) {
    taskInput.focus();
    return;
  }

  const labels = {
    orchestrator: "Orchestrator",
    research: "Research Agent",
    security: "Security & OSINT Agent",
    documents: "Document Agent",
    data: "Data Agent",
    business: "Business Agent",
    communications: "Communication Agent"
  };

  tasks.push({
    id: Date.now().toString(),
    text: value,
    agent: labels[agentSelect.value],
    time: new Date().toLocaleString(),
    status: "Waiting to run",
    result: ""
  });

  taskInput.value = "";
  save();
});

async function runTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  task.status = "Running...";
  task.result = "";
  save();

  try {
    const response = await fetch(`${AGENTOS_API}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: task.text,
        agent: task.agent
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    task.status = "Backend received";
    task.result = data.response || data.message || "Request received by backend.";

  } catch (error) {
    task.status = "Connection failed";
    task.result = error.message;
  }

  save();
}

document.querySelector("#clearTasks").addEventListener("click", () => {
  tasks = [];
  save();
});

render();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

window.testAgentOSBackend = async function () {
  try {
    const response = await fetch(`${AGENTOS_API}/health`);
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

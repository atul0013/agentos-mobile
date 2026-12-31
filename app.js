const agentData = [
  ["🧭","Orchestrator","Breaks instructions into smaller tasks","Coordinator"],
  ["🔎","Research Agent","Finds and compares information","Planned"],
  ["🛡️","Security & OSINT","Organises lawful security research","Planned"],
  ["📝","Document Agent","Drafts structured reports","Planned"],
  ["📊","Data Agent","Cleans and analyses supplied data","Planned"],
  ["💼","Business Agent","Maps business workflows","Planned"],
  ["✉️","Communication Agent","Prepares messages for review","Planned"]
];
const agentsEl=document.querySelector("#agents");
agentData.slice(1).forEach(a=>{
  const el=document.createElement("article");el.className="agent";
  el.innerHTML=`<div class="emoji">${a[0]}</div><strong>${a[1]}</strong><small>${a[2]}</small><div class="tag">${a[3]}</div>`;
  agentsEl.appendChild(el);
});
const taskKey="agentos_demo_tasks_v1";
let tasks=[];
try{tasks=JSON.parse(localStorage.getItem(taskKey)||"[]")}catch{tasks=[]}
const tasksEl=document.querySelector("#tasks");
function save(){localStorage.setItem(taskKey,JSON.stringify(tasks));render()}
function render(){
  tasksEl.replaceChildren();
  if(!tasks.length){const p=document.createElement("p");p.className="empty";p.textContent="No tasks yet. Add an instruction above to test the dashboard.";tasksEl.appendChild(p);return}
  tasks.slice().reverse().forEach(t=>{
    const card=document.createElement("article");card.className="task";
    const top=document.createElement("div");top.className="task-top";
    const name=document.createElement("strong");name.textContent=t.agent;
    const state=document.createElement("span");state.className="state";state.textContent="Saved locally · not executed";
    top.append(name,state);
    const p=document.createElement("p");p.textContent=t.text;
    const time=document.createElement("time");time.textContent=t.time;
    card.append(top,p,time);tasksEl.appendChild(card);
  });
}
document.querySelector("#taskForm").addEventListener("submit",e=>{
  e.preventDefault();
  const input=document.querySelector("#taskInput"),select=document.querySelector("#agentSelect");
  const value=input.value.trim();if(!value){input.focus();return}
  const labels={orchestrator:"Orchestrator",research:"Research Agent",security:"Security & OSINT Agent",documents:"Document Agent",data:"Data Agent",business:"Business Agent",communications:"Communication Agent"};
  tasks.push({text:value,agent:labels[select.value],time:new Date().toLocaleString()});
  input.value="";save();
});
document.querySelector("#clearTasks").addEventListener("click",()=>{tasks=[];save()});
render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
// AgentOS Backend Connection
const AGENTOS_API = "https://agentos-api.atuldubey0013.workers.dev";

async function testAgentOSBackend() {
  try {
    const response = await fetch(`${AGENTOS_API}/health`);
    const data = await response.json();
    console.log("AgentOS Backend:", data);
    return data;
  } catch (error) {
    console.error("AgentOS Connection Error:", error);
    return null;
  }
}

window.testAgentOSBackend = testAgentOSBackend;

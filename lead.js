/* ===========================
   Demo Data
=========================== */
let teamMembers = [
    {id:101,name:"David Lee",role:"Employee",status:"active"},
    {id:102,name:"Chris Paul",role:"Employee",status:"active"},
    {id:103,name:"Emma Stone",role:"Employee",status:"leave"}
  ];
  
  let tasks = [
    {id:1,task:"Design Landing Page",assigned:"David Lee",status:"inprogress"},
    {id:2,task:"Write API Documentation",assigned:"Chris Paul",status:"pending"},
    {id:3,task:"Prepare Marketing Slides",assigned:"Emma Stone",status:"completed"}
  ];
  
  let leaves = [
    {id:1,employee:"David Lee",type:"Sick Leave",status:"pending"},
    {id:2,employee:"Chris Paul",type:"Casual Leave",status:"pending"},
    {id:3,employee:"Emma Stone",type:"Annual Leave",status:"approved"}
  ];
  
  let attendance = [
    {id:101,name:"David Lee",date:"2025-11-05",status:"present"},
    {id:102,name:"Chris Paul",date:"2025-11-05",status:"late"},
    {id:103,name:"Emma Stone",date:"2025-11-05",status:"absent"}
  ];
  
  let notifications = [
    {id:1,title:"Leave request from David",status:"unread"},
    {id:2,title:"Task updated by Emma",status:"read"},
    {id:3,title:"Meeting tomorrow",status:"unread"}
  ];
  
  /* ===========================
     Dashboard
  =========================== */
  function loadLeadDashboard(){
    const totalTeamMembers = document.getElementById("totalTeamMembers");
    const pendingLeaves = document.getElementById("pendingLeaves");
    const tasksAssigned = document.getElementById("tasksAssigned");
    const recentActivity = document.getElementById("recentActivity");
  
    if(totalTeamMembers) totalTeamMembers.textContent = teamMembers.length;
    if(pendingLeaves) pendingLeaves.textContent = leaves.filter(l=>l.status==="pending").length;
    if(tasksAssigned) tasksAssigned.textContent = tasks.length;
  
    if(recentActivity){
      recentActivity.innerHTML="";
      teamMembers.forEach(m=>{
        recentActivity.innerHTML += `<tr>
          <td>${m.id}</td>
          <td>${m.name}</td>
          <td>${m.role}</td>
          <td>${m.status}</td>
        </tr>`;
      });
    }
  }
  
  /* ===========================
     Tasks
  =========================== */
  function loadTasks(){
    const list = document.getElementById("taskList");
    if(!list) return;
    list.innerHTML="";
    tasks.forEach(t=>{
      list.innerHTML += `<tr>
        <td>${t.id}</td>
        <td>${t.task}</td>
        <td>${t.assigned}</td>
        <td><span class="status ${t.status}">${t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
      </tr>`;
    });
  }
  
  function openTaskModal(){ const m = document.getElementById("taskModal"); if(m) m.style.display="flex"; }
  function closeTaskModal(){ const m = document.getElementById("taskModal"); if(m) m.style.display="none"; }
  
  function addTask(){
    const taskName = document.getElementById("taskName")?.value;
    const assignedTo = document.getElementById("assignedTo")?.value;
    const status = document.getElementById("taskStatus")?.value;
    if(taskName && assignedTo){
      tasks.push({id:tasks.length+1,task:taskName,assigned:assignedTo,status});
      loadTasks();
      closeTaskModal();
    } else { alert("Please fill all fields"); }
  }
  
  /* ===========================
     Team
  =========================== */
  function loadTeam(){
    const list = document.getElementById("teamList");
    if(!list) return;
    list.innerHTML="";
    teamMembers.forEach(m=>{
      list.innerHTML += `<tr>
        <td>${m.id}</td>
        <td>${m.name}</td>
        <td>${m.role}</td>
        <td>${m.status}</td>
      </tr>`;
    });
  }
  
  function openTeamModal(){
    const sel = document.getElementById("assistantSelect");
    sel.innerHTML="";
    teamMembers.forEach(m=> sel.innerHTML += `<option value="${m.id}">${m.name}</option>`);
    document.getElementById("teamModal").style.display="flex";
  }
  function closeTeamModal(){ document.getElementById("teamModal").style.display="none"; }
  
  function assignAssistant(){
    const sel = document.getElementById("assistantSelect").value;
    teamMembers = teamMembers.map(m=> m.id==sel ? {...m,role:"Assistant Lead"} : m );
    loadTeam();
    closeTeamModal();
  }
  
  /* ===========================
     Leaves
  =========================== */
  let currentLeaveId = null;
  function loadLeaves(){
    const list = document.getElementById("leaveList");
    if(!list) return;
    list.innerHTML="";
    leaves.forEach(l=>{
      list.innerHTML += `<tr>
        <td>${l.id}</td>
        <td>${l.employee}</td>
        <td>${l.type}</td>
        <td><span class="status ${l.status}">${l.status.charAt(0).toUpperCase()+l.status.slice(1)}</span></td>
        <td><button class="btn-primary" onclick="openLeaveModal(${l.id})">Update</button></td>
      </tr>`;
    });
  }
  
  function openLeaveModal(id){ currentLeaveId=id; document.getElementById("leaveModal").style.display="flex"; }
  function closeLeaveModal(){ document.getElementById("leaveModal").style.display="none"; }
  
  function updateLeave(){
    const status = document.getElementById("leaveStatus")?.value;
    if(currentLeaveId && status){
      leaves = leaves.map(l=> l.id===currentLeaveId ? {...l,status} : l );
      loadLeaves();
      closeLeaveModal();
    }
  }
  
  /* ===========================
     Attendance
  =========================== */
  function loadAttendance(){
    const list = document.getElementById("attendanceList");
    if(!list) return;
    list.innerHTML="";
    attendance.forEach(a=>{
      list.innerHTML += `<tr>
        <td>${a.id}</td>
        <td>${a.name}</td>
        <td>${a.date}</td>
        <td><span class="status ${a.status}">${a.status.charAt(0).toUpperCase()+a.status.slice(1)}</span></td>
      </tr>`;
    });
  }
  
  /* ===========================
     Notifications
  =========================== */
  function loadNotifications(){
    const list = document.getElementById("notifList");
    if(!list) return;
    list.innerHTML="";
    notifications.forEach(n=>{
      list.innerHTML += `<tr>
        <td>${n.id}</td>
        <td>${n.title}</td>
        <td><span class="status ${n.status}">${n.status.charAt(0).toUpperCase()+n.status.slice(1)}</span></td>
        <td><button class="btn-primary" onclick="markRead(${n.id})">Mark Read</button></td>
      </tr>`;
    });
  }
  
  function markRead(id){
    notifications = notifications.map(n=> n.id===id ? {...n,status:"read"} : n );
    loadNotifications();
  }
  
  /* ===========================
     Settings
  =========================== */
  function setupSettingsForm(){
    const form = document.getElementById("settingsForm");
    if(form){
      form.addEventListener("submit", e=>{
        e.preventDefault();
        alert("Settings updated (demo).");
      });
    }
  }
  
  /* ===========================
     Initialize
  =========================== */
  document.addEventListener("DOMContentLoaded", ()=>{
    loadLeadDashboard();
    loadTasks();
    loadTeam();
    loadLeaves();
    loadAttendance();
    loadNotifications();
    setupSettingsForm();
  });
  
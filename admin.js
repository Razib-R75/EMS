/* ===========================
   Dashboard Data
=========================== */
const employees = [
    {id:101,name:"John Wick",role:"Team Lead",status:"Active"},
    {id:102,name:"Sarah Khan",role:"Employee",status:"Leave"},
    {id:103,name:"David Lee",role:"Employee",status:"Active"},
    {id:104,name:"Emma Stone",role:"Employee",status:"Active"},
    {id:105,name:"Chris Paul",role:"Employee",status:"Active"}
  ];
  
  const teams = [
    {id:1,name:"Development",lead:"John Wick",assistant:"Sarah Khan",members:3},
    {id:2,name:"Marketing",lead:"David Lee",assistant:"Chris Paul",members:2}
  ];
  
  const leaves = [
    {id:1,employee:"Sarah Khan",type:"Sick Leave",status:"pending"},
    {id:2,employee:"David Lee",type:"Casual Leave",status:"pending"},
    {id:3,employee:"Chris Paul",type:"Annual Leave",status:"approved"}
  ];
  
  const attendance = [
    {id:101,name:"John Wick",date:"2025-11-05",status:"present"},
    {id:102,name:"Sarah Khan",date:"2025-11-05",status:"absent"},
    {id:103,name:"David Lee",date:"2025-11-05",status:"late"},
    {id:104,name:"Emma Stone",date:"2025-11-05",status:"present"}
  ];
  
  let notifications = [
    {id:1,title:"Leave request from Sarah",status:"unread"},
    {id:2,title:"New task assigned to David",status:"read"},
    {id:3,title:"Team meeting tomorrow",status:"unread"}
  ];
  
  /* ===========================
     Dashboard Functions
  =========================== */
  function loadDashboard(){
    const totalEmp = document.getElementById("totalEmp");
    const pendingLeaves = document.getElementById("pendingLeaves");
    const recentEmp = document.getElementById("recentEmp");
  
    if(totalEmp) totalEmp.textContent = employees.length;
    if(pendingLeaves) pendingLeaves.textContent = employees.filter(e=>e.status==="Leave").length;
  
    if(recentEmp){
      recentEmp.innerHTML="";
      employees.slice(0,3).forEach(e=>{
        recentEmp.innerHTML += `<tr>
          <td>${e.id}</td>
          <td>${e.name}</td>
          <td>${e.role}</td>
          <td><span class="status ${e.status.toLowerCase()}">${e.status}</span></td>
        </tr>`;
      });
    }
  }
  
  /* ===========================
     Employees Page
  =========================== */
  function loadEmployees(){
    const list = document.getElementById("empList");
    if(!list) return;
    list.innerHTML="";
    employees.forEach(e=>{
      list.innerHTML += `<tr>
        <td>${e.id}</td>
        <td>${e.name}</td>
        <td>${e.role}</td>
        <td><span class="status ${e.status.toLowerCase()}">${e.status}</span></td>
      </tr>`;
    });
  }
  
  function setupEmployeeSearch(){
    const search = document.getElementById("searchEmp");
    if(!search) return;
    search.addEventListener("input", function(){
      const val = this.value.toLowerCase();
      const filtered = employees.filter(e=> e.name.toLowerCase().includes(val) || e.role.toLowerCase().includes(val));
      const list = document.getElementById("empList");
      list.innerHTML="";
      filtered.forEach(e=>{
        list.innerHTML += `<tr>
          <td>${e.id}</td>
          <td>${e.name}</td>
          <td>${e.role}</td>
          <td><span class="status ${e.status.toLowerCase()}">${e.status}</span></td>
        </tr>`;
      });
    });
  }
  
  /* ===========================
     Teams Page
  =========================== */
  function loadTeams(){
    const list = document.getElementById("teamList");
    if(!list) return;
    list.innerHTML="";
    teams.forEach(t=>{
      list.innerHTML += `<tr>
        <td>${t.id}</td>
        <td>${t.name}</td>
        <td>${t.lead}</td>
        <td>${t.assistant}</td>
        <td>${t.members}</td>
      </tr>`;
    });
  }
  
  function openTeamModal(){ const m = document.getElementById("teamModal"); if(m) m.style.display="flex"; }
  function closeTeamModal(){ const m = document.getElementById("teamModal"); if(m) m.style.display="none"; }
  
  function addTeam(){
    const name = document.getElementById("teamName")?.value;
    const lead = document.getElementById("teamLead")?.value;
    const assistant = document.getElementById("assistantLead")?.value;
    if(name && lead && assistant){
      teams.push({id:teams.length+1,name,lead,assistant,members:0});
      loadTeams();
      closeTeamModal();
    } else alert("Please fill all fields");
  }
  
  /* ===========================
     Leaves Page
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
  
  function openLeaveModal(id){
    currentLeaveId = id;
    const m = document.getElementById("leaveModal");
    if(m) m.style.display="flex";
  }
  
  function closeLeaveModal(){ const m = document.getElementById("leaveModal"); if(m) m.style.display="none"; }
  
  function updateLeave(){
    const status = document.getElementById("leaveStatus")?.value;
    if(currentLeaveId && status){
      for(let i=0;i<leaves.length;i++){
        if(leaves[i].id===currentLeaveId) leaves[i].status=status;
      }
      loadLeaves();
      closeLeaveModal();
    }
  }
  
  /* ===========================
     Attendance Page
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
     Notifications Page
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
    notifications = notifications.map(n=> n.id===id ? {...n,status:"read"} : n);
    loadNotifications();
  }
  
  /* ===========================
     Initialize All
  =========================== */
  document.addEventListener("DOMContentLoaded",()=>{
    loadDashboard();
    loadEmployees();
    setupEmployeeSearch();
    loadTeams();
    loadLeaves();
    loadAttendance();
    loadNotifications();
  });
  
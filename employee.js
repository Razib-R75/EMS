/* ===========================
   Demo Data
=========================== */

// Tasks assigned to employee
let tasks = [
    {id:1,task:"Design Landing Page",status:"inprogress"},
    {id:2,task:"Write API Documentation",status:"pending"},
    {id:3,task:"Prepare Marketing Slides",status:"completed"}
  ];
  
  // Employee leaves
  let leaves = [
    {id:1,type:"Sick Leave",status:"pending"},
    {id:2,type:"Casual Leave",status:"approved"}
  ];
  
  // Attendance records
  let attendance = [
    {date:"2025-11-01",status:"present"},
    {date:"2025-11-02",status:"late"},
    {date:"2025-11-03",status:"absent"},
    {date:"2025-11-04",status:"present"},
    {date:"2025-11-05",status:"present"}
  ];
  
  // Notifications
  let notifications = [
    {id:1,title:"Task updated by Lead",status:"unread"},
    {id:2,title:"Meeting scheduled",status:"read"},
    {id:3,title:"Leave approved",status:"unread"}
  ];
  
  /* ===========================
     Dashboard
  =========================== */
  function loadEmployeeDashboard(){
    const tasksCount = document.getElementById("tasksCount");
    const leavesCount = document.getElementById("leavesCount");
    const recentTasks = document.getElementById("recentTasks");
  
    if(tasksCount) tasksCount.textContent = tasks.length;
    if(leavesCount) leavesCount.textContent = leaves.filter(l=>l.status==="pending").length;
    if(recentTasks){
      recentTasks.innerHTML="";
      tasks.forEach(t=>{
        recentTasks.innerHTML += `<tr>
          <td>${t.id}</td>
          <td>${t.task}</td>
          <td><span class="status ${t.status}">${t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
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
        <td><span class="status ${t.status}">${t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
      </tr>`;
    });
  }
  
  /* ===========================
     Leaves
  =========================== */
  function loadLeaves(){
    const list = document.getElementById("leaveList");
    if(!list) return;
    list.innerHTML="";
    leaves.forEach(l=>{
      list.innerHTML += `<tr>
        <td>${l.id}</td>
        <td>${l.type}</td>
        <td><span class="status ${l.status}">${l.status.charAt(0).toUpperCase()+l.status.slice(1)}</span></td>
      </tr>`;
    });
  }
  
  function openLeaveModal(){ document.getElementById("leaveModal").style.display="flex"; }
  function closeLeaveModal(){ document.getElementById("leaveModal").style.display="none"; }
  
  function addLeave(){
    const type = document.getElementById("leaveType").value;
    leaves.push({id:leaves.length+1,type,status:"pending"});
    loadLeaves();
    closeLeaveModal();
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
    loadEmployeeDashboard();
    loadTasks();
    loadLeaves();
    loadAttendance();
    loadNotifications();
    setupSettingsForm();
  });
  
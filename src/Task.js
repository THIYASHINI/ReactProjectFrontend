import React, { useState } from 'react'
export const Task = () => {
    const[task,setTask]=useState("")
    const[name,setName]=useState("")
    const[date,setDate]=useState("")
    const[all,setAll]=useState([])
    function saveTask() {
    fetch("http://localhost:8080/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task:task,name:name,date:date }),
    })
      .then((res) => res.text())
      .then((data) => alert(data));
  }
      function showTask(){
       fetch("http://localhost:8080/login")
       .then((res)=>res.json())
       .then((data)=>setAll(data));
     }
  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>
        <h1>Task page</h1>
        <input type='text' placeholder='Enter task' value={task}
        onChange={(e)=>setTask(e.target.value)}></input>
        <br/><br/>
        <input type='text' placeholder='Enter name' value={name}
        onChange={(e)=>setName(e.target.value)}>
        </input>
        <br/><br/>
        <input type='date' placeholder='Enter due date' value={date}
        onChange={(e)=>setDate(e.target.value)}>
        </input>
        <br/><br/>
        <button onClick={saveTask}>Add Task</button>
        <br/><br/>
        <button onClick={showTask}>Show Task</button>
        {all.map((m)=>(
        <p>{m.id}:task:{m.task}-{m.name}-{m.date}</p>
        ))}
    </div>
  )
}

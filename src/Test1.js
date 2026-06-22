import React, { use, useState } from 'react'
import { Task } from './Task';
export const Test1 = () => {
    const[user,setUser]=useState("");
    const[pswd,setPswd]=useState("");
    const[log,setLog]=useState(false)
    const myuser="mybatch"
    const myps="happy@123"
    const handleClick=()=>{
        if(user===myuser&&pswd===myps){
          alert("Login successfull");
          setLog(true)
        }
        else{
            alert("Invalid login");
        }
    }
  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>
        <h1>Login Page!!</h1>
        <label>Enter username  </label>
        <input type='text' placeholder='Enter username' value={user}
        onChange={(e)=>setUser(e.target.value)}>
        </input>
        <br/><br/>
        <label>Enter password  </label>
        <input type='password' placeholder='Enter password' value={pswd}
        onChange={(e)=>setPswd(e.target.value)}></input>
        <br/><br/>
        <button onClick={handleClick}>Login</button>
        {log && (
      <nav>
        <a href="/task">Go To Task Page</a>
      </nav>
     )}
       </div>
  )
}
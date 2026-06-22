import React from 'react'
import { BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import { Test1 } from './Test1'
import { Task } from './Task'
export const TestRouter = () => {
  return (
    <BrowserRouter>
    <Routes>y
        <Route path="/" element={<Test1 />}>
        </Route>
        <Route path="/task" element={<Task />}/>
    </Routes>
    <div></div>
    </BrowserRouter>
  )
}
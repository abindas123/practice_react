import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {colors, Stack, Typography} from '@mui/material'
import {Button,TextField} from '@mui/material'

function App() {
  const [taskinput,settaskinput]=useState("");
  const [tasks,settasks]=useState([])

const AddTask=()=>{
  if(taskinput.trim()){
    settasks([...tasks,{id:Date.now(),title:taskinput}])
    settaskinput("");
  }
}
const DelTask=(id)=>{
settasks(tasks.filter(task=>task.id!=id))

}

  return (
    <>
    <Typography variant='h2' sx={{color:"yellowgreen",marginLeft:"180px",marginTop:"10px"}}>TODO APP</Typography>
    <br />
      <TextField variant='filled' InputProps={{
    sx: {
      height: 150,               // sets outer height
      alignItems: 'flex-start',  // align text at top
      padding: '10px',           // optional padding
    },
  }} type="text" placeholder='Add the task' value={taskinput} onChange={(e)=>settaskinput(e.target.value)} />
      
         
      <Button variant='contained' sx={{color:"black",background:"yellow",marginTop: '35px',
    marginLeft:'31px',  }} onClick={()=>{AddTask()}}>Add task</Button>
      
      
     
      {tasks.map((task,index)=>(
        <div key={task.id}>
          
        <Typography variant='h5'>{index+1}.  {task.title}</Typography>
         <Button color='error' type='Delete'variant='outlined' onClick={()=>{DelTask(task.id)}}>DELETE task</Button>
         
         </div>
      ))}
      
     

    </>
  )
}

export default App

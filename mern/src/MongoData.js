import Button from "@mui/material/Button"
import React from "react"
import { useState,useEffect } from "react"
import axios from "axios"
const MongoData =()=>{
   
    const[name,setName] = useState({stud_id:" ", name : '', email : '',pass : ''})
    // const[data,setData] = useState({height:'', weight : '',age : ''})
    const [names,setNames] = useState([])

   useEffect(()=>{
    axios.get('http://localhost:4000/add')
    .then(res=> setNames(res.name))
    .catch((err)=>{
        console.log(err.message)
    })
   },[])

   const checkLogin =()=>{
 if(setNames[0].pass == 1234){
    console.log("success")
 } else{ console.log("error pass")}
   }

    const handleChange =(e) =>{
setName({...name,[e.target.name] :e.target.value})
    }
//     const mute =(e)=>{
// setData({...data,[e.target.name] : e.target.value})
//     }
    

     const addItem = ()=>{
        // const combine =[name,data];
        // console.log("sending:", combine)
       const setNames=[name,names]
       axios.post('http://localhost:4000/add',setNames)
    //   console.log("saved:", res.data)
      
     }
    


    return (
        <>
    ID: <input type ="number"onChange={handleChange} name = "stud_id"/>
       Name <input onChange={handleChange} name = "name"/>
       Email  <input onChange={handleChange} name = "email"/>
        Password  <input onChange={handleChange} name = "pass"/>
        {/* Height <input onChange={mute} name="height"/>
        Weight <input onChange={mute} name="weight"/>
        Age <input onChange={mute} name = "age"/> */}
        {/* {name} */}
        <Button onClick={addItem}>POST</Button>
        </>
    )
}
export default MongoData
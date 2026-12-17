import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
const Share = () => {
    //  const[num,setNum] = useState(sessionStorage.getItem("name"|| ""))

const[store,setStore] = useState([
    sessionStorage.getItem("id" || " "),
     sessionStorage.getItem("name" || " "),
      sessionStorage.getItem("price" || " "),
       sessionStorage.getItem("description" || " "),
    
])


 const handle =(e)=>{
//    setNum(e.target.value)
//    sessionStorage.setItem('name',e.target.value)
setStore({...store,[e.target.value] :e.target.value})
sessionStorage.setItem(e.target.name,e.target.value)
 }

 const postData =() =>{
       axios.post('http://localhost:4000/addProduct',store) 
 }

  return (
    <div>
      <form onSubmit={postData}>
        <center>
        <input name='id' onChange={handle} value={store.id}></input> <br/>
        <input name='name' onChange={handle} value={store.name}></input> <br/>
        <input name='price' onChange={handle} value={store.price}></input> <br/>
        <input name='description' onChange={handle} value={store.description}></input> <br/>
        <button type='submit'>Click</button>
        </center>
      </form>
    </div>
  )
}

export default Share

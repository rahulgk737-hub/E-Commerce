import React, { useState } from 'react'

const Form = () => {
    const[name,setName] = useState(" ")
    const handlechange =(e)=>{
     localStorage.setItem("name", e.target.value)
     console.log(localStorage.getItem("name"))
    }
  return (
    <div>
    <form>
        <input name ="name"onChange={handlechange} value = {localStorage.getItem("name")}/>
    </form>
      
    </div>
  )
}

export default Form

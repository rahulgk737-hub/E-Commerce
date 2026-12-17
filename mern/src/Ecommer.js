import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Button } from '@mui/material'

const Ecommer = () => {
    const[name,setName]=useState({ProId : '',Proname:'',Proprice:'',Qty:""})

    

    
    const handle=(e)=>{
         setName({...name,[e.target.name]:e.target.value})
    }



    const addItems= ()=>{
         axios.post('http://localhost:4000/add',name)
        console.log(name)
        
    }
  return (
    <div>
      <center>
        <h1>E-Commerce </h1>
       ID   <input  onChange={handle} placeholder='Enter your ID' name='Proid'/> <br/>
     Product Name <input  onChange={handle} placeholder='Enter your Proname' name='Proname'/> <br/>
     Poduct Price <input onChange={handle} placeholder='Enter your Proprice' name='Proprice'/> <br/>
     Quantity <input onChange={handle} placeholder='Enter your Qty' name='Qty'/> <br/>
      <Button type='outlined' onClick={addItems}>POST</Button>
      </center>
    </div>
  )
}

export default Ecommer
import React, { useEffect,useState } from 'react'
import axios from 'axios'
import Paper from '@mui/material/Paper';
import { Box, Typography, TextField, Chip, Divider } from '@mui/material';

const Commerce=()=> {

    const[order,setOrder]=useState([])

    useEffect(()=>{
        axios.get("http://localhost:4000/add")
        .then((res)=>setOrder((res.data)))
    },[])

   


 return (

        <>
        {
          order.map((i)=>{
            return(
              <div>
                <p>{i.Proname}</p>
                <p>{i.Proprice}</p>
                <p>{i.Qty}</p>
              </div>
            )
          })
        }
        
        </>

 )
}

export default Commerce
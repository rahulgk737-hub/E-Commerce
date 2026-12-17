import React from 'react'
import Commerce from './Commerce'
import Ecommer from './Ecommer'
import Track from './Track'
// import Register from './Register'
// import Commerce from './Commerce'
// import Ecom from './Ecom'
// import File from'./File'
// import Share from './Share'
// import axios from 'axios'
// import { useEffect , useState } from 'react'
// import StudentList from './StudentList'
// import Paper from '@mui/material/Paper';
// import Button from '@mui/material/Button';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import OrderTracking from './OrderTracking';
//  import MongoData from './MongoData';
//  import Form from'./Form'
import {Route,Routes,Link,Router} from 'react-router-dom'

function App() {

  // const[data ,setData] = useState([])

  // useEffect(()=>{
  //   axios.get("https://jsonplaceholder.typicode.com/users ")
  //   .then((res)=>{setData(res.data)})
  // } ,[])


  return (
    <div>

     {/* <center> <h1>Student Details</h1> </center>

       <StudentList data ={data}/><br/>
       <div style={{widthleft : "50%"}}>
       <form>
        <div>
          <h1>Login Form</h1>
          <Paper variant="elevation">
        <TextField label = "Username"></TextField> <br/>
        <TextField label ="password"></TextField>  <br/>
        <Button variant="contained" >Submit</Button>

        </Paper> 
        </div>
       </form>
       </div> */}
       {/* <OrderTracking/> */}
         {/* <MongoData/>   */}
       {/* <Register/> */}
      {/* <Form/> */}
      {/* <Commerce/>
      <File/>
      <Ecom/> */}
    {/* <Share/> */}
    <Link to='/'>Ecommer</Link> <br/>
        <Link to='/order'>Order</Link> <br/>
        <Link to='/track'> Link</Link> <br/>
        
        <Routes>
          <Route path='/' element={<Ecommer/>}/>
          <Route path='/order' element={<Commerce/>}/>
          <Route path='/track' element={<Track/>}/>
        </Routes>

   {/* <Commerce/>
   <Ecommer/>
   <Track/> */}



    </div>
  )
}

export default App
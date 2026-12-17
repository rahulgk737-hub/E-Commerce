import React from 'react';
import { Button, Paper, Select } from '@mui/material';
 


const Register = () => {
  const inputStyle = {
    width: '85%',
    padding: '10px',
    margin: '8px 0',
    borderRadius: '5px',
    border: '1px solid white',
  };

  return (
    <div
       style={{
         display: 'flex',
         justifyContent: 'center',
         alignItems: 'center',
         minHeight: '100vh',
      //  backgroundImage: ("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXYCZkhqY-8vW6I0caAVPGs1mfUBOuXlXAhwVLZfImFQ&s=10")
         backgroundSize: 'cover',
         backgroundPosition: 'center',
       }}
    >
      <Paper elevation={7} style={{ width: '380px', borderRadius: '10px', overflow: 'hidden' }}>
        
        
        <div style={{ backgroundColor: 'skyblue', color: 'white', padding: '15px', textAlign: 'center' }}>
          <h2 style={{ margin: 0 }}>Login / Register</h2>
        </div>

      
        <form style={{ padding: '20px', textAlign: 'center' }}>
          <div>🪪<input type="text" placeholder="Enter Your Name" style={inputStyle} /></div>
          <div>📬 <input type="email" placeholder="Enter Your Email" style={inputStyle} /></div>
          <div>🏠 <input type="text" placeholder="Enter Your Native" style={inputStyle} /></div>
          <div>☎️ <input type="tel" placeholder="Enter Your Mobile Number" style={inputStyle} /></div>
          <div>📍<input type="text" placeholder="Enter Your Address" style={inputStyle} /></div>
          <div> 🏙️  <input type='label' placeholder='Choose Your District'style={inputStyle}
          /> 
          </div>
          
          <div>✅ <input type="number" placeholder="Enter Your Cutoff Mark" style={inputStyle} /></div>
          <div>✔️ <input type="number" placeholder="Enter Your Total Mark" style={inputStyle} /></div>
          <div>🎈 <input type="date" style={inputStyle} /></div>

          <Button variant="contained" style={{ marginTop: '15px', width: '90%' }}>
            Login
          </Button>
        </form>

      </Paper>
    </div>
  );
};

export default Register;

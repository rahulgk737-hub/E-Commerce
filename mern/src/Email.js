import React, { useState } from 'react'

const Email = (data) => {

    const[value,setValue] = useState(
        {
            email : " ",
            password : " "
        }
    )

    const[error,setError] = useState({
        emailError : "",
        passwordError : ""
    })

    function submit (event){
     //   if(data.email == "gmailTest" && data.password == "admin123")
     setValue({
        ...value,

        [event.target.value] : event.target.email,
        [event.target.value] : event.target.password

        
    })
    }

    function handle (event){
        event.preventDefault();
        if(data.email == "" && data.password == ""){
            setError({
                ...error,
                emailError : "Field is Required",
                passwordError : "Field is Required"
                
            });
        }
    
        
    }


  return (
    <div> 
  <form onSubmit={submit}>
      <h1>Verification</h1>
  <input type='text'placeholder='Enter Your Email' name='email' onChange={handle}></input>
  <span>{error.emailError}</span>
   <br/> <br/>
  <input type='text'placeholder='Enter Your Password' name='password'onChange={handle}></input>
  <span>{error.passwordError}</span> <br/> <br/>
  <button type='submit'>Submit</button>


  </form>
    

      
    </div>
  )
}

export default Email

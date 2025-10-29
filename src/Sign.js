import React from 'react'
import { Link } from 'react-router-dom'
import './Siign.css';


function Sign() {
  return (
     <div className='Siign-container'> 
    <div className='form-Siign-container'>
    <div className='form-Siign-toggle'></div>
    
     {
// Sign Up form
     } 

      <div className='forms'>
      <h2>Sign up</h2>
      <input type='names' placeholder='Name' />
      <input type='emails' placeholder='Email'/>
      <input type='passwords' placeholder='Password'/>

       <input type="checkbox" id="checkbox" />
  
      <a>Forgot Password?</a>
      <button>Sign</button>
      <s>are agree to tearm and policy ?</s>
      <button> <Link to="/Login" className=''>Login</Link> </button>
      </div>
      </div>
      </div>
  )
}

export default Sign
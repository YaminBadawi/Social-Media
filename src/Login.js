import React from "react"
import { Link } from "react-router-dom"
import './Logiin.css';

function Login() {
  return (

    <div className='Logiin-container'> 
    <div className='formm-Logiin-container'>
    <div className='formm-Logiin-toggle'>

    {
// if login form true, set login
    }
  
      </div>  
      <div className='formm'>
      <h2>Login</h2>
      <input type='email' placeholder='Email'/>
      <input type='password' placeholder='Password'/>
      <a>Forgot Password?</a>
      <button> <Link to="/Feed" className=''>Login</Link></button>
      <s>Don't have an account ?</s>
      <button> <Link to="/Sign" className=''>Create Account</Link> </button> 
 
      </div>
      </div>
      </div>

    
  )
}

export default Login

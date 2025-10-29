import React from 'react'
import './Profilee.css';
import { Link } from 'react-router-dom';

 function Profile() {
  return (

  <div className="twitter-layout">
    {/* Top Bar */}
    <div className="top-bar">Your Parofile </div>

    {/* Sidebar */}
    <div className="sidebar">


       <div>
            <Link to="/Feed" className="link-pbtnn">Profile</Link>
<Link
      to="#"
      className="link-btnn"
      onClick={() => {
        document.querySelector(".right-popup").classList.add("show");
      }}
    >
      Edit Your Name
    </Link>

    <div className="right-popup">
      <div className="popup-box">
        <label className="name-input" >Edit you name</label>
        <input type="text" placeholder="Enter New name" />
        <button>Submit</button>
        <span
          className="close-btn"
          onClick={() => {
            document.querySelector(".right-popup").classList.remove("show");
          }}
        >
          ×
        </span>
      </div>
    </div>            <Link to="" className="link-btnn">Security</Link>
          </div>
         </div>
      
    {/* Footer */}
    <div className="footer">By accessing or using this website, you agree to the Terms and Conditions and Privacy Policy. All Rights Reserved © 2025 Yamin Badawi. </div>
  </div>





  )
}

export default Profile

import React from 'react'
import './Feeds.css';
import { Link } from 'react-router-dom';
function Feed() {
   
  return (


   

   <div className='FeedP-container'> 
    <div className='form-FeedP-container'>
    <div className='form-FeedP-toggle'></div>







<div className="upload">
  <label htmlFor="imageInput" className="image-btn">
    <img src="/upload-icon.png" alt="" />
   Click to Add image
  </label>
  <input type="file" id="imageInput" accept="image/*" style={{ display: "none"}}/>
</div>

<div className='FeedB'> 
    <h2>@Yamin</h2>
</div>




<button className="post" >Post</button>

<button className="draft">Save as draft</button>



<select>
     <option value="">All Friend</option>
     <option value="sa">Close Friend</option>
</select>

<div className='avatar'> 

      
 

   <textarea
      className="tweet-box"
      placeholder="Write something.."
      onInput={function(e) {
        const value = e.target.value;
        if (value.length > 0 && /[\u0600-\u06FF]/.test(value[0])) {
          e.target.style.direction = "rtl";     //  الاتجاه عربي او انقلش
          e.target.style.textAlign = "right";  // تحويل الاتجاه
        } else {
          e.target.style.direction = "ltr";
          e.target.style.textAlign = "left";
        }
      }}
      rows={7} // حجم التيكست اريا

      
></textarea>

 
</div>

<div className="circle-dropdown">
    <div
      className="circle"
      onClick={() => {
        const box = document.getElementById("side-box");
        box.style.display = box.style.display === "block" ? "none" : "block";
      }}
    ></div>

    <div id="side-box" className="side-box">
      <Link to="/Feed" className="link-btnn">Profile</Link>
      <Link to="/profile" className="link-btn">Edit Profile</Link>
      <Link to="/Login" className="link-btn">Logout</Link>
    </div>
  </div>


</div>
</div>

  )
}

export default Feed
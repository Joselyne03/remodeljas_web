import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";
import { TfiEmail } from "react-icons/tfi";
import { LuPhone } from "react-icons/lu";

import './ContactUs.css'
import { useState } from 'react';
import PopUp from "./PopUp";

function ContactUs(){
    const [result, setResult] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [selectedService, setSelectedService] = useState("Select a service")

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "b66bd73d-6f24-43a7-b537-47a7e3857a7f");

        try{
        const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
        });

        const data = await response.json();
        if (data.success) {
            setResult(true);
            setIsVisible(true);
            event.target.reset();
          } else {
            setResult(false);
          }
      
        } catch (error) {
          console.error("Submission failed:", error);
          setResult(false);
        }
    };

    const handleService = (event) => {
        setSelectedService(event.target.value);
    };

    return(
        <section className="contact-us">
            <div className="left-side">
                <label className="title">Have a project in mind?</label>
                <p className="blur">
                    Lets transform your house into the home you love. Schedule your free consultation today.
                </p>
                <div className="mini-contact">
                    <label className='title' style={{fontSize:'30px'}}>Contact Us</label>
                    <div className="email">
                        <div className="icon-wrapper" style={{
                            backgroundColor: "lightblue",
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}>
                            <TfiEmail style={{width:'30px', height:'auto', color:'blue'}}/>
                        </div>
                        <div className="blur">
                            <label style={{fontWeight:'500', fontSize:'1.2rem'}}>Email</label>
                            <p style={{fontWeight:'200', fontSize:'1rem'}}>replaceEmail@gmail.com</p>
                        </div>
                    </div>
                    <div className="phone">
                    <div className="icon-wrapper" style={{
                            backgroundColor: "lightblue",
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}> 
                            <LuPhone style={{width:'30px', height:'auto', color:'blue'}}/>
                        </div>
                        <div className="blur">
                            <label style={{fontWeight:'500', fontSize:'1.2rem'}}>Phone</label>
                            <p style={{fontWeight:'200', fontSize:'1rem'}}>+1 347 664 0043</p>
                        </div>
                    </div>
                </div>
                <div className="socials">
                    <label className='title' style={{fontSize:'30px'}}>Follow Us</label>
                    <div className="icons">
                    <div className="icon-wrapper" style={{
                            backgroundColor: "lightblue",
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}>
                            <FaInstagram style={{width:'30px', height:'auto', color:'blue'}}/>
                    </div>
                    <div className="icon-wrapper" style={{
                            backgroundColor: "lightblue",
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                            
                        }}>
                            <FaFacebook style={{width:'30px', height:'auto', color:'blue'}}/>
                    </div>
                    </div>
                </div>
            </div>
            <form onSubmit={onSubmit} className="contact-form"> 
                <h2>Get In Touch</h2>
                <div className="input-box">
                    <label>Name</label>
                    <input type="text" className="field" placeholder="Enter your name" name="name" required />
                </div>
                <div className="input-box">
                    <label>Email Address</label>
                    <input type="email" className="field" placeholder="Enter your email address" name='email' required />
                </div>
                <div className="input-box">
                    <label>Service Type</label>
                    <div className="box" >
                        <select
                            className="dropdown"
                            value={selectedService} 
                            onChange={handleService} 
                        >
                            <option value={"Roofing"}> Roofing</option>
                            <option value={"Dry Wall"}> Dry Wall</option>
                            <option value={"Concrete"}> Concrete</option>
                        </select>
                        <RiArrowDropDownLine className="icon" />
                    </div>

                </div>
                <div className="input-box">
                    <label> Message </label>
                    <textarea name="message" id="" className="field message" placeholder="A breif message here" required />
                </div>
                <button type="submit"> Send Message </button>

                {/* Pop up confirmation appears once it is sent successfully */}
                {isVisible && result && (<PopUp onClose={() => setIsVisible(false)}/>)}
            </form>
        </section>
    )

}

export default ContactUs;
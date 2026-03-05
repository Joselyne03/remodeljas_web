import React from "react";
import { useState } from "react";
import './Popup.css'
import { BsFillSendCheckFill } from "react-icons/bs";

export default function PopUp({onClose}) {
    return(
        <div className="popup-container">
            <div className="popup-box">
                <BsFillSendCheckFill style={{width : '90px',  height:'auto', color : 'rgba(23, 24, 59)'}} />
                <header className="title">
                    Thank you for messaging us!
                </header>
                <section className="blur">
                    The email was sent sucessfully. We will get back to you within 1 to 2 buiness days.
                </section>
                <button className="confirmation-bttn" onClick={onClose}> Ok! </button>
            </div>

        </div>
    )
}
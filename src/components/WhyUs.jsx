import './WhyUs.css'
import { GoChecklist } from "react-icons/go";
import { Link } from 'react-scroll';


function WhyUs(){
    return(
        <div className='why-us'>
                    <div className='image-card'>
                        <img src='./Images/House Prop.png' />
                    </div>
                    <div className='info-card' >
                        
                        <div className='title'>
                            Why Us?
                        </div>
                        <div className='sub-title'>
                        Every project is always carried with
                        </div>
                        <div className='hook'> 
                            <ul>
                                <li> <GoChecklist style={{color:'orange'}}/> Dedicated Craftmanship </li>
                                <li> <GoChecklist style={{color:'orange'}}/> Cliental Trust </li>
                                <li> <GoChecklist style={{color:'orange'}}/> Conversation from start to finish </li>
                                <li> <GoChecklist style={{color:'orange'}}/> Excellent Restoration Services </li>
                            </ul>
                            <div className='conclusion-info'>
                                Allow Us to Make Your Home Feel like Home Again Today! From concept to completion, we bring your home back to life—stronger, safer, and beautifully rebuilt.
                            </div>
                            <button className='contact-us-bttn'>
                                <Link to='contact-us' smooth duration={700}>Contact Us</Link>
                            </button>
                        </div>

                    </div>

            </div>
    )
    
    // We are a dedicated team that vale customer satisfaction. 
    // With craftmanship experience we offer the excellent restoration services to make 
    // your home feel rejuvented and like a home again   
    // <li>
    //                         Dedicated Craftmanship
    //                     </li>
    //                     <li>
    //                         Cliental Trust 
    //                     </li>
    //                     <li>
    //                         Conversation from start to finish
    //                     </li>
}

export default WhyUs
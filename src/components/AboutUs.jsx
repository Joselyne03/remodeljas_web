import './AboutUs.css'
import { GoChecklist } from "react-icons/go";
import { Link } from 'react-scroll';

// style={{backgroundImage : "url('./Images/House Prop.png')"}
function AboutUs(){
    return(
        <div className='about-us'>
            {/* <div className='aboutUs-info' > */}
                <div className='info-card' >
                        <div className='title'>
                            About Us
                        </div>
                        <div className='sub-title'>
                            Your house is Our Prioirity
                        </div>
                        <div className='hook'> 
                            We are a dedicated team that vale customer satisfaction. 
                            With craftmanship experience we offer the excellent restoration services to make 
                            your home feel rejuvented and like a home again   
                            We are a dedicated team that vale customer satisfaction. 
                            With craftmanship experience we offer the excellent restoration services to make 
                            your home feel rejuvented and like a home again   
                            <div className='conclusion-info'>
                                Allow Us to Make Your Home Feel like Home Again Today!
                            </div>
                            <button className='contact-us-bttn'> 
                                <Link to='contact-us' smooth duration={700}>Contact Us</Link>
                            </button>
                        </div>

                    {/* </div> */}

                </div>
                <div className='image-card'>
                    <img src='./Images/House Prop.png' />
                </div>

            </div>
    )

}

export default AboutUs

/* 
We are a dedicated team that vale customer satisfaction. 
                    With craftmanship experience we offer the excellent restoration services to make 
                    your home feel rejuvented and like a home again   
*/
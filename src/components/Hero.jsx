import './Hero.css'
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from 'react-scroll';
function Hero(){
    return(
        <div className='hero'>
            <div className='info'>
                <p className='title'> Restore. Refine. Reimagine.</p>
                <p className='blur'> 
                    At LOGO, we transform your living space into a renewed version. 
                    With expert craftsmanship and design, we refine what’s yours into something exceptional.
                    Bringing your vision to life with precision and care.               
                </p>
                <div className="buttons-section">
                    <div className="bttn-wrapper">
                        <button className='contact-us-bttn'>
                        <Link to="Contact-Us" smooth duration={700}>
                            Get A Free Quote
                        </Link>
                            {/* <FiArrowUpRight style={{alignSelf:'top',marginLeft:'5px', width:'1rem', height:'auto'}}/>  */}
                        </button>
                    </div>
                    <div className="bttn-wrapper">
                        <button className='projects-bttn'> 
                        <Link to='Projects' smooth duration={700}>See Our Projects</Link>
                        </button>
                    </div>
                </div>
            </div>
        
        </div>
    )
}
export default Hero
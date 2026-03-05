import './Projects.css'
import { TfiLayoutSlider } from "react-icons/tfi";

function Projects(){
    return(
        <div className="main">
            <div className='container'>
                <div className='image-container'>
                    <img 
                        className='before-image slider-image'
                        src='./Images/House Prop.png'
                        alt='before image description'/>
                    <img 
                        className='after-image slider-image'
                        src='./Images/landing_image.jpg'
                        alt='after image description'/>
                </div>
                <input 
                    type='range'
                    className="slider"
                    min={0}
                    max={100}
                    defaultValue={50}>

                </input>
                <div className="slider-line"></div>
                
                <div className="slider-button">
                    <TfiLayoutSlider />
                </div>
            </div>
        </div>
    )
}
export default Projects
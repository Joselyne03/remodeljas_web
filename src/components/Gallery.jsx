import './Gallery.css'
import CardStack from './Cards/CardStack';
import { useState,useRef} from 'react';
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaRegArrowAltCircleRight } from "react-icons/fa";

const DEFAULT_PROJECTS= [
    [{
      title: 'Before',
      description: 'Location: New York',
        type: 'Concrete',
      id: 1,
    //   icon: <FiFileText className="carousel-icon" />,
      image: "./Images/project/before.jpg"
    },
    {
        title: 'Progress',
        description: 'Location: New York',
        type: 'Concrete',
        id: 2,
        // icon: <FiFileText className="carousel-icon" />,
        image: "./Images/project/inprogress.jpg"
    },
    {
        title: 'After',
        description: 'Location: New York',
        type: 'Concrete',
        id: 3,
    //    icon: <FiFileText className="carousel-icon" />,
        image: "./Images/project/after.jpg"
    }],[
        {
            title: 'Before',
            description: 'Location: New York',
            type: 'Concrete',
            id: 1,
          //   icon: <FiFileText className="carousel-icon" />,
            image: "./Images/House Prop.png"
          },
          {
              title: 'InProgress',
              description: 'Location: New York',
            type: 'Concrete',
              id: 2,
              // icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          },
          {
              title: 'After',
              description: 'Location: New York',
              type: 'Concrete',
              id: 3,
          //    icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          }

    ],[
        {
            title: 'Before',
            description: 'Location: New York',
            type: 'Concrete',
            id: 1,
          //   icon: <FiFileText className="carousel-icon" />,
            image: "./Images/House Prop.png"
          },
          {
              title: 'InProgress',
              description: 'Location: New York',
                type: 'Concrete',
              id: 2,
              // icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          },
          {
              title: 'After',
              description: 'Location: New York',
              type: 'Concrete',
              id: 3,
          //    icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          }
    ],[
        {
            title: 'Before',
            description: 'Location: New York',
            type: 'Concrete',
            id: 1,
          //   icon: <FiFileText className="carousel-icon" />,
            image: "./Images/House Prop.png"
          },
          {
              title: 'InProgress',
              description: 'Location: New York',
              type: 'Concrete',
              id: 2,
              // icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          },
          {
              title: 'After',
              description: 'Location: New York',
              type: 'Concrete',
              id: 3,
          //    icon: <FiFileText className="carousel-icon" />,
              image: "./Images/House Prop.png"
          }
    ], [{
        title: 'Before',
        description: 'Location: New York',
          type: 'Concrete',
        id: 1,
      //   icon: <FiFileText className="carousel-icon" />,
        image: "./Images/House Prop.png"
      },
      {
          title: 'InProgress',
          description: 'Location: New York',
          type: 'Concrete',
          id: 2,
          // icon: <FiFileText className="carousel-icon" />,
          image: "./Images/House Prop.png"
      },
      {
          title: 'After',
          description: 'Location: New York',
          type: 'Concrete',
          id: 3,
      //    icon: <FiFileText className="carousel-icon" />,
          image: "./Images/House Prop.png"
      }]
  ];

function Gallery({projects = DEFAULT_PROJECTS}){
      //track scroll width and cut out 
      const innerRef = useRef(null);

      const scrollLeft = () => {
        if (!innerRef.current) return;
        const card = innerRef.current.children[0];
        if (!card) return;
        const width = card.offsetWidth + 1; // include gap

        innerRef.current.scrollBy({
          left: -(width), // adjust scroll distance
          behavior: "smooth",
        });
      };
    
      const scrollRight = () => {
        if (!innerRef.current) return;
        const card = innerRef.current.children[0];
        if (!card) return;
        const width = card.offsetWidth + 1; // include gap
        
        innerRef.current.scrollBy({ 
            left: width, 
            behavior: "smooth",
        });
      };
    
    return(
        <div className='gallery-section'>
            <p className='title'> Projects We Have Completed</p>
            <p className='info'> Here we value highlighting our process of work. 
                We are commiented to provide transparency in our work.
                Showcasing our quality, attention to detail and excellent progress.
                Delivering beatiful, handcrafted work. 
            </p>
            <div className="gallery-wrapper">
                <button className='scroll-button left' onClick={scrollLeft}>
                    <FaRegArrowAltCircleLeft style={{color:'black'}}/>
                </button>
                <div className="gallery-grid" ref={innerRef}>
                    {projects.map((proj,index) => (
                        <CardStack
                        key={index}
                        items={proj}
                        baseWidth={250}
                        autoplay={false}
                        autoplayDelay={3000}
                        pauseOnHover={false}
                        loop={true}
                        round={false}
                        className='project'
                        />
                        
                    ))}
                </div>
                <button className='scroll-button right' onClick={scrollRight}>
                    <FaRegArrowAltCircleRight style={{color:'black'}} />
                </button>
            </div>

        </div>
    )

}

export default Gallery;
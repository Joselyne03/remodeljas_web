import { motion, useMotionValue, useTransform } from 'motion/react';

import './Card.css'

function Card({ item, index, itemWidth, round, trackItemOffset, x, transition }) {
    const range = [-(index + 1) * trackItemOffset, -index * trackItemOffset, -(index - 1) * trackItemOffset];
    const outputRange = [90, 0, -90];
    const rotateY = useTransform(x, range, outputRange, { clamp: false });


    return (
      <motion.div
        key={`${item?.id ?? index}-${index}`}
        className={`carousel-item ${round ? 'round' : ''}`}
        style={{
          width: itemWidth,
          height: round ? itemWidth : 'auto', // HERE
          backgroundImage: `url('${item.image}')`,
          backgroundSize:'cover',
          rotateY: rotateY,
          ...(round && { borderRadius: '50%' }),
        }} 
        transition={transition}
      >
        <div className={`carousel-item-header ${round ? 'round' : ''}`}>
          {/* <span className="carousel-icon-container">{item.icon}</span> */}
        </div>
        <div className="carousel-item-content">
          <div className="carousel-item-title">{item.title}</div>
          <p className="carousel-item-description">{item.description}</p>
          {/* <p className="carousel-item-type">Type: {item.type}</p> */}
        </div>
      </motion.div>
    );
  }

export default Card


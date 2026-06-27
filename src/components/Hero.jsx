import React, { useState } from "react";
import "./Hero.css";
import Navbar from "./Navbar";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const bikes = [
    {
      src: "/images/harley11.png",
      color: "#061534",
      title: "Harley Davidson R51",
      tagline: "Ride Bold",
      description: `A legendary ride that blends power and classic Harley style. 
                    With unmatched handling and a design that commands attention.`,
      style: { width: "1200px", top: "90px", left: "-380px" },
    },
    {
      src: "/images/harley222.png",
      color: "#272A28",
      title: "SPORTSTER S 2025",
      tagline: "Billiard Gray",
      description: `Custom factory touring bike with unmatched comfort and style. 
                    Built for long journeys, it’s luxury and performance combined.`,
      style: { width: "1200px", top: "80px", left: "-350px" },
    },
    {
      src: "/images/harley33333.png",
      color: "#440A0E",
      title: "NIGHTSTER",
      tagline: "Wiskey Fire",
      description: `A sport cruiser built for thrilling urban adventures. 
                    Its modern engineering delivers speed with precision.`,
      style: { width: "1000px", top: "40px", left: "-370px" },
    },
    {
      src: "/images/harley44.png",
      color: "#191A1A",
      title: "SPORTSTER S",
      tagline: "Mystic Shift",
      description: `A bold evolution of a classic, redefining performance. 
                    Aggressive styling meets advanced tech for the ultimate ride.`,
      style: { width: "1100px", top: "60px", left: "-370px" },
    },
  ];
  

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextBike = () => {
    setCurrent((prev) => (prev + 1) % bikes.length);
  };

  const prevBike = () => {
    setCurrent((prev) => (prev - 1 + bikes.length) % bikes.length);
  };

  return (
    <motion.div
      className="hero"
      animate={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%),
          linear-gradient(to right, ${bikes[current].color}, ${bikes[current].color})
        `,
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Navbar />
      <div className="hero-content">
        <div className="hero-text">
  <AnimatePresence mode="wait">
    <motion.div
      key={current}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <h1>{bikes[current].title}</h1>
      <p className="tagline">{bikes[current].tagline}</p>
      <p className="description">{bikes[current].description}</p>
    </motion.div>
  </AnimatePresence>
</div>


        <div className="hero-bike">
          <div className="arrow left" onClick={prevBike}>
            <FiChevronLeft size={24} />
          </div>

          <div className="bike-wrapper">
            <img src="/images/circle.png" alt="Circle" className="circle" />

            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={bikes[current].src}
                alt={`Harley ${current + 1}`}
                className="bike"
                style={bikes[current].style} 
                initial={{ opacity: 0, scale: 0.8 }}
                animate ={{opacity:1 , scale:1}}
                exit={{opacity:0, scale:0.8}}
                transition={{duration:0.6, ease:"easeInOut"}}
              />
            </AnimatePresence>
          </div>

          <div className="arrow right" onClick={nextBike}>
            <FiChevronRight size={24} />
          </div>
        </div>

        <div className="hero-cta">
          <button className="btn buy">Buy Now</button>
          <button className="btn details">View Details</button>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;

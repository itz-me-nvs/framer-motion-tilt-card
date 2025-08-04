import { motion } from "framer-motion";
import { useState } from "react";

export default function TiltCard() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
    translateX: 300,
    scale: 1.3,
  });
  const [rotation2, setRotation2] = useState({ x: 10, y: -30 });

  return (
    <div
      style={{
        perspective: "1000px", // stronger 3D effect
        display: "flex",
        gap: "100px",
        background: "#000",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
      }}
    >
      <div className="flex items-center gap-30">
       
        {/* Card Section */}
      {/* Right Card - Faces Left */}
      <motion.div
        initial={{
          rotateX: -5,
          rotateY: 25, // Facing left
          rotateZ: 0,
          translateX: 100, // slide from right
          translateY: 50,
          scale: 1.2,
          opacity: 0,
        }}
        animate={{
          rotateX: 0,
          rotateY: 20, // Slight facing left after animation
          rotateZ: 0,
          translateX: 0,
          translateY: 0,
          scale: 1,
          opacity: 1,
        }}
        transition={{ duration: 1.8, ease: [0.25, 0.8, 0.25, 1] }}
        style={{
          width: 300,
          height: 180,
          background: "linear-gradient(135deg, #0000ff, #00ffff)",
          borderRadius: "20px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
          transformStyle: "preserve-3d",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "white",
        }}
      >
        <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <img
                src="https://picsum.photos/200/300"
                alt=""
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <span className="font-bold tracking-widest text-xl">NOMMIA</span>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-lg">Trading</h3>
            <p className="text-sm">Lorem ipsum dolor sit amet</p>
          </div>
      </motion.div>

       {/* Text Section */}
        <motion.div
          initial={{
            translateX: -100, // slide from left
            translateY: 100,
            scale: 1.5,
            opacity: 0,
          }}
          animate={{
            translateX: 0,
            translateY: 0,
            scale: 1,
            opacity: 1,
          }}
          transition={{ duration: 1.8, ease: [0.25, 0.8, 0.25, 1] }}
          className="flex flex-col gap-3 items-start justify-start h-full"
        >
          <h4 className="text-sm">LEVEL 1 MEMBERSHIP</h4>
          <h3 className="text-2xl">Perfect for beginners</h3>
          <p className="text-base font-light m-0 p-0">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
          </p>
          <button className="mt-4">Start with trading</button>
        </motion.div>
      </div>
    </div>
  );
}

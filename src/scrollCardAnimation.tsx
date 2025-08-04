import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollCardAnimation() {
  return (
    <div className="flex flex-col min-h-screen">
      {Array.from({ length: 4 }).map((_, index) => (
        <TiltCardBase key={index} index={index} />
      ))}
    </div>
  );
}

const TiltCardBase = ({ index }: { index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => {
      if (elementRef.current) observer.unobserve(elementRef.current);
    };
  }, []);

  const isEven = index % 2 === 0;
  const smoothTransition = {
    duration: 2,
    ease: [0.25, 0.1, 0.25, 1], // smooth cubic ease-in-out
  } as const;

  return (
    <div
      ref={elementRef}
      style={{
        perspective: "1000px",
        display: "flex",
        background: "#000",
        gap: "50px",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        overflowX: "hidden",
      }}
    >
      {isEven ? (
        <>
          {/* Right Card - Faces Left */}
          <motion.div
            initial={{
              rotateX: -5,
              rotateY: -25,
              translateX: -200,
              translateY: 150,
              scale: 1.3,
              opacity: 0,
            }}
            animate={
              isVisible
                ? { rotateX: 0, rotateY: 25, translateX: 0, translateY: 0, scale: 1, opacity: 1 }
                : { rotateX: -5, rotateY: -25, translateX: -200, translateY: 150, scale: 1.3, opacity: 0 }
            }
            transition={smoothTransition}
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
                <img src="https://picsum.photos/200/300" alt="" className="h-full w-full rounded-full object-cover" />
              </div>
              <span className="font-bold tracking-widest text-xl">NOMMIA</span>
            </div>
            <div className="flex flex-col items-start">
              <h3 className="text-lg">Trading</h3>
              <p className="text-sm">Lorem ipsum dolor sit amet</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ translateX: 200, translateY: 150, scale: 1.3, opacity: 0 }}
            animate={
              isVisible
                ? { translateX: 0, translateY: 0, scale: 1, opacity: 1 }
                : { translateX: 200, translateY: 150, scale: 1.3, opacity: 0 }
            }
            transition={smoothTransition}
            className="flex flex-col gap-3 items-start justify-start text-white"
          >
            <h4 className="text-sm">LEVEL {index + 1} MEMBERSHIP</h4>
            <h3 className="text-2xl">Perfect for beginners</h3>
            <p className="text-base font-light">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded transition-colors">
              Start with trading
            </button>
          </motion.div>
        </>
      ) : (
        <>
          <motion.div
            initial={{ translateX: -200, translateY: 150, scale: 1.3, opacity: 0 }}
            animate={
              isVisible
                ? { translateX: 0, translateY: 0, scale: 1, opacity: 1 }
                : { translateX: -200, translateY: 150, scale: 1.3, opacity: 0 }
            }
            transition={smoothTransition}
            className="flex flex-col gap-3 items-start justify-start text-white"
          >
            <h4 className="text-sm">LEVEL {index + 1} MEMBERSHIP</h4>
            <h3 className="text-2xl">Perfect for advanced users</h3>
            <p className="text-base font-light">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            <button className="mt-4 bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition-colors">
              Start with trading
            </button>
          </motion.div>

          {/* Left Card - Faces Right */}
          <motion.div
            initial={{
              rotateX: -5,
              rotateY: 25,
              translateX: 100,
              translateY: 150,
              scale: 1.3,
              opacity: 0,
            }}
            animate={
              isVisible
                ? { rotateX: 0, rotateY: -25, translateX: 0, translateY: 0, scale: 1, opacity: 1 }
                : { rotateX: -5, rotateY: 25, translateX: 100, translateY: 150, scale: 1.3, opacity: 0 }
            }
            transition={smoothTransition}
            style={{
              width: 300,
              height: 180,
              background: "linear-gradient(135deg, #ff0000, #00ff00)",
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
                <img src="https://picsum.photos/200/300" alt="" className="h-full w-full rounded-full object-cover" />
              </div>
              <span className="font-bold tracking-widest text-xl">NOMMIA</span>
            </div>
            <div className="flex flex-col items-start">
              <h3 className="text-lg">Trading</h3>
              <p className="text-sm">Lorem ipsum dolor sit amet</p>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

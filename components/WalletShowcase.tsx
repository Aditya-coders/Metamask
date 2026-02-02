// "use client";
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";
// import { useRef } from "react";

// export default function WalletShowcase() {
//   const containerRef = useRef<HTMLDivElement>(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });

//   // Smooth movement for text transition
//   const smoothProgress = useSpring(scrollYProgress, {
//     stiffness: 100,
//     damping: 30,
//   });

//   // --- TEXT ANIMATION ---
//   // Text starts below the card and moves up across it
//   const textY = useTransform(smoothProgress, [0, 1], ["200px", "-250px"]);
//   const textOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
//   const textScale = useTransform(smoothProgress, [0, 0.5], [0.85, 1.1]);

//   return (
//     <section 
//       ref={containerRef} 
//       className="relative h-[180lvh] bg-[#FFF4EE] w-full"
//     >
//       <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
//         {/* 1. FIXED MEDIUM CARD (Ref: Screenshot 151145 style) */}
//         <motion.div
//   // aspect-[9/18.5] ko remove kar diya
//   // Ab w-[] badhane se sirf width badhegi
//   className="relative z-10 w-[2800px] md:w-[350px] h-[650px] md:h-[600px] ..." 
// >
//           <img
//             src="https://images.stockcake.com/public/4/7/7/477c896d-9c9e-4e97-90bd-e32ced531202_large/stock-market-app-stockcake.jpg" 
//             alt="Wallet UI"
//             className="w-full h-full object-cover"
//           />
          
//           {/* Dark overlay to make scrolling text more readable */}
//           <div className="absolute inset-0 bg-black/10 pointer-events-none" />
//         </motion.div>

//         {/* 2. SCROLLING TEXT (Overlay Layer) */}
//         <motion.div
//           style={{ 
//             y: textY,
//             opacity: textOpacity,
//             scale: textScale
//           }}
//           className="absolute z-20 pointer-events-none text-center px-4"
//         >
//           <h2 className="text-[#240750] text-[10vw] md:text-[140px] font-[900] leading-[0.8] tracking-[-0.06em] uppercase">
//             The <br />
//             <span className="text-[#D1B3FF] block drop-shadow-md">Everything</span>
//             Wallet
//           </h2>
//         </motion.div>

//         {/* 3. BACKGROUND MASK (As seen in original site's hero-home-mobile-mask) */}
//         <div 
//           className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAD9C1]/10 to-[#FFF4EE] pointer-events-none"
//           style={{ 
//             clipPath: "polygon(50% 10%, 90% 50%, 50% 90%, 10% 50%)",
//             opacity: 0.4 
//           }}
//         />

//       </div>
//     </section>
//   );
// }


"use client";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef } from "react";

export default function WalletShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // --- 1. PRO 3D MOUSE TRACKING ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs ko thoda "tight" rakha hai fast response ke liye
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Card Rotation (Asli 3D feel ke liye degrees increase kiye hain)
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], ["-20deg", "20deg"]);
  
  // Shine Effect: Card ke upar light move karegi
  const lightX = useTransform(smoothMouseX, [-0.5, 0.5], ["0%", "100%"]);
  const lightOpacity = useTransform(smoothMouseY, [-0.5, 0.5], [0.1, 0.4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    }
  };

  // --- 2. SCROLL LOGIC ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const textY = useTransform(smoothScroll, [0, 1], ["250px", "-300px"]);
  const textOpacity = useTransform(smoothScroll, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      className="relative h-[180lvh] bg-[#FFF4EE] w-full"
      style={{ perspective: "1500px" }} // Higher perspective = More 3D depth
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* THE 3D CARD BODY */}
        <motion.div
          style={{ 
            rotateX, 
            rotateY,
            transformStyle: "preserve-3d", // Child elements ke liye 3D space enable
          }}
          className="relative z-10 w-[280px] md:w-[350px] h-[550px] md:h-[600px] rounded-[48px] shadow-[0_50px_100px_-20px_rgba(36,7,80,0.4)] bg-black group"
        >
          {/* Main App Image */}
          <div className="absolute inset-0 rounded-[48px] overflow-hidden">
            <img
              src="https://images.stockcake.com/public/4/7/7/477c896d-9c9e-4e97-90bd-e32ced531202_large/stock-market-app-stockcake.jpg" 
              alt="Wallet UI"
              className="w-full h-full object-cover"
            />
          </div>

          {/* DYNAMIC SHINE LAYER (Asli 3D touch) */}
          <motion.div 
            style={{ 
              background: `radial-gradient(circle at ${lightX} 50%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
              opacity: lightOpacity 
            }}
            className="absolute inset-0 z-20 pointer-events-none"
          />

          {/* BORDER GLOW */}
          <div className="absolute inset-0 rounded-[48px] border border-white/10 z-30 pointer-events-none" />
        </motion.div>

        {/* 3D FLOATING TEXT (Card ke upar hawa mein) */}
        <motion.div
          style={{ 
            y: textY,
            opacity: textOpacity,
            // Inverse Parallax: Text card ke opposite move karega depth ke liye
            rotateX: useTransform(smoothMouseY, [-0.5, 0.5], ["-8deg", "8deg"]),
            rotateY: useTransform(smoothMouseX, [-0.5, 0.5], ["8deg", "-8deg"]),
            translateZ: "150px", // Card se 150px aage "Hawa mein"
          }}
          className="absolute z-40 pointer-events-none text-center px-4"
        >
          <h2 className="text-[#240750] text-[10vw] md:text-[140px] font-[900] leading-[0.8] tracking-[-0.06em] uppercase drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
            The <br />
            <span className="text-[#D1B3FF] block">Everything</span>
            Wallet
          </h2>
        </motion.div>

        {/* BACKGROUND MASK */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAD9C1]/20 to-[#FFF4EE] pointer-events-none opacity-40"
          style={{ 
            clipPath: "polygon(50% 10%, 90% 50%, 50% 90%, 10% 50%)",
            scale: useTransform(smoothScroll, [0, 1], [0.8, 1.4]),
            rotate: useTransform(smoothScroll, [0, 1], [0, 45])
          }}
        />

      </div>
    </section>
  );
}
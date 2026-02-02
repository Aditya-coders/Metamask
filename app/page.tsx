

// "use client";
// import { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";
// import FoxThree from "@/components/FoxThree"; 
// import WalletShowcase from "@/components/WalletShowcase";
// import FeatureGrid from "@/components/FeatureGrid";
// import SecurityGrid from "@/components/SecurityGrid";
// import JumpWeb3 from "@/components/JumpWeb3";
// import Footer from "@/components/Footer";
// import BentoGrid from "@/components/BentoGrid";

// export default function Home() {
//   const containerRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"]
//   });

//   // 1. POSITION LOGIC: 
//   // Start: 72vh (Button ke niche)
//   // Second Section (0.2 scroll): 50% (Screen Center)
//   // End (0.8 scroll): 120vh (Screen se bahar niche gir jaye)
// // Is range ko update karein apne page.tsx mein:

// // 1. POSITION: Start button ke niche (80vh), phir center (50vh)
// const foxY = useTransform(
//   scrollYProgress, 
//   [0, 0.2, 0.7, 0.9], 
//   ["80vh", "50vh", "50vh", "120vh"]
// );

// // 2. SIZE: Start (200px), Second section mein thoda focus (280px), phir end mein small (80px)
// const foxSize = useTransform(
//   scrollYProgress, 
//   [0, 0.2, 0.7, 0.9], 
//   [200, 280, 280, 80] 
// );

//   return (
//     <div ref={containerRef} className="relative bg-[#fff4ec]">
//       <Navbar />

//       {/* Persistent Animated Fox */}
//       <motion.div 
//         style={{ 
//           top: foxY,
//           width: foxSize,
//           height: foxSize,
//           position: 'fixed',
//           left: '50%',
//           x: '-50%',
//           y: '-50%', // Isse exact centering milti hai
//           zIndex: 100, 
//           pointerEvents: 'none'
//         }}
//         animate={{
//           rotate: [0, 5, -5, 0], // Halki si rotation automatic movement ke liye
//         }}
//         transition={{
//           rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
//         }}
//       >
//         <FoxThree size={foxSize} />
//       </motion.div>

//       <main className="max-w-[1400px] mx-auto px-6">
//         <Hero />
//         {/* Is section ke aate hi Fox center mein aa jayega */}
//         <div id="second-section">
//           <WalletShowcase />
//         </div>
//         <BentoGrid/>
//         <FeatureGrid />
//         <SecurityGrid />
//         <JumpWeb3 />
//       </main>
//       <Footer />
//     </div>
//   );
// }



"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FoxThree from "@/components/FoxThree"; 
import WalletShowcase from "@/components/WalletShowcase";
import FeatureGrid from "@/components/FeatureGrid";
import SecurityGrid from "@/components/SecurityGrid";
import JumpWeb3 from "@/components/JumpWeb3";
import Footer from "@/components/Footer";
import BentoGrid from "@/components/BentoGrid";

export default function Home() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- FOX ANIMATION LOGIC ---
  const foxY = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.7, 0.9], 
    ["80vh", "50vh", "50vh", "120vh"]
  );

  const foxSize = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.7, 0.9], 
    [200, 280, 280, 80] 
  );

  
  return (
    <div ref={containerRef} className="relative bg-[#fff4ec]">
      <Navbar />

      {/* Persistent Animated Fox */}
      <motion.div 
        style={{ 
          top: foxY,
          width: foxSize,
          height: foxSize,
          position: 'fixed',
          left: '50%',
          x: '-50%',
          y: '-50%',
          zIndex: 100, 
          pointerEvents: 'none'
        }}
        animate={{
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <FoxThree size={foxSize} />
      </motion.div>

      <main className="max-w-[1400px] mx-auto px-6">
        <Hero />
        
        {/* Pass scrollYProgress to synchronize the card "dive" */}
        <div id="second-section">
          <WalletShowcase progress={scrollYProgress} />
        </div>

        {/* BentoGrid will receive the card in Slot #2 */}
        <BentoGrid progress={scrollYProgress} />
        
        <FeatureGrid />
        <SecurityGrid />
        <JumpWeb3 />
      </main>
      
      <Footer />
    </div>
  );
}
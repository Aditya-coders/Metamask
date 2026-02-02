// "use client";
// import { motion } from "framer-motion";
// import Image from "next/image";

// const cards = [
//   {
//     id: 1,
//     title: "Buy & swap tokens \n Trade perps",
//     desc: "First time? We make it easy",
//     bg: "bg-[#240750]",
//     span: "md:col-span-1 md:row-span-2",
//     img: "/hero-bg.jpg", // Assets update karein
//     textColor: "text-white",
//   },
//   {
//     id: 2,
//     title: "THE \n EVERYTHING \n WALLET",
//     bg: "bg-[#FFF4EE]",
//     span: "md:col-span-1 md:row-span-3",
//     isCenter: true,
//     textColor: "text-[#240750]",
//   },
//   {
//     id: 3,
//     title: "Get MetaMask \n Rewards",
//     bg: "bg-[#002D24]",
//     span: "md:col-span-1 md:row-span-2",
//     img: "/phone.png",
//     textColor: "text-white",
//   },
//   {
//     id: 4,
//     title: "All your networks \n All your assets \n All in one place",
//     bg: "bg-[#100061]",
//     span: "md:col-span-1 md:row-span-2",
//     textColor: "text-white",
//     hasChart: true,
//   },
//   {
//     id: 5,
//     title: "Earn on your \n crypto",
//     desc: "Passive income in your wallet. Cha-ching!",
//     bg: "bg-[#FF8B5B]",
//     span: "md:col-span-1 md:row-span-2",
//     textColor: "text-white",
//     hasCharacter: true,
//   },
// ];

// export default function BentoGrid() {
//   return (
//     <section className="max-w-7xl mx-auto px-4 py-20 bg-white">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[160px]">
//         {cards.map((card) => (
//           <motion.div
//             key={card.id}
//             whileHover={{ scale: 0.98 }}
//             transition={{ duration: 0.3, ease: "easeOut" }}
//             className={`relative rounded-[32px] p-8 overflow-hidden cursor-pointer group flex flex-col justify-between ${card.bg} ${card.span}`}
//           >
//             {/* Text Content */}
//             <div className="relative z-10">
//               <h3 className={`text-2xl md:text-3xl font-[900] leading-tight whitespace-pre-line tracking-tight uppercase ${card.textColor}`}>
//                 {card.title}
//               </h3>
//               {card.desc && (
//                 <p className="mt-4 text-lg opacity-80 font-medium max-w-[200px] text-white">
//                   {card.desc}
//                 </p>
//               )}
//             </div>

//             {/* Visual Elements according to images */}
//             {card.id === 1 && (
//               <div className="absolute bottom-4 right-4 w-40 h-24 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 rotate-[-5deg]" />
//             )}

//             {card.hasChart && (
//               <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent flex items-end px-4 pb-4">
//                 <div className="w-full h-24 bg-white/10 rounded-lg animate-pulse" />
//               </div>
//             )}

//             {/* Hover Shine Effect */}
//             <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
//             {/* Center Card special styling */}
//             {card.isCenter && (
//               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                 <div className="text-[120px] font-black text-black opacity-[0.03] rotate-90 leading-none">
//                   METAMASK
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }


// "use client";
// import { motion, useTransform } from "framer-motion";
// import Image from "next/image";

// // Prop interface for scroll sync
// interface BentoGridProps {
//   progress: any; 
// }

// export default function BentoGrid({ progress }: BentoGridProps) {
//   // Pure grid ki entrance animation
//   // Jab scroll 50% cross karega tab grid fade-in aur upar slide hoga
//   const gridOpacity = useTransform(progress, [0.4, 0.6], [0, 1]);
//   const gridY = useTransform(progress, [0.4, 0.6], [100, 0]);

//   const cards = [
//     {
//       id: 1,
//       title: "Buy & swap tokens \n Trade perps",
//       desc: "First time? We make it easy",
//       bg: "bg-[#240750]",
//       span: "md:col-span-1 md:row-span-2",
//       textColor: "text-white",
//     },
//     {
//       id: 2,
//       title: "THE \n EVERYTHING \n WALLET",
//       bg: "bg-[#FFF4EE]", // Light peach background as per screenshot
//       span: "md:col-span-1 md:row-span-3",
//       isCenter: true,
//       textColor: "text-[#240750]",
//     },
//     {
//       id: 3,
//       title: "Get MetaMask \n Rewards",
//       bg: "bg-[#002D24]",
//       span: "md:col-span-1 md:row-span-2",
//       textColor: "text-white",
//     },
//     {
//       id: 4,
//       title: "All your networks \n All your assets \n All in one place",
//       bg: "bg-[#100061]",
//       span: "md:col-span-1 md:row-span-2",
//       textColor: "text-white",
//       hasChart: true,
//     },
//     {
//       id: 5,
//       title: "Earn on your \n crypto",
//       desc: "Passive income in your wallet. Cha-ching!",
//       bg: "bg-[#FF8B5B]",
//       span: "md:col-span-1 md:row-span-2",
//       textColor: "text-white",
//     },
//   ];

//   return (
//     <section className="max-w-7xl mx-auto px-4 py-20 min-h-screen flex items-center">
//       <motion.div 
//         style={{ opacity: gridOpacity, y: gridY }}
//         className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[160px] w-full"
//       >
//         {cards.map((card) => (
//           <motion.div
//             key={card.id}
//             whileHover={{ scale: 0.98 }}
//             className={`relative rounded-[32px] p-8 overflow-hidden cursor-pointer group flex flex-col justify-between ${card.bg} ${card.span}`}
//           >
//             {/* 1. TEXT CONTENT (Slot #2 ka text tabhi dikhega jab card settle ho jaye) */}
//             <motion.div 
//               className="relative z-10"
//               style={card.isCenter ? { opacity: useTransform(progress, [0.7, 0.9], [0, 1]) } : {}}
//             >
//               <h3 className={`text-2xl md:text-3xl font-[900] leading-tight whitespace-pre-line tracking-tight uppercase ${card.textColor}`}>
//                 {card.title}
//               </h3>
//               {card.desc && (
//                 <p className="mt-4 text-lg opacity-80 font-medium max-w-[200px]">
//                   {card.desc}
//                 </p>
//               )}
//             </motion.div>

//             {/* 2. TARGET SLOT LOGIC (Slot #2) */}
//             {card.isCenter && (
//               <div className="absolute inset-0 flex items-center justify-center">
//                 {/* Background "WALLET" Text (Watermark style) */}
//                 <div className="text-[120px] font-black text-black opacity-[0.03] rotate-90 leading-none pointer-events-none uppercase">
//                   METAMASK
//                 </div>
                
//                 {/* Image Placeholder: Ye tab dikhegi jab WalletShowcase ka card fade-out ho jayega */}
//                 <motion.div 
//                   className="absolute inset-0 z-0"
//                   style={{ opacity: useTransform(progress, [0.8, 0.95], [0, 1]) }}
//                 >
//                   <img 
//                     src="https://images.stockcake.com/public/4/7/7/477c896d-9c9e-4e97-90bd-e32ced531202_large/stock-market-app-stockcake.jpg" 
//                     alt="Bento Wallet"
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               </div>
//             )}

//             {/* 3. VISUAL DECORATIONS */}
//             {card.id === 1 && (
//               <div className="absolute bottom-4 right-4 w-40 h-24 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 rotate-[-5deg]" />
//             )}

//             {card.hasChart && (
//               <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent flex items-end px-4 pb-4">
//                 <div className="w-full h-16 bg-white/10 rounded-lg animate-pulse w-full" />
//               </div>
//             )}

//             {/* Hover Shine Effect */}
//             <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//           </motion.div>
//         ))}
//       </motion.div>
//     </section>
//   );
// }


"use client";
import { motion, useTransform } from "framer-motion";

interface BentoGridProps {
  progress: any; 
}

export default function BentoGrid({ progress }: BentoGridProps) {
  // Pure grid ki entrance: Jab Hero section khatam hoga tabhi ye reveal hoga
  const gridOpacity = useTransform(progress, [0.3, 0.5], [0, 1]);
  const gridY = useTransform(progress, [0.3, 0.5], [80, 0]);

  const cards = [
    {
      id: 1,
      title: "Buy & swap tokens \n Trade perps",
      desc: "First time? We make it easy",
      bg: "bg-[#240750]",
      span: "md:col-span-1 md:row-span-2",
      textColor: "text-white",
      hasWidgets: true,
    },
    {
      id: 2,
      title: "THE \n EVERYTHING \n WALLET",
      bg: "bg-[#FFF4EE]", 
      span: "md:col-span-1 md:row-span-3",
      isCenter: true,
      textColor: "text-[#240750]",
    },
    {
      id: 3,
      title: "Get MetaMask \n Rewards",
      desc: "Swap & trade to get points",
      bg: "bg-[#002D24]",
      span: "md:col-span-1 md:row-span-2",
      textColor: "text-white",
      hasRewards: true,
    },
    {
      id: 4,
      title: "All your networks \n All your assets \n All in one place",
      bg: "bg-[#100061]",
      span: "md:col-span-1 md:row-span-2",
      textColor: "text-white",
      hasAssets: true,
    },
    {
      id: 5,
      title: "Earn on your \n crypto",
      desc: "Passive income in your wallet.",
      bg: "bg-[#FF8B5B]",
      span: "md:col-span-1 md:row-span-2",
      textColor: "text-white",
      hasChart: true,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-24 min-h-screen flex items-center">
      <motion.div 
        style={{ opacity: gridOpacity, y: gridY }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[160px] w-full"
      >
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 0.98 }}
            className={`relative rounded-[32px] p-8 overflow-hidden cursor-pointer group flex flex-col justify-between ${card.bg} ${card.span} transition-shadow hover:shadow-2xl`}
          >
            {/* 1. TEXT CONTENT (Slot #2 logic included) */}
            <motion.div 
              className="relative z-10"
              style={card.isCenter ? { opacity: useTransform(progress, [0.75, 0.9], [0, 1]) } : {}}
            >
              <h3 className={`text-2xl md:text-3xl font-[900] leading-[1.1] whitespace-pre-line tracking-tight uppercase ${card.textColor}`}>
                {card.title}
              </h3>
              {card.desc && (
                <p className="mt-3 text-sm md:text-base opacity-80 font-medium max-w-[180px]">
                  {card.desc}
                </p>
              )}
            </motion.div>

            {/* 2. DYNAMIC WIDGETS (Matching Screenshots) */}
            
            {/* Slot 1: Buy/Swap UI */}
            {card.hasWidgets && (
              <div className="absolute bottom-6 right-6 flex flex-col gap-2 translate-x-2 group-hover:translate-x-0 transition-transform">
                <div className="bg-white p-3 rounded-xl shadow-lg flex items-center gap-3 w-32">
                   <div className="w-6 h-6 bg-orange-500 rounded-full flex-shrink-0" />
                   <span className="text-black font-bold text-xs">Pay USD</span>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-lg flex items-center gap-3 w-32 translate-x-4">
                   <div className="w-6 h-6 bg-blue-500 rounded-full flex-shrink-0" />
                   <span className="text-black font-bold text-xs">ETH</span>
                </div>
              </div>
            )}

            {/* Slot 3: Rewards Points UI */}
            {card.hasRewards && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4/5 bg-white rounded-2xl p-4 shadow-xl">
                 <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-orange-500" />
                 </div>
                 <div className="mt-2 text-black font-bold text-xs">22,578 points</div>
              </div>
            )}

            {/* Slot 4: Asset List UI */}
            {card.hasAssets && (
               <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
                    <div className="flex justify-between items-center text-[10px] text-white/60">
                       <span>Crypto</span>
                       <span>$7,246.90</span>
                    </div>
                  </div>
               </div>
            )}

            {/* Slot 5: Growth Chart */}
            {card.hasChart && (
              <div className="absolute bottom-0 left-0 right-0">
                 <svg viewBox="0 0 100 40" className="w-full h-24 stroke-white/30 fill-white/10">
                    <path d="M0 40 Q 25 30, 50 35 T 100 10 L 100 40 L 0 40 Z" />
                    <path d="M0 40 Q 25 30, 50 35 T 100 10" fill="none" strokeWidth="2" />
                 </svg>
              </div>
            )}

            {/* 3. CENTER SLOT #2 HANDOFF */}
            {card.isCenter && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-[100px] font-black text-black opacity-[0.02] rotate-90 leading-none select-none">
                  METAMASK
                </div>
                <motion.div 
                  className="absolute inset-0"
                  style={{ opacity: useTransform(progress, [0.85, 0.95], [0, 1]) }}
                >
                  <img 
                    src="https://images.stockcake.com/public/4/7/7/477c896d-9c9e-4e97-90bd-e32ced531202_large/stock-market-app-stockcake.jpg" 
                    alt="Wallet Slot"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            )}

            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
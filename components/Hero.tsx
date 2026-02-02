
// // "use client";
// // import { useEffect, useState } from "react";
// // import FoxThree from "./FoxThree";

// // export default function Hero() {
// //   const [float, setFloat] = useState(false);

// //   useEffect(() => {
// //     const id = setInterval(() => setFloat((f) => !f), 2000);
// //     return () => clearInterval(id);
// //   }, []);

// //   return (
// //     <section className="min-h-screen flex items-center justify-center bg-[#fff4ec] overflow-hidden">
// //       <div className="relative w-full max-w-[1600px] px-6 text-center">
// //         {/* Big stacked text */}
// //         <h1 className="hero-display text-[90px] sm:text-[130px] md:text-[180px] leading-[0.82] text-[#3a0d45]">
// //           YOUR <br /> HOME IN <br /> WEB3
// //         </h1>

// //         {/* Button */}
// //         <div className="mt-14 flex justify-center">
// //           <button
// //             className="bg-black text-white px-12 py-4 rounded-full font-bold tracking-wide
// //             transition-all duration-300 hover:scale-110 hover:shadow-xl"
// //           >
// //             GET STARTED
// //           </button>
// //         </div>

// //         {/* Animated bottom shapes + 3D fox */}
// //         <div
// //           className={`absolute left-1/2 -bottom-32 transform -translate-x-1/2 transition-transform duration-1000 ${
// //             float ? "translate-y-0" : "translate-y-8"
// //           } z-10`}
// //         >
// //           <div className="flex items-center gap-32 relative">
// //             {/* Left shape */}
// //             <div className="w-52 h-52 bg-orange-600 rotate-45 shadow-2xl"></div>

// //             {/* Fox 3D */}
// //             <div className="absolute left-1/2 -top-24 -translate-x-1/2 z-50">
// //               <FoxThree />
// //             </div>

// //             {/* Right shape */}
// //             <div className="w-52 h-52 bg-orange-500 rotate-45 shadow-2xl"></div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }







// "use client";
// import { useEffect, useState } from "react";
// // import FoxThree from "./FoxThree";

// export default function Hero() {
//   const [float, setFloat] = useState(false);

//   useEffect(() => {
//     const id = setInterval(() => setFloat((f) => !f), 2000);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section className="min-h-screen flex items-center justify-center bg-[#fff4ec] overflow-hidden">
//       <div className="relative w-full max-w-[1600px] px-6 text-center">
//         {/* Big stacked text */}
//         <h1 className="hero-display text-[90px] sm:text-[130px] md:text-[180px] leading-[0.82] text-[#3a0d45]">
//           YOUR <br /> HOME IN <br /> WEB3
//         </h1>
//         {/* Button */}
//         <div className="mt-14 flex justify-center">
//           <button
//             className="bg-black text-white px-12 py-4 rounded-full font-bold tracking-wide
//             transition-all duration-300 hover:scale-110 hover:shadow-xl"
//           >
//             GET STARTED
//           </button>
//         </div>
//         {/* Animated bottom shapes + 3D fox */}
//         <div
//           className={`absolute left-1/2 -bottom-32 -translate-x-1/2 transition-transform duration-1000 ${
//             float ? "translate-y-0" : "translate-y-8"
//           } z-10`}
//         >
//           <div className="relative flex items-center gap-32">
//             {/* Left diamond */}
//             {/* Fox (Three.js) */}            
//               {/* <FoxThree />            */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";
import { useEffect, useState, useRef } from "react";
import FoxThree from "./FoxThree"; // Isko uncomment karein

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#fff4ec] overflow-hidden">
      <div className="relative w-full max-w-[1600px] px-6 text-center">
        <h1 className="hero-display text-[90px] sm:text-[130px] md:text-[180px] leading-[0.82] text-[#3a0d45]">
          YOUR <br /> HOME IN <br /> WEB3
        </h1>

        <div className="mt-14 flex flex-col items-center">
          <button
            className="bg-black text-white px-12 py-4 rounded-full font-bold tracking-wide
            transition-all duration-300 hover:scale-110 hover:shadow-xl z-20"
          >
            GET STARTED
          </button>

          {/* Fox container exactly below button */}
          <div className="mt-4 relative h-40 w-full flex justify-center">
             {/* Note: Hum Fox ko page.tsx se control karenge for scroll effect, 
                 lekin yahan space chhod rahe hain ya placeholder rakh sakte hain */}
          </div>
        </div>
      </div>
    </section>
  );
}
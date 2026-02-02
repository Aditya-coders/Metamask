// // export default function FeatureGrid() {
// //   return (
// //     <section className="mt-20">
// //       <div className="grid md:grid-cols-3 gap-6">

// //         <div className="rounded-2xl bg-[#f3d6ff] p-8 min-h-[220px]">
// //           <h4 className="text-xl font-bold">
// //             All your networks <br /> All your assets
// //           </h4>
// //         </div>

// //         <div className="rounded-2xl bg-white p-10 min-h-[220px] flex items-center justify-center border">
// //           <h2 className="hero-display text-3xl text-[#3a0d45] text-center">
// //             GET MORE <br /> OUT OF CRYPTO
// //           </h2>
// //         </div>

// //         <div className="rounded-2xl bg-[#0a2f2b] text-white p-8 min-h-[220px]">
// //           <h4 className="text-xl font-bold">
// //             Collect & trade NFTs
// //           </h4>
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }

// import Image from "next/image";

// export default function FeatureGrid() {
//   return (
//     <section className="mt-32 px-10">
//       <div className="max-w-[1600px] mx-auto bg-[#e7ffbf] p-10 rounded-[40px]">

//         <div className="grid grid-cols-3 grid-rows-2 gap-10">

//           {/* 1 */}
//           <div className="rounded-[32px] bg-[#1b0066] text-white p-12 flex flex-col justify-between">
//             <h3 className="text-4xl font-semibold leading-tight">
//               Connect to <br /> crypto dapps
//             </h3>

//             <div className="bg-white text-black rounded-full px-8 py-4 w-fit flex items-center gap-3 shadow-lg">
//               <div className="w-6 h-6 rounded-full bg-purple-500"></div>
//               <span className="font-bold">CONNECT WALLET</span>
//             </div>
//           </div>

//           {/* CENTER */}
//           <div className="row-span-2 rounded-[32px] bg-white p-14 flex flex-col items-center justify-center text-center shadow-inner">
//             <h2 className="hero-display text-[64px] text-[#00352c] leading-[0.95]">
//               GET MORE <br /> OUT OF <br /> CRYPTO
//             </h2>

//             <Image
//               src="/fox.png"
//               alt="fox"
//               width={180}
//               height={180}
//               className="mt-10"
//             />
//           </div>

//           {/* 3 */}
//           <div className="rounded-[32px] bg-[#00352c] text-white p-12 relative overflow-hidden">
//             <h3 className="text-4xl font-semibold">
//               Collect & <br /> trade NFTs
//             </h3>

//             <Image
//               src="/phone.png"
//               alt="nft"
//               width={220}
//               height={220}
//               className="absolute bottom-6 right-6 transition-transform duration-300 hover:scale-[1.75]"
//             />
//           </div>

//           {/* 4 */}
//           <div className="rounded-[32px] bg-[#e9c7ff] p-12 relative overflow-hidden">
//             <h3 className="text-3xl font-semibold leading-snug">
//               The best rates <br /> available from our partners
//             </h3>

//             <div className="absolute bottom-8 right-8 flex gap-4">
//               <div className="w-20 h-20 rounded-full bg-purple-600"></div>
//               <div className="w-20 h-20 rounded-full bg-blue-400"></div>
//               <div className="w-20 h-20 rounded-full bg-white"></div>
//             </div>
//           </div>

//           {/* 6 */}
//           <div className="rounded-[32px] bg-[#ffb08a] p-12 relative overflow-hidden">
//             <h3 className="text-3xl font-semibold leading-snug text-[#4b1b00]">
//               Privacy-first: You <br /> set the terms for <br /> your data
//             </h3>

//             <div className="absolute bottom-8 right-8 bg-white rounded-xl px-6 py-3 shadow-lg">
//               🔒
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }


import Image from "next/image";

export default function FeatureGrid() {
  return (
    <section className="mt-32 w-full bg-[#e7ffbf] py-10">

      <div className="max-w-[1800px] mx-auto p-10 rounded-[40px]">


        <div className="grid grid-cols-3 grid-rows-2 gap-10">

          {/* LEFT TOP */}
          <div className="group rounded-[32px] bg-[#1b0066] text-white p-12 flex flex-col justify-between
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <h3 className="text-4xl font-semibold leading-tight">
              Connect to <br /> crypto dapps
            </h3>

            <div className="bg-white text-black rounded-full px-8 py-4 w-fit flex items-center gap-3 shadow-lg">
              <div className="w-6 h-6 rounded-full bg-purple-500"></div>
              <span className="font-bold">CONNECT WALLET</span>
            </div>
          </div>

          {/* CENTER */}
          <div className="row-span-2 group rounded-[32px] bg-white p-14 flex flex-col items-center justify-center text-center
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <h2 className="hero-display text-[64px] text-[#00352c] leading-[0.95]">
              GET MORE <br /> OUT OF <br /> CRYPTO
            </h2>

            <Image
              src="/fox.png"
              alt="fox"
              width={180}
              height={180}
              className="mt-10 transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          {/* RIGHT TOP */}
          <div className="group rounded-[32px] bg-[#00352c] text-white p-12 relative overflow-hidden
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <h3 className="text-4xl font-semibold">
              Collect & <br /> trade NFTs
            </h3>

            <Image
              src="/phone.png"
              alt="nft"
              width={240}
              height={240}
              className="absolute bottom-6 right-6 transition-transform duration-300 group-hover:scale-[1.75]"
            />
          </div>

          {/* LEFT BOTTOM */}
          <div className="group rounded-[32px] bg-[#e9c7ff] p-12 relative overflow-hidden
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <h3 className="text-3xl font-semibold leading-snug">
              The best rates <br /> available from our partners
            </h3>

            <div className="absolute bottom-8 right-8 flex gap-4">
              <div className="w-20 h-20 rounded-full bg-purple-600 transition-transform duration-300 group-hover:scale-[1.75]"></div>
              <div className="w-20 h-20 rounded-full bg-blue-400"></div>
              <div className="w-20 h-20 rounded-full bg-white"></div>
            </div>
          </div>

          {/* RIGHT BOTTOM */}
          <div className="group rounded-[32px] bg-[#ffb08a] p-12 relative overflow-hidden
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <h3 className="text-3xl font-semibold leading-snug text-[#4b1b00]">
              Privacy-first: You <br /> set the terms for <br /> your data
            </h3>

            <div className="absolute bottom-8 right-8 bg-white rounded-xl px-6 py-3 shadow-lg
              transition-transform duration-300 group-hover:scale-[1.75]">
              🔒
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

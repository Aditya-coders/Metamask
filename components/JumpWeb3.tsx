// export default function JumpWeb3() {
//   return (
//     <section className="mt-24 mb-12">
//       <div className="rounded-2xl bg-[#0b2540] text-white p-14 text-center">
//         <h2 className="hero-display text-4xl md:text-5xl">
//           JUMP INTO WEB3
//         </h2>

//         <p className="mt-4 opacity-80">
//           Start your crypto journey with MetaMask.
//         </p>

//         <div className="mt-8">
//           <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition">
//             GET METAMASK
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }




export default function JumpWeb3() {
  return (
    <section className="mt-32 mb-24 ">
      <div
        className="relative max-w-[1400px] mx-auto h-[520px] rounded-[28px] overflow-hidden flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage:
            "url(https://images.ctfassets.net/clixtyxoaeas/2gBK9gxzG1iFqdVODr9aja/a3dd297901a1f30ba5bd783966a7167d/hero-image-desktop.png)",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#06003a]/70" />

        {/* Text */}
        <div className="relative z-10 text-center">
          <h2 className="hero-display text-white text-[92px] leading-[0.85] tracking-tight">
            JUMP <br />
            INTO <br />
            WEB3
          </h2>

          <button className="mt-10 inline-flex items-center justify-center bg-white text-black px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-110 hover:shadow-[0_20px_50px_rgba(255,255,255,0.45)]">
            GET METAMASK
          </button>
        </div>
      </div>
    </section>
  );
}

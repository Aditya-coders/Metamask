// export default function SecurityGrid() {
//   return (
//     <section className="mt-20">
//       <div className="grid md:grid-cols-3 gap-6">

//         <div className="rounded-2xl bg-[#d6ecff] p-8 min-h-[200px]">
//           <h4 className="text-lg font-bold">
//             Security alerts & protection
//           </h4>
//         </div>

//         <div className="rounded-2xl bg-white border p-8 min-h-[200px] flex items-center justify-center">
//           <h2 className="hero-display text-2xl text-[#3a0d45]">
//             SECURITY FIRST
//           </h2>
//         </div>

//         <div className="rounded-2xl bg-[#ffd8c5] p-8 min-h-[200px]">
//           <h4 className="text-lg font-bold">
//             24/7 support & monitoring
//           </h4>
//         </div>

//       </div>
//     </section>
//   );
// }





export default function SecurityGrid() {
  return (
    <section className="mt-28 px-6">
      <div className="max-w-[1300px] mx-auto grid grid-cols-3 grid-rows-2 gap-6">

        {/* A */}
        <div className="rounded-2xl bg-[#e8ffcc] p-8">
          <h3 className="text-3xl font-bold text-[#063b36] leading-tight">
            Trusted by<br />millions of users
          </h3>

          <div className="mt-6 grid grid-cols-6 gap-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-yellow-400"
              />
            ))}
          </div>
        </div>

        {/* B (tall center) */}
        <div className="row-span-2 rounded-2xl bg-white flex items-center justify-center">
          <h2 className="hero-display text-4xl text-[#6b2d00]">
            MAXIMUM<br />SECURITY
          </h2>
        </div>

        {/* C */}
        <div className="rounded-2xl bg-[#eed1ff] p-8">
          <h3 className="text-2xl font-semibold">
            24/7 support and<br />real-time threat<br />monitoring
          </h3>

          <div className="mt-6 space-y-3">
            <div className="h-10 w-3/4 bg-purple-300 rounded-full" />
            <div className="h-10 w-2/3 bg-purple-900 rounded-full" />
          </div>
        </div>

        {/* D (hover grow) */}
        <div className="rounded-2xl bg-[#d6ecff] p-8 relative overflow-hidden group">
          <h3 className="text-xl font-semibold leading-snug">
            Security alerts,<br />frontrun protection,<br />Wallet Guard built-in
          </h3>

          <div className="absolute bottom-6 left-6 bg-white rounded-full px-6 py-3 shadow flex items-center gap-3 transform transition group-hover:scale-[1.75]">
            <div className="w-6 h-6 bg-gray-300 rounded-full" />
            <span className="text-sm">0x8dA6…6045</span>
          </div>
        </div>

        {/* E (hover grow) */}
        <div className="rounded-2xl bg-[#1a004d] text-white p-8 relative overflow-hidden group">
          <h3 className="text-2xl font-semibold leading-snug">
            Powering 5+<br />billion transactions<br />since 2021
          </h3>

          <div className="absolute bottom-6 right-6 w-24 h-24 border border-white/40 rounded-full transform transition group-hover:scale-[1.75]" />
        </div>

      </div>
    </section>
  );
}

// "use client";
// import { useState } from "react";

// export default function Newsletter() {
//   const [email, setEmail] = useState("");
//   const [done, setDone] = useState(false);

//   return (
//     <section className="mt-16 mb-20 grid md:grid-cols-2 gap-6">

//       {/* Subscribe */}
//       <div className="rounded-2xl bg-purple-200 p-10">
//         <h3 className="text-2xl font-bold mb-4">
//           SIGN UP TO RECEIVE UPDATES
//         </h3>

//         <input
//           type="email"
//           placeholder="Email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-4 rounded-full border outline-none"
//         />

//         <button
//           onClick={() => {
//             setDone(true);
//             setEmail("");
//           }}
//           className="mt-4 bg-black text-white px-8 py-3 rounded-full font-bold"
//         >
//           SUBSCRIBE
//         </button>

//         {done && (
//           <p className="mt-3 text-green-700 text-sm">
//             Subscribed! (demo)
//           </p>
//         )}
//       </div>

//       {/* Learn */}
//       <div className="rounded-2xl bg-blue-100 p-10 flex flex-col justify-center">
//         <h3 className="text-3xl font-bold mb-4">
//           NEW TO WEB3?
//         </h3>

//         <p className="text-gray-700">
//           Learn how to use MetaMask with interactive lessons.
//         </p>

//         <button className="mt-6 bg-black text-white px-8 py-3 rounded-full font-bold w-fit">
//           START LESSON
//         </button>
//       </div>

//     </section>
//   );
// }




"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <section className="mt-24 mb-24 grid md:grid-cols-2 gap-10">

      {/* LEFT : Subscribe */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#f0c9ff] to-[#c77dff] p-12">

        {/* diagonal shape */}
        <div className="absolute right-0 top-0 w-2/3 h-full bg-[#c77dff] clip-diagonal" />

        <h3 className="relative z-10 text-3xl font-black text-[#3a0d45] leading-tight">
          SIGN UP TO RECEIVE UPDATES AND ANNOUNCEMENTS
        </h3>

        <div className="relative z-10 mt-6 flex gap-6 text-sm">
          <label className="flex gap-2 items-center">
            <input type="checkbox" /> General updates
          </label>
          <label className="flex gap-2 items-center">
            <input type="checkbox" /> Developer updates
          </label>
        </div>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="relative z-10 mt-6 w-full py-5 px-6 rounded-full text-lg outline-none"
        />

        {/* Fake captcha */}
        <div className="relative z-10 mt-4 bg-white w-[260px] h-[60px] flex items-center gap-4 p-3 rounded-md shadow">
          <div className="w-8 h-8 border rounded-sm" />
          <span className="text-sm">protected by reCAPTCHA</span>
        </div>

        <button className="relative z-10 mt-6 bg-[#3a0d45] text-white px-10 py-4 rounded-full font-bold">
          SUBSCRIBE
        </button>

        <p className="relative z-10 mt-6 text-xs text-[#3a0d45]/80 leading-relaxed">
          MetaMask may use the contact information you provide to us to contact
          you about our products and services. By clicking “subscribe” you
          consent to receive such communications. You may unsubscribe at any
          time. For more information, review our Privacy Notice.
        </p>
      </div>

      {/* RIGHT : Learn */}
      <div className="relative rounded-3xl overflow-hidden bg-[#d9ecff] p-12 flex flex-col justify-center">

        <h2 className="hero-display text-[64px] leading-[0.9] text-[#1c0b5a]">
          NEW TO<br />WEB3?
        </h2>

        <p className="mt-6 max-w-md text-[#1c0b5a]/80">
          Through a series of interactive lessons, MetaMask Learn will show you
          what web3 is, why it’s important to you, and how to use MetaMask along
          the way.
        </p>

        <button className="mt-10 bg-[#1c0b5a] text-white px-10 py-4 rounded-full font-bold w-fit">
          START LESSON
        </button>

        {/* Decorative shape */}
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-200 rounded-3xl rotate-12" />
      </div>
    </section>
  );
}

// export default function Footer() {
//   return (
//     <footer className="bg-white border-t py-14">
//       <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-4 gap-10">

//         <div>
//           <h2 className="font-black text-3xl">MetaMask</h2>
//           <p className="text-sm text-gray-500 mt-3">
//             ©2026 MetaMask • A ConsenSys Formation
//           </p>
//         </div>

//         <div>
//           <h4 className="font-bold mb-3">MetaMask</h4>
//           <ul className="space-y-2 text-sm">
//             <li>Get MetaMask</li>
//             <li>Buy</li>
//             <li>Earn</li>
//             <li>Swaps</li>
//           </ul>
//         </div>

//         <div>
//           <h4 className="font-bold mb-3">Developer</h4>
//           <ul className="space-y-2 text-sm">
//             <li>View the Docs</li>
//             <li>Developer Home</li>
//             <li>Dashboard</li>
//           </ul>
//         </div>

//         <div>
//           <h4 className="font-bold mb-3">About</h4>
//           <ul className="space-y-2 text-sm">
//             <li>Security</li>
//             <li>Support</li>
//             <li>Blog</li>
//             <li>Careers</li>
//           </ul>
//         </div>

//       </div>
//     </footer>
//   );
// }




export default function Footer() {
  return (
    <footer className="bg-white border-t mt-24">
      <div className="max-w-[1400px] mx-auto px-10 py-20">

        <div className="grid grid-cols-2 md:grid-cols-5 gap-16">

          {/* Logo */}
          <div>
            <h2 className="font-black text-3xl leading-none">Meta<br/>Mask</h2>
          </div>

          {/* Column 1 */}
          <div>
            <h4 className="font-semibold mb-5">MetaMask</h4>
            <ul className="space-y-3 text-gray-800">
              <li>Get MetaMask</li>
              <li>Buy</li>
              <li>Earn</li>
              <li>Swaps</li>
              <li className="flex gap-2 items-center">
                Rewards <span className="bg-lime-300 text-xs px-2 rounded">NEW</span>
              </li>
              <li className="flex gap-2 items-center">
                Predict <span className="bg-lime-300 text-xs px-2 rounded">NEW</span>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <ul className="space-y-3 mt-10 text-gray-800">
              <li className="flex gap-2 items-center">
                Perps <span className="bg-lime-300 text-xs px-2 rounded">NEW</span>
              </li>
              <li>Transaction Shield</li>
              <li>Snaps</li>
              <li>MetaMask Card</li>
              <li>MetaMask USD</li>
              <li>Learn</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold mb-5">Developer</h4>
            <ul className="space-y-3 text-gray-800">
              <li>View the Docs</li>
              <li>Developer Home</li>
              <li>Dashboard</li>
              <li>Smart Accounts Kit</li>
              <li>Embedded Wallets</li>
              <li>MetaMask SDK</li>
              <li>Snaps</li>
              <li>Web3 Services</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-semibold mb-5">About</h4>
            <ul className="space-y-3 text-gray-800">
              <li>Security</li>
              <li>Support</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Language */}
          <div className="flex items-center gap-2 text-sm">
            🌐 English
          </div>

          {/* Social */}
          <div className="flex gap-3">
            {["X","GH","YT","IG","DC","RD","TT","RSS"].map((i)=>(
              <div key={i} className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-bold">
                {i}
              </div>
            ))}
          </div>

        </div>

        {/* Legal */}
        <div className="mt-10 text-xs text-gray-500 flex flex-wrap justify-between gap-4">
          <div className="flex gap-4 flex-wrap">
            <span>Consensys</span>
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Contributor License Agreement</span>
            <span>Sitemap</span>
            <span>Accessibility</span>
            <span>Manage Cookies</span>
          </div>
          <span>©2026 MetaMask • A Consensys Formation</span>
        </div>

      </div>
    </footer>
  );
}

// // "use client";
// // import { useEffect, useRef } from "react";
// // import ModelViewer from "@metamask/logo";

// // interface FoxProps {
// //   width?: number;
// //   height?: number;
// //   followMouse?: boolean;
// // }

// // export default function FoxThree({
// //   width = 220,
// //   height = 220,
// //   followMouse = true,
// // }: FoxProps) {
// //   const containerRef = useRef<HTMLDivElement>(null);
// //   const viewerRef = useRef<any>(null);

// //   useEffect(() => {
// //     if (!containerRef.current) return;

// //     const viewer = ModelViewer({
// //       pxNotRatio: true,
// //       width,
// //       height,
// //       followMouse,
// //       slowDrift: true,
// //     });

// //     containerRef.current.appendChild(viewer.container);
// //     viewerRef.current = viewer;

// //     return () => {
// //       if (viewerRef.current && containerRef.current) {
// //         containerRef.current.removeChild(viewerRef.current.container);
// //         viewerRef.current.stopAnimation();
// //       }
// //     };
// //   }, [width, height, followMouse]);

// //   return (
// //     <div
// //       ref={containerRef}
// //       className="relative z-50"
// //       style={{ width, height }}
// //     >
// //       <style>{`
// //         canvas {
// //           width: 100% !important;
// //           height: 100% !important;
// //           filter: drop-shadow(0 20px 40px rgba(246, 133, 27, 0.3));
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }








// "use client";
// import { useEffect, useRef } from "react";
// import ModelViewer from "@metamask/logo";

// interface FoxProps {
//   size: number; // Single size prop for scaling
//   followMouse?: boolean;
// }

// export default function FoxThree({
//   size = 220,
//   followMouse = true,
// }: FoxProps) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const viewerRef = useRef<any>(null);

//   // Initialize Viewer only once
//   useEffect(() => {
//     if (!containerRef.current) return;

//     const viewer = ModelViewer({
//       pxNotRatio: true,
//       width: 500, // Keep internal resolution high
//       height: 500,
//       followMouse,
//       slowDrift: true,
//     });

//     containerRef.current.appendChild(viewer.container);
//     viewerRef.current = viewer;

//     return () => {
//       if (viewerRef.current && containerRef.current) {
//         containerRef.current.removeChild(viewerRef.current.container);
//         viewerRef.current.stopAnimation();
//       }
//     };
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-75"
//       style={{ 
//         width: size, 
//         height: size,
//         zIndex: 100 
//       }}
//     >
//       <style>{`
//         canvas {
//           width: 100% !important;
//           height: 100% !important;
//           filter: drop-shadow(0 20px 40px rgba(246, 133, 27, 0.3));
//         }
//       `}</style>
//     </div>
//   );
// }


"use client";
import { useEffect, useRef } from "react";
import ModelViewer from "@metamask/logo";

interface FoxProps {
  size: any; // Hum framer motion ki dynamic value pass karenge
}

export default function FoxThree({ size }: FoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Initializing with a fixed large resolution so it doesn't look blurry when scaled
    const viewer = ModelViewer({
      pxNotRatio: true,
      width: 400,
      height: 400,
      followMouse: true,
      slowDrift: true, // Automatic movement starts here
    });

    containerRef.current.appendChild(viewer.container);
    viewerRef.current = viewer;

    return () => {
      if (viewerRef.current && containerRef.current) {
        containerRef.current.removeChild(viewerRef.current.container);
        viewerRef.current.stopAnimation();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-75"
      style={{ 
        width: size, 
        height: size,
        zIndex: 100,
        top: '20%' // Initial vertical position
      }}
    >
      <style>{`
        canvas {
          width: 100% !important;
          height: 100% !important;
          filter: drop-shadow(0 20px 40px rgba(246, 133, 27, 0.2));
        }
      `}</style>
    </div>
  );
}

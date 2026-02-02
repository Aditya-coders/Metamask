import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "MetaMask Clone",
  description: "MetaMask style home page (frontend only)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

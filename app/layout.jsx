import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeContext";
import Theme from "./components/Theme";
import ColorChange from "./components/colorchange";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CampusConnect",
  description: "A university student platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F9FC]">
   <ThemeProvider>
     {/* Header */}
        <header className="sticky top-0 z-50 bg-[#102A43] shadow-md">
          <div className="flex items-center justify-between lg:mx-[50px] mx-[10px] my-[20px]">

            <h1 className="text-[#FFFFFF] italic font-bold lg:text-[30px]">
              CAMPUSCONNECT
            </h1>

            <nav className="flex items-center lg:gap-[40px]">

              <a
                className="mx-[5px] text-white hover:text-[#60A5FA] hover:underline transition-all duration-300"
                href="/"
              >
                Home
              </a>

              <a
                className="mx-[5px] text-white hover:text-[#60A5FA] hover:underline transition-all duration-300"
                href="/components/event"
              >
                Events
              </a>

              <a
                className="mx-[5px] text-white hover:text-[#60A5FA] hover:underline transition-all duration-300"
                href="/components/resource"
              >
                Resources
              </a>

              <a
                className="mx-[5px] text-white hover:text-[#60A5FA] hover:underline transition-all duration-300"
                href="/components/contact"
              >
                Feedback
              </a>

            <ColorChange></ColorChange>

            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center mt-[60px] py-[30px] border-t border-[#D9E2EC] bg-white">

          <h1 className="text-[#102A43] font-semibold text-[20px]">
            CampusConnect © 2026
          </h1>

          <div className="flex justify-center items-center gap-[30px] mt-[15px]">

            <a
              className="hover:underline hover:text-blue-600 transition-all duration-300"
              href="/"
            >
              Home
            </a>

            <a
              className="hover:underline hover:text-blue-600 transition-all duration-300"
              href="/components/event"
            >
              Events
            </a>

            <a
              className="hover:underline hover:text-blue-600 transition-all duration-300"
              href="/components/resource"
            >
              Resources
            </a>

            <a
              className="hover:underline hover:text-blue-600 transition-all duration-300"
              href="/components/contact"
            >
              Feedback
            </a>

          </div>

        </footer>

   </ThemeProvider>
       
      </body>
    </html>
  );
}
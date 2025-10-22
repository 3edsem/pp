import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { AnimatedBackground } from "@/components/animated-background";
import { ScrollProgress } from "@/components/scroll-progress";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["700"],
  variable: "--font-poppins" 
});
const openSans = Open_Sans({ 
  subsets: ["latin"], 
  weight: ["500"],
  variable: "--font-open-sans" 
});

export const metadata: Metadata = {
  title: "Shashank's Portfolio",
  description: "Python Backend Developer Portfolio for Shashank GOWDA L R",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${openSans.variable} font-body antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AnimatedBackground />
          <ScrollProgress />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import { SessionProvider } from "@/components/SessionProvider";
import Spotlight from "@/components/ui/Spotlight";

export const metadata = {
  title: "WorkSense",
  description: "AI Workplace Intelligence Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#020617] text-white antialiased spotlight">
        <SessionProvider>
          <Spotlight />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
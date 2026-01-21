import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata = {
  title: "Smart Price - Track Prices, Save Money",
  description:
    "Smart Price helps you track product prices across e-commerce sites and get instant alerts on price drops",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}

        <Toaster richColors />
      </body>
    </html>
  );
}

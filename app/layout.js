import { Jost } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import Providers from "./providers";

const jost = Jost({
  subsets: ["latin"],        // required
  weight: ["400", "500", "700"], // choose weights you need
  display: "swap",           // optional: better loading
});

export const metadata = {
  title: "Rivon | Fashion Shop",
  description: "Rivon is a fashion shopping store in which you get all e-commerence products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning className={jost.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

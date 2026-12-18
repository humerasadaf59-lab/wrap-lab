import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Spicy Bites Food Point | Fresh, Hot & Delicious",
 description: "Discover burgers, pizza, shawarma and more at Spicy Bites Food Point. Message us to order.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}

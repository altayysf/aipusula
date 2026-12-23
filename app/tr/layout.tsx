import {Usage} from "@/components/Usage";
import {Analytics} from "@vercel/analytics/react";
import Footer from "@/components/Footer";
import {siteMetadata} from "@/lib/site-seo";
import "../globals.css";
export const metadata=siteMetadata("tr");
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="tr"><body>{children}<Footer lang="tr"/>{process.env.NEXT_PUBLIC_ENABLE_ANALYTICS==="true"&&<><Analytics/><Usage lang="tr"/></>}</body></html>;
}

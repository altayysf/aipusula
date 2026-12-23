import {Usage} from "@/components/Usage";
import {Analytics} from "@vercel/analytics/react";
import Footer from "@/components/Footer";
import {siteMetadata} from "@/lib/site-seo";
import "../globals.css";
export const metadata=siteMetadata("en");
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}<Footer lang="en"/>{process.env.NEXT_PUBLIC_ENABLE_ANALYTICS==="true"&&<><Analytics/><Usage lang="en"/></>}</body></html>;
}

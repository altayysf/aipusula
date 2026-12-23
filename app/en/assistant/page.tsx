import {pageMetadata} from "@/lib/site-seo";
import Assistant from "@/components/Assistant";
import Navbar from "@/components/Navbar";
export const metadata=pageMetadata("en","Pusula Assistant — find tools for your task","Describe your task and find relevant tools from the directory.","/tr/asistan","/en/assistant");
export default function Page(){return <><Navbar lang="en"/><Assistant lang="en"/></>}

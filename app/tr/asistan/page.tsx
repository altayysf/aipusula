import {pageMetadata} from "@/lib/site-seo";
import Assistant from "@/components/Assistant";
import Navbar from "@/components/Navbar";
export const metadata=pageMetadata("tr","Pusula Asistanı — İhtiyacına uygun araçları bul","İhtiyacını yaz ve katalogdan çalışma alanına uygun yapay zekâ araçlarını bul.","/tr/asistan","/en/assistant");
export default function Page(){return <><Navbar lang="tr"/><Assistant lang="tr"/></>}

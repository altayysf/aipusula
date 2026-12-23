import {pageMetadata} from "@/lib/site-seo";
import Contact from "@/components/Contact";
export const metadata=pageMetadata("tr","İletişim ve araç önerisi","Araç öner, bilgi düzeltmesi bildir veya iş birliği için bize ulaş.","/tr/iletisim","/en/contact");
export default function Page(){return <Contact lang="tr"/>}

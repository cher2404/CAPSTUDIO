import Link from "next/link";
import {cn} from "@/lib/utils";
export function Logo({className,compact=false,href="/"}:{className?:string;compact?:boolean;href?:string}){
 return <Link href={href} className={cn("cap-brand",className)} aria-label="CAP Media Studio, home"><span className="cap-brand-mark" aria-hidden="true">CAP<span>.</span></span>{!compact&&<span className="cap-brand-name">MEDIA<br/>STUDIO</span>}</Link>
}

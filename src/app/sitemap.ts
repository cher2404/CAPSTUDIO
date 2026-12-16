import {articles} from "@/lib/journal";
import type {MetadataRoute} from "next";
import {absoluteUrl} from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/products","/products/software","/products/intelligence","/products/games","/studio","/lab","/contact","/journal","/journal/updates",...articles.map(a=>`/journal/${a.slug}`),"/privacy","/voorwaarden"].map(path=>({url:absoluteUrl(path),changeFrequency:"monthly",priority:path==="/"?1:0.7}));}

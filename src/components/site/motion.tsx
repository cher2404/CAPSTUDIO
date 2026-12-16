"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
export function SiteMotion(){
 const path=usePathname();const bar=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const main=document.getElementById("main");if(!main)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(reduced.matches)return;
  const animation=main.animate([{opacity:.25,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:480,easing:"cubic-bezier(.22,1,.36,1)"});
  const nodes=Array.from(main.querySelectorAll<HTMLElement>("section:not(:first-child) > h2, section:not(:first-child) > p, section:not(:first-child) > article, section:not(:first-child) > div > a, section:not(:first-child) > div > div, section:not(:first-child) > div > h2"));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){const el=entry.target as HTMLElement;el.dataset.capReveal="visible";observer.unobserve(el)}}},{threshold:.08,rootMargin:"0px 0px -24px 0px"});
  for(const el of nodes){if(el.getBoundingClientRect().top>window.innerHeight+30){el.dataset.capReveal="pending";observer.observe(el)}}
  const revealAll=()=>{for(const el of nodes)delete el.dataset.capReveal;observer.disconnect()};
  const onPreference=()=>{if(reduced.matches){animation.cancel();revealAll()}};
  reduced.addEventListener("change",onPreference);
  const onFocus=(event:FocusEvent)=>{if(event.target instanceof HTMLElement){const el=event.target.closest<HTMLElement>("[data-cap-reveal]");if(el)el.dataset.capReveal="visible"}};
  main.addEventListener("focusin",onFocus);
  return()=>{animation.cancel();revealAll();reduced.removeEventListener("change",onPreference);main.removeEventListener("focusin",onFocus)};
 },[path]);
 useEffect(()=>{let frame=0;const update=()=>{frame=0;const max=document.documentElement.scrollHeight-window.innerHeight;const progress=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;if(bar.current)bar.current.style.transform="scaleX("+progress+")";document.documentElement.dataset.capScrolled=window.scrollY>40?"true":"false"};const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};update();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);return()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);cancelAnimationFrame(frame);delete document.documentElement.dataset.capScrolled}},[path]);
 return <div ref={bar} className="cap-reading-progress" aria-hidden="true"/>;
}

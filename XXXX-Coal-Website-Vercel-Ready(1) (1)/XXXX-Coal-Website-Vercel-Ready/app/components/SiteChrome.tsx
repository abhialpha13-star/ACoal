"use client";
import { useState } from "react";
import Link from "next/link";

export const siteNav = [["About","/about"],["Coal Supply","/coal-supply"],["Industries","/industries"],["Logistics","/logistics"],["Quality & Compliance","/quality-compliance"],["Team","/team"],["Contact","/contact"]];
const Arrow=()=> <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>;

export function SiteHeader(){const [open,setOpen]=useState(false);return <header><Link className="brand" href="/"><i>X</i><b>XXXX</b></Link><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu"><span/><span/></button><nav className={open?"open":""}>{siteNav.map(([l,h])=><Link key={l} href={h} onClick={()=>setOpen(false)}>{l}</Link>)}</nav><Link className="head-cta" href="/request-quote">Request a Coal Quote <Arrow/></Link></header>}

export function SiteFooter({showCallout=false}:{showCallout?:boolean}){return <footer id="contact">{showCallout&&<div className="footer-top"><div><p className="eyebrow">Let&apos;s discuss your requirement</p><h2>Planning your next<br/>coal requirement?</h2></div><Link className="btn lime" href="/request-quote">Request a Quote <Arrow/></Link></div>}<div className="footer-grid"><div><small>Corporate Office</small><p>[Address Line 1]<br/>Mumbai, Maharashtra<br/>[PIN CODE]</p></div><div><small>Supply & Commercial Enquiries</small><p>[Contact Name]<br/>[+91 XXXXX XXXXX]<br/>[COMMERCIAL EMAIL]</p></div><div><small>Quick links</small>{siteNav.slice(0,5).map(([l,h])=><Link key={l} href={h}>{l}</Link>)}</div><div className="footer-brand"><i>X</i><b>XXXX</b><small>COAL SUPPLY & LOGISTICS</small></div></div><div className="copyright"><span>© 2026 XXXX. All rights reserved.</span><span>Subject to final commercial confirmation.</span></div></footer>}

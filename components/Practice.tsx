import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

const origin="https://onetimelabs.net";
const company={
  "@type":"Organization", "@id":origin+"/#organization", name:"OneTime Labs",
  url:origin+"/", logo:origin+"/brand/otl-mark.png",
  founder:{"@id":origin+"/ivan-khanine#person"}
};
const founder={
  "@type":"Person", "@id":origin+"/ivan-khanine#person", name:"Ivan Khanine",
  url:origin+"/ivan-khanine", jobTitle:"Founder and IT Asset Management Consultant",
  worksFor:{"@id":company["@id"]},
  knowsAbout:["IT asset management","Software licensing","ServiceNow CMDB","Managed print services"]
};

export function Practice({children, path, title}: {children: ReactNode; path:string; title:string}){
  const profile=path==="/ivan-khanine";
  const service=path==="/services/itam";
  const page={
    "@type":profile?"ProfilePage":path==="/contact"?"ContactPage":"WebPage",
    "@id":origin+path+"#page", url:origin+path, name:title,
    mainEntity:{"@id":profile?founder["@id"]:service?origin+path+"#service":company["@id"]}
  };
  const graph:object[]=[company,founder,page];
  if(service) graph.push({"@type":"Service","@id":origin+path+"#service",
    name:"IT asset management consulting",provider:{"@id":company["@id"]},url:origin+path,
    serviceType:["Hardware inventory reconciliation","Software license review","ServiceNow CMDB data quality","Print fleet inventory and migration"]});
  if(path==="/") graph.push({"@type":"WebSite",name:company.name,url:company.url,publisher:{"@id":company["@id"]}});
  return <>
    <div className="practice"><a className="skip" href="#content">Skip to content</a></div>
    <SiteHeader/>
    <main className="practice" id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>
      {children}
      {path!=="/contact" && (<section className="wash"><div className="wrap section duo"><h2>Discuss an ITAM project</h2><div><p>Tell Ivan which systems you use, roughly how many assets are involved and when you need an answer.</p><a className="action" href="/contact">Contact OneTime Labs <span aria-hidden="true">↗</span></a></div></div></section>)}
    </main>
    <SiteFooter/>
  </>
}

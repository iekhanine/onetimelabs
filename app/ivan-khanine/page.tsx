import { Practice } from "@/components/Practice";

const title = "Ivan Khanine, Founder and ITAM Consultant";
const description = "Ivan Khanine founded OneTime Labs. Read about his work in enterprise IT asset management, software license recovery, ServiceNow and print operations.";
export const metadata = {
  title, description, alternates: {canonical:"/ivan-khanine"},
  openGraph:{title:title+" | OneTime Labs",description,url:"/ivan-khanine",siteName:"OneTime Labs",type:"profile",images:["/brand/otl-mark.png"]}
};
export default function Page(){
  return <Practice path="/ivan-khanine" title={title}>
    <div className="wash">
    <div className="wrap section">
    <div className="label">Founder &amp; ITAM consultant</div>
    <h1>Ivan Khanine</h1>
    <p className="intro">I founded OneTime Labs to help IT teams account for their equipment and software. My work spans hardware inventory, software licensing, ServiceNow and enterprise print operations.</p>
    </div>
    </div>
<div className="wrap rows">
<section>
    <h2>How I approach an inventory</h2>
    <div>
    <p>On one decommissioning project, a printer kept answering on the network even though the site team couldn’t find it. The Ethernet cable ran through a wall. The printer was in a locked closet on the other side.</p>
    <p>That’s why I ask two questions when I review a record. What does the system actually confirm? What still needs someone on site to check?</p>
    </div>
    </section>
<section>
    <div>
    <h2>Enterprise experience</h2>
    <p>My work on enterprise IT teams included the following assignments.</p>
    </div>
    <div>
<h3>Daimler Truck North America</h3>
    <p>I managed more than 25,000 hardware and software assets, maintained approximately 98% inventory accuracy and recovered over $250,000 in unused software license value.</p>
<h3>Bank of America</h3>
    <p>Working through HPE, I supported enterprise print operations and deployments of more than 1,200 multifunction printers across at least 15 countries.</p>
<h3>SC Johnson</h3>
    <p>I worked on an HP and Ricoh fleet transition, including device inventory, secure scanning and change control for production print systems.</p>
    </div>
    </section>
</div>
  </Practice>
}

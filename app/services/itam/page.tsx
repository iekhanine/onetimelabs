import { Practice } from "@/components/Practice";

const title = "ITAM Services for Hardware, Software and ServiceNow";
const description = "Compare IT asset management consulting services and deliverables for hardware reconciliation, software renewals, CMDB data quality and print fleet migrations.";
export const metadata = {
  title, description, alternates: {canonical:"/services/itam"},
  openGraph:{title:title+" | OneTime Labs",description,url:"/services/itam",siteName:"OneTime Labs",type:"website",images:["/brand/otl-mark.png"]}
};
export default function Page(){
  return <Practice path="/services/itam" title={title}>
    <div className="wash">
    <div className="wrap section">
    <div className="label">IT asset management services</div>
    <h1>Scope and deliverables</h1>
    <p className="intro">Start with the decision you need to make. A hardware refresh, a software renewal and a CMDB cleanup each call for different evidence.</p>
<nav className="jump" aria-label="On this page">
    <a href="#hardware">Hardware</a>
    <a href="#software">Software</a>
    <a href="#cmdb">ServiceNow</a>
    <a href="#print">Print fleets</a>
    </nav>
    </div>
    </div>
<div className="wrap rows">
<section id="hardware">
    <h2>Hardware inventory reconciliation</h2>
    <div>
    <p>We compare purchasing, receiving and disposal records with endpoint data from tools such as Intune and Jamf. We match devices by serial number and asset tag, then work with site contacts to verify equipment that discovery tools miss.</p>
    <h3>What you receive</h3>
    <p>A reconciled asset register and a list of exceptions by site, owner and next action. We flag assets that need a physical count or proof of disposal.</p>
    </div>
    </section>
<section id="software">
    <h2>Software license review</h2>
    <div>
    <p>Before renewal, we compare contracts and purchase history with assigned seats, installations and usage in ServiceNow or Flexera. We check the publisher’s licensing terms before recommending a change.</p>
    <h3>What you receive</h3>
    <p>A license position by product, a list of seats to review with managers and a renewal worksheet that separates confirmed savings from potential savings.</p>
    </div>
    </section>
<section id="cmdb">
    <h2>ServiceNow CMDB data quality</h2>
    <div>
    <p>We trace a sample of devices through discovery, imports and manual updates. We compare the asset record with its configuration item and check how each source updates ownership, location and lifecycle status.</p>
    <h3>What you receive</h3>
    <p>A field-by-field record of which source should take precedence, duplicate records for review and test cases to confirm that the next import preserves corrections.</p>
    </div>
    </section>
<section id="print">
    <h2>Print fleet inventory and migration</h2>
    <div>
    <p>We reconcile printer serial numbers, queues, meter readings and contract schedules before a vendor change. Site contacts help verify equipment that moved or went offline.</p>
    <h3>What you receive</h3>
    <p>A site-by-site inventory, a replacement and pickup schedule, and a list of exceptions to resolve with the outgoing vendor before final billing.</p>
    </div>
    </section>
</div>
  </Practice>
}

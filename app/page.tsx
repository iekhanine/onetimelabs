import { Practice } from "@/components/Practice";
import { Monitor, Files, Database } from "lucide-react";
const title = "IT Asset Management Consulting";
const description = "OneTime Labs helps IT teams reconcile hardware inventories, review software licenses and correct ServiceNow CMDB records. Work directly with Ivan Khanine.";
export const metadata = {
  title: {absolute: title+" | OneTime Labs"}, description, alternates: {canonical:"/"},
  openGraph:{title:title+" | OneTime Labs",description,url:"/",siteName:"OneTime Labs",type:"website",images:["/brand/otl-mark.png"]}
};
export default function Page(){
  return <Practice path="/" title={title}>
    <section className="hero">
    <div className="wrap split">
<div>
    <div className="label">Hardware · Software · CMDB</div>
<h1>IT asset management <em>consulting</em>
    </h1>
<p className="intro">OneTime Labs helps IT teams reconcile equipment inventories, review software licenses before renewal, and correct asset records in ServiceNow.</p>
<div className="links">
    <a className="action" href="/contact">Discuss a project <span aria-hidden="true">↗</span>
    </a>
    <a className="line" href="#services">Explore services <span aria-hidden="true">↓</span>
    </a>
    </div>
    </div>
<img className="art" src="/brand/asset-stack.svg" alt="" width="640" height="520"/>
</div>
    </section>
<section className="wrap section" id="services">
<div className="label">Consulting services</div>
<h2>Hardware, licensing and asset data</h2>
<div className="columns">
<a href="/services/itam#hardware">
    <Monitor aria-hidden="true"/>
    <h3>Hardware inventory</h3>
    <p>Match purchase and receiving records to devices in use. Find missing equipment, duplicate records and assets still assigned to former employees.</p>
    <b>Inventory reconciliation <span aria-hidden="true">→</span>
    </b>
    </a>
<a href="/services/itam#software">
    <Files aria-hidden="true"/>
    <h3>Software licensing</h3>
    <p>Compare license terms with installations, assignments and usage. Identify licenses you can reassign before you buy more seats.</p>
    <b>License review <span aria-hidden="true">→</span>
    </b>
    </a>
<a href="/services/itam#cmdb">
    <Database aria-hidden="true"/>
    <h3>ServiceNow CMDB</h3>
    <p>Trace conflicting records back to their source. Decide which system owns each field and how to handle exceptions when the next import runs.</p>
    <b>CMDB data quality <span aria-hidden="true">→</span>
    </b>
    </a>
</div>
    </section>
<section className="ink" id="process">
    <div className="wrap section duo">
    <div>
    <div className="label">Inside an engagement</div>
    <h2>One laptop, two locations</h2>
    </div>
<div>
    <p>Intune shows a laptop in use. ServiceNow lists the same serial number in a stockroom. Which record should your team trust?</p>
    <p>We check the last device check-in against the receiving log and the user assignment. If the laptop went out without a checkout record, we document the handoff and correct the stock count.</p>
    <p>Your team gets the reconciled inventory, a list of devices that still need a physical check, and a checkout procedure for the next shipment.</p>
    <a className="line" href="/services/itam">Review the deliverables <span aria-hidden="true">→</span>
    </a>
    </div>
    </div>
    </section>
<section className="wrap section duo" id="itam">
    <div>
    <div className="label">Your consultant</div>
    <h2>Ivan Khanine</h2>
    <p>As founder of OneTime Labs, Ivan works with IT, procurement and finance teams to settle discrepancies between what they bought and what people use.</p>
    <a className="line" href="/ivan-khanine">Ivan’s experience <span aria-hidden="true">→</span>
    </a>
    </div>
    <div className="proof">
    <strong>25,000+</strong>
    <p>Hardware and software assets Ivan managed on assignment at Daimler Truck North America.</p>
    </div>
    </section>
  </Practice>
}

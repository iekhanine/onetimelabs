import { Practice } from "@/components/Practice";
import { Suspense } from "react";
import { InquiryForm } from "@/components/InquiryForm";
export const dynamic = "force-dynamic";
const title = "Contact Ivan Khanine for ITAM Consulting";
const description = "Contact Ivan Khanine at OneTime Labs about a hardware audit, software renewal, ServiceNow CMDB cleanup or print fleet migration.";
export const metadata = {
  title, description, alternates: {canonical:"/contact"},
  openGraph:{title:title+" | OneTime Labs",description,url:"/contact",siteName:"OneTime Labs",type:"website",images:["/brand/otl-mark.png"]}
};
export default function Page(){
  return <Practice path="/contact" title={title}>
    <div className="wash">
    <div className="wrap section duo">
    <div>
    <div className="label">Contact OneTime Labs</div>
    <h1>Talk to Ivan Khanine</h1>
    <p>What’s coming up for your team? Include the systems you use, the approximate number of devices or licenses, and any deadlines.</p>
    <p>Please leave out passwords, asset lists and confidential records.</p>
    <a className="line" href="mailto:inquiry@onetimelabs.net">inquiry@onetimelabs.net ↗</a>
    </div>
<div className="enquiry">{process.env.RESEND_API_KEY ? <Suspense fallback={<p>Loading inquiry form…</p>}>
    <InquiryForm />
    </Suspense> : <>
    <h2>Project inquiries</h2>
    <p>Email Ivan directly to discuss inventory, licensing or ServiceNow consulting.</p>
    <a className="action" href="mailto:inquiry@onetimelabs.net?subject=ITAM%20consulting">Email Ivan ↗</a>
    </>}<p className="existing">Already working with us? <a className="line" href="/support">Open the help desk →</a>
    </p>
    </div>
    </div>
    </div>
  </Practice>
}

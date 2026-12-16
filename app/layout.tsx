import type {ReactNode} from "react";
import type {Metadata} from "next";
import "./globals.css";
import "./company-store.css";
import "./brand-system.css";
import "./practice.css";
import SiteCopyEditor from "@/components/SiteCopyEditor";

export const metadata: Metadata = {
  metadataBase: new URL("https://onetimelabs.net"),
  title: {default:"IT Asset Management Consulting | OneTime Labs",template:"%s | OneTime Labs"},
  description:"Independent IT asset management consulting with Ivan Khanine. Hardware inventory reconciliation, software licensing and ServiceNow CMDB data quality."
};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}<SiteCopyEditor/></body></html>}

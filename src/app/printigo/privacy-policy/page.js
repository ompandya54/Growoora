import { pageMetadata } from "@/lib/seo";
import PrintigoPrivacyPolicy from "@/components/legal/PrintigoPrivacyPolicy";

export const metadata = pageMetadata({
  title: "Printigo Privacy Policy | Growoora",
  description:
    "Privacy Policy for Printigo, the mobile point-of-sale (POS) billing app by Growoora. Learn how we collect, use and protect your data.",
  path: "/printigo/privacy-policy",
  keywords: ["Printigo privacy policy"],
});

export default function Page() {
  return <PrintigoPrivacyPolicy />;
}


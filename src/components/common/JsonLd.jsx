import React from "react";
import { jsonLdString } from "@/lib/seo";

// Renders structured data for search engines and AI assistants.
export default function JsonLd({ nodes }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(nodes) }} />;
}

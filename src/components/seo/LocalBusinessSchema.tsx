import React from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildLocalBusinessJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/structured-data";

export function LocalBusinessSchema() {
  return (
    <JsonLd data={[buildLocalBusinessJsonLd(), buildWebsiteJsonLd()]} />
  );
}

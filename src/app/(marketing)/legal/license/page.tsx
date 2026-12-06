import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/marketing/legal-document";
import { legalDocuments } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalDocuments.license.title,
  description: legalDocuments.license.description,
};

export default function LicensePage() {
  return <LegalDocumentView doc={legalDocuments.license} />;
}

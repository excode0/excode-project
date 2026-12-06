import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/marketing/legal-document";
import { legalDocuments } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalDocuments.terms.title,
  description: legalDocuments.terms.description,
};

export default function TermsPage() {
  return <LegalDocumentView doc={legalDocuments.terms} />;
}

import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/marketing/legal-document";
import { legalDocuments } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalDocuments.privacy.title,
  description: legalDocuments.privacy.description,
};

export default function PrivacyPage() {
  return <LegalDocumentView doc={legalDocuments.privacy} />;
}

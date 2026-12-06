import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/marketing/legal-document";
import { legalDocuments } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalDocuments.refund.title,
  description: legalDocuments.refund.description,
};

export default function RefundPage() {
  return <LegalDocumentView doc={legalDocuments.refund} />;
}

import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { consentDoc, legalNotes } from "@/content/legal";

export const metadata: Metadata = { title: `${consentDoc.title}: образец`, robots: { index: false, follow: false } };

export default function ConsentPage() {
  return <LegalDoc {...consentDoc} sampleNote={legalNotes.sample} demoNote={legalNotes.demo} />;
}

import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { legalNotes, privacyDoc } from "@/content/legal";

export const metadata: Metadata = { title: `${privacyDoc.title}: образец`, robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return <LegalDoc {...privacyDoc} sampleNote={legalNotes.sample} demoNote={legalNotes.demo} />;
}

import type { Metadata } from "next";
import { SlideDeck } from "@/components/talks/slide-deck";

export const metadata: Metadata = {
  title: "IaC / Operations | EK8S Overdrive 2026",
  description:
    "30-minute offsite presentation on EK8S IaC and Operations patterns — module refactor safety, IAM reactive loops, and platform-wide rollout costs.",
};

export default function IaCOperationsTalkPage() {
  return <SlideDeck />;
}

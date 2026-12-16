import type { Metadata } from "next";
import { BackupClient } from "@/components/backup/BackupClient";

export const metadata: Metadata = {
  description: "Export, import, share, or reset your local Waymark progress.",
};

export default function BackupPage() {
  return <BackupClient />;
}

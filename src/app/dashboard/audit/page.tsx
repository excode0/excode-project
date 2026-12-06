import { AuditView } from "@/components/dashboard/audit-view";
import { getAuditLogs } from "@/services/dashboard";

export const metadata = { title: "Audit Log" };

export default async function AuditPage() {
  const logs = await getAuditLogs();
  return <AuditView logs={logs} />;
}

"use client";

import { Fragment, useState } from "react";
import { Check, Lock, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/dashboard/panel";
import { PERMISSION_GROUPS, ROLE_LABELS, ROLE_PERMISSIONS, type Permission } from "@/lib/rbac";
import type { Role } from "@/types";
import { cn } from "@/lib/utils";

const roles: Role[] = ["super_admin", "admin", "staff", "client"];

export default function RolesPage() {
  const [matrix, setMatrix] = useState<Record<Role, Permission[]>>(() => ({ ...ROLE_PERMISSIONS }));
  const [dirty, setDirty] = useState(false);

  function toggle(role: Role, permission: Permission) {
    if (role === "super_admin") {
      toast.info("Super Admin selalu memiliki seluruh akses");
      return;
    }
    setMatrix((prev) => ({
      ...prev,
      [role]: prev[role].includes(permission)
        ? prev[role].filter((item) => item !== permission)
        : [...prev[role], permission],
    }));
    setDirty(true);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Organisasi"
        title="Roles & Permissions"
        description="Atur akses setiap role. Perubahan berlaku untuk navigasi dan aksi di dashboard."
        actions={
          <Button
            size="sm"
            variant={dirty ? "gold" : "outline"}
            onClick={() => {
              setDirty(false);
              toast.success("Perubahan disimpan", { description: "Matrix permission diperbarui (demo)." });
            }}
          >
            <Save className="size-3.5" /> Simpan perubahan
          </Button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {roles.map((role) => (
          <div key={role} className="rounded-xl border border-line bg-surface-2/50 p-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-sm font-semibold text-fg">{ROLE_LABELS[role]}</p>
              {role === "super_admin" ? <Lock className="size-3.5 text-gold-400" /> : <ShieldCheck className="size-3.5 text-fg-subtle" />}
            </div>
            <p className="mt-1 font-mono text-[0.58rem] text-fg-subtle">{matrix[role].length} permission aktif</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {matrix[role].slice(0, 3).map((permission) => (
                <span key={permission} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.5rem] text-fg-subtle">{permission}</span>
              ))}
              {matrix[role].length > 3 ? <span className="font-mono text-[0.5rem] text-fg-subtle">+{matrix[role].length - 3}</span> : null}
            </div>
          </div>
        ))}
      </div>

      <Panel title="Permission matrix" description="Klik sel untuk mengaktifkan atau menonaktifkan akses." bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface/60">
                <th className="px-4 py-3 font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Permission</th>
                {roles.map((role) => (
                  <th key={role} className="px-4 py-3 text-center font-display text-[0.65rem] text-fg">
                    {ROLE_LABELS[role]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSION_GROUPS.map((group) => (
                <Fragment key={group.name}>
                  <tr className="border-b border-line bg-surface-2/40">
                    <td colSpan={5} className="px-4 py-2 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-gold-500">
                      {group.name}
                    </td>
                  </tr>
                  {group.permissions.map((permission) => (
                    <tr key={permission.key} className="border-b border-line/50 last:border-0">
                      <td className="px-4 py-2.5">
                        <p className="text-[0.7rem] text-fg">{permission.label}</p>
                        <p className="font-mono text-[0.52rem] text-fg-subtle">{permission.key}</p>
                      </td>
                      {roles.map((role) => {
                        const active = matrix[role].includes(permission.key);
                        return (
                          <td key={role} className="px-4 py-2.5 text-center">
                            <button
                              type="button"
                              onClick={() => toggle(role, permission.key)}
                              aria-pressed={active}
                              aria-label={`${permission.label} untuk ${ROLE_LABELS[role]}`}
                              className={cn(
                                "mx-auto grid size-5 place-items-center rounded border transition-colors",
                                active
                                  ? "border-gold-500 bg-gold-500 text-ink-950"
                                  : "border-line-strong bg-surface text-transparent hover:border-gold-500/50",
                                role === "super_admin" && "opacity-70",
                              )}
                            >
                              <Check className="size-3" strokeWidth={3} />
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <p className="mt-3 flex items-center gap-2 font-mono text-[0.58rem] text-fg-subtle">
        <Lock className="size-3 text-gold-500" /> Super Admin tidak dapat dikurangi aksesnya. Perubahan disimpan lokal pada demo ini.
      </p>
    </div>
  );
}

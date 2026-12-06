"use client";

import { useState } from "react";
import { Loader2, MailPlus, MoreHorizontal, Pencil, ShieldCheck, UserX } from "lucide-react";
import { toast } from "sonner";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { PageHeader } from "@/components/ui/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Field, Select } from "@/components/ui/input";
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@/components/ui/dropdown";
import { ROLE_LABELS } from "@/lib/rbac";
import { formatShortDate } from "@/lib/format";
import type { Role, User } from "@/types";

export function UsersView({ users, clientsOnly = false }: { users: User[]; clientsOnly?: boolean }) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [rows, setRows] = useState(users);
  const [invite, setInvite] = useState({ name: "", email: "", role: "staff" as Role });

  const columns: DataColumn<User>[] = [
    {
      key: "name",
      header: "Pengguna",
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar initials={row.initials} accent={row.accent} size="sm" online={row.status === "active"} />
          <div className="min-w-0">
            <p className="truncate text-[0.7rem] font-medium text-fg">{row.name}</p>
            <p className="truncate font-mono text-[0.55rem] text-fg-subtle">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      sortValue: (row) => row.role,
      render: (row) => <Badge tone={row.role === "super_admin" ? "gold" : row.role === "admin" ? "info" : "outline"}>{ROLE_LABELS[row.role]}</Badge>,
    },
    {
      key: "team",
      header: "Tim",
      hideOnMobile: true,
      render: (row) => <span className="text-[0.65rem]">{row.team ?? "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortValue: (row) => row.status,
      render: (row) => <StatusBadge type="user" status={row.status} />,
    },
    {
      key: "joinedAt",
      header: "Bergabung",
      hideOnMobile: true,
      sortValue: (row) => row.joinedAt,
      render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.joinedAt)}</span>,
    },
    {
      key: "actions",
      header: "",
      className: "w-10 text-right",
      render: (row) => (
        <Dropdown
          trigger={
            <button type="button" aria-label={`Aksi untuk ${row.name}`} className="grid size-7 place-items-center rounded-md text-fg-subtle hover:bg-elevated hover:text-fg">
              <MoreHorizontal className="size-4" />
            </button>
          }
        >
          <DropdownLabel>{row.name}</DropdownLabel>
          <DropdownItem onClick={() => toast.info("Form edit pengguna", { description: "UI edit disiapkan untuk integrasi API." })}>
            <Pencil className="size-3.5" /> Edit pengguna
          </DropdownItem>
          <DropdownItem onClick={() => toast.success("Undangan dikirim ulang", { description: row.email })}>
            <MailPlus className="size-3.5" /> Kirim ulang undangan
          </DropdownItem>
          <DropdownItem onClick={() => toast.info("Role diubah", { description: `${row.name} → Admin (demo)` })}>
            <ShieldCheck className="size-3.5" /> Ubah role
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem
            danger
            onClick={() => {
              setRows((prev) => prev.map((user) => (user.id === row.id ? { ...user, status: "inactive" } : user)));
              toast.success(`${row.name} dinonaktifkan`);
            }}
          >
            <UserX className="size-3.5" /> Nonaktifkan
          </DropdownItem>
        </Dropdown>
      ),
    },
  ];

  async function sendInvite() {
    if (!invite.name.trim() || !invite.email.includes("@")) {
      toast.error("Lengkapi nama dan email yang valid");
      return;
    }
    setInviting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setRows((prev) => [
      {
        id: `USR-${prev.length + 1}`,
        name: invite.name,
        email: invite.email,
        role: invite.role,
        status: "invited",
        joinedAt: new Date().toISOString().slice(0, 10),
        initials: invite.name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
        accent: "#D4A84A",
      },
      ...prev,
    ]);
    setInviting(false);
    setInviteOpen(false);
    setInvite({ name: "", email: "", role: "staff" });
    toast.success("Undangan terkirim", { description: `${invite.email} akan menerima email undangan.` });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Organisasi"
        title={clientsOnly ? "Clients" : "Users & Team"}
        description={clientsOnly ? "Daftar klien dengan project atau order aktif." : "Kelola akses anggota tim, role, dan status akun."}
        actions={
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <MailPlus className="size-3.5" /> Undang anggota
          </Button>
        }
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Total pengguna", value: rows.length },
          { label: "Aktif", value: rows.filter((row) => row.status === "active").length },
          { label: "Diundang", value: rows.filter((row) => row.status === "invited").length },
          { label: "Nonaktif", value: rows.filter((row) => row.status === "inactive").length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-surface-2/50 px-4 py-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">{stat.label}</p>
            <p className="mt-1 font-display text-xl font-bold text-fg">{stat.value}</p>
          </div>
        ))}
      </div>
      <DataTable
        rows={rows}
        columns={columns}
        searchKeys={["name", "email"]}
        filters={[
          { key: "role", label: "Role", options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })) },
          { key: "status", label: "Status", options: [{ value: "active", label: "Aktif" }, { value: "invited", label: "Diundang" }, { value: "inactive", label: "Nonaktif" }] },
        ]}
        emptyTitle="Tidak ada pengguna"
        emptyDescription="Ubah filter atau undang anggota baru."
        bulkActions={[
          { label: "Nonaktifkan", onClick: (ids) => { setRows((prev) => prev.map((row) => (ids.includes(row.id) ? { ...row, status: "inactive" } : row))); toast.success(`${ids.length} pengguna dinonaktifkan`); } },
        ]}
      />

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen} title="Undang anggota" description="Kirim akses ke dashboard Excode.">
        <div className="space-y-4">
          <Field label="Nama lengkap" htmlFor="invite-name" required>
            <Input id="invite-name" value={invite.name} onChange={(event) => setInvite({ ...invite, name: event.target.value })} placeholder="Nama anggota" />
          </Field>
          <Field label="Email" htmlFor="invite-email" required>
            <Input id="invite-email" type="email" value={invite.email} onChange={(event) => setInvite({ ...invite, email: event.target.value })} placeholder="nama@email.com" />
          </Field>
          <Field label="Role" htmlFor="invite-role" required>
            <Select id="invite-role" value={invite.role} onChange={(event) => setInvite({ ...invite, role: event.target.value as Role })}>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
              <option value="client">Client</option>
            </Select>
          </Field>
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Button variant="ghost" size="sm" onClick={() => setInviteOpen(false)}>Batal</Button>
            <Button size="sm" onClick={sendInvite} disabled={inviting}>
              {inviting ? <Loader2 className="size-3.5 animate-spin" /> : <MailPlus className="size-3.5" />}
              {inviting ? "Mengirim..." : "Kirim undangan"}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

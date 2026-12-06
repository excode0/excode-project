"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { RevenuePoint } from "@/types";
import { formatIDR } from "@/lib/format";

export function RevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4A84A" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#D4A84A" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,140,125,0.15)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8f887b" }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 10, fill: "#8f887b" }}
            axisLine={false}
            tickLine={false}
            width={50}
            tickFormatter={(value: number) => `${Math.round(value / 1_000_000)}jt`}
          />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: 12,
              fontSize: 11,
              color: "var(--fg)",
            }}
            formatter={(value) => [formatIDR(Number(value)), "Revenue"]}
            labelStyle={{ color: "var(--fg-muted)", fontSize: 10 }}
          />
          <Area type="monotone" dataKey="revenue" stroke="#D4A84A" strokeWidth={2} fill="url(#revenue-fill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OrdersChart({ data }: { data: RevenuePoint[] }) {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="orders-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3EDE0" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#F3EDE0" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,140,125,0.15)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#8f887b" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 9, fill: "#8f887b" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 12, fontSize: 11 }}
          />
          <Area type="monotone" dataKey="orders" stroke="#E4BC63" strokeWidth={2} fill="url(#orders-fill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

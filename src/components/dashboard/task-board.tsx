"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { CalendarDays, GripVertical, List, Plus, Rows3, UserRound } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { formatShortDate } from "@/lib/format";
import type { Task, TaskStatus } from "@/types";
import { cn } from "@/lib/utils";

const columns: { id: TaskStatus; label: string }[] = [
  { id: "backlog", label: "Backlog" },
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "Dikerjakan" },
  { id: "review", label: "Review" },
  { id: "done", label: "Selesai" },
];

const priorityTone = {
  low: "neutral",
  medium: "info",
  high: "warning",
  urgent: "danger",
} as const;

function TaskCard({ task, dragging = false }: { task: Task; dragging?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: task.id });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "rounded-lg border border-line bg-surface p-3 shadow-sm",
        (isDragging || dragging) && "border-gold-500/50 opacity-80",
      )}
    >
      <div className="flex items-start gap-1.5">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Geser task ${task.title}`}
          className="mt-0.5 cursor-grab text-fg-subtle active:cursor-grabbing"
        >
          <GripVertical className="size-3.5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[0.68rem] font-medium leading-snug text-fg">{task.title}</p>
          <p className="mt-1 truncate font-mono text-[0.52rem] text-fg-subtle">{task.projectCode}</p>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
        {task.tags.map((tag) => (
          <span key={tag} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.5rem] text-fg-subtle">{tag}</span>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line/60 pt-2 text-[0.55rem] text-fg-subtle">
        <span className="flex items-center gap-1"><UserRound className="size-2.5" /> {task.assignee.split(" ")[0]}</span>
        <span className="flex items-center gap-1"><CalendarDays className="size-2.5" /> {formatShortDate(task.dueDate)}</span>
      </div>
    </div>
  );
}

function BoardColumn({ id, label, tasks }: { id: TaskStatus; label: string; tasks: Task[] }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-[250px] shrink-0 flex-col rounded-xl border border-line bg-surface-2/40",
        isOver && "border-gold-500/50 bg-gold-500/[0.04]",
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-display text-[0.68rem] font-semibold text-fg">{label}</span>
          <span className="rounded-full bg-elevated px-1.5 py-0.5 font-mono text-[0.52rem] text-fg-subtle">{tasks.length}</span>
        </div>
        <button type="button" aria-label={`Tambah task di ${label}`} onClick={() => toast.info("Form task baru")} className="text-fg-subtle hover:text-gold-300">
          <Plus className="size-3.5" />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-2">
        {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
        {tasks.length === 0 ? (
          <p className="rounded-lg border border-dashed border-line px-2 py-6 text-center text-[0.6rem] text-fg-subtle">Tidak ada task</p>
        ) : null}
      </div>
    </div>
  );
}

export function TaskBoard({ tasks: initial }: { tasks: Task[] }) {
  const [tasks, setTasks] = useState(initial);
  const [view, setView] = useState<"board" | "list">("board");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function onDragStart(event: DragStartEvent) {
    setDraggingId(String(event.active.id));
  }

  function onDragEnd(event: DragEndEvent) {
    setDraggingId(null);
    const overId = event.over?.id;
    if (!overId) return;
    const status = String(overId) as TaskStatus;
    if (!columns.some((column) => column.id === status)) return;
    setTasks((prev) => prev.map((task) => (task.id === event.active.id ? { ...task, status } : task)));
    toast.success("Task dipindahkan", { description: `Status: ${columns.find((column) => column.id === status)?.label}` });
  }

  const listColumns: DataColumn<Task>[] = [
    { key: "title", header: "Task", sortValue: (row) => row.title, render: (row) => (
      <div>
        <p className="text-[0.68rem] text-fg">{row.title}</p>
        <p className="font-mono text-[0.52rem] text-fg-subtle">{row.projectCode} · {row.project}</p>
      </div>
    ) },
    { key: "assignee", header: "Assignee", render: (row) => <span className="text-[0.65rem]">{row.assignee}</span> },
    { key: "priority", header: "Prioritas", sortValue: (row) => row.priority, render: (row) => <Badge tone={priorityTone[row.priority]}>{row.priority}</Badge> },
    { key: "status", header: "Status", render: (row) => <StatusBadge type="task" status={row.status} /> },
    { key: "dueDate", header: "Deadline", hideOnMobile: true, sortValue: (row) => row.dueDate, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.dueDate)}</span> },
  ];

  const draggingTask = draggingId ? tasks.find((task) => task.id === draggingId) : null;

  return (
    <div>
      <PageHeader
        eyebrow="Workspace staff"
        title="My Tasks"
        description="Geser kartu antar kolom untuk memperbarui status. Board ini tersinkron dengan project."
        actions={
          <>
            <div className="flex rounded-lg border border-line bg-surface-2/50 p-0.5">
              <button type="button" onClick={() => setView("board")} aria-label="Tampilan board" aria-pressed={view === "board"} className={cn("grid size-7 place-items-center rounded-md", view === "board" ? "bg-elevated text-gold-300" : "text-fg-subtle")}>
                <Rows3 className="size-3.5" />
              </button>
              <button type="button" onClick={() => setView("list")} aria-label="Tampilan list" aria-pressed={view === "list"} className={cn("grid size-7 place-items-center rounded-md", view === "list" ? "bg-elevated text-gold-300" : "text-fg-subtle")}>
                <List className="size-3.5" />
              </button>
            </div>
            <Button size="sm" onClick={() => toast.info("Form task baru")}><Plus className="size-3.5" /> Task baru</Button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {[
          { label: "Total", value: tasks.length },
          { label: "Dikerjakan", value: tasks.filter((task) => task.status === "in_progress").length },
          { label: "Review", value: tasks.filter((task) => task.status === "review").length },
          { label: "Selesai", value: tasks.filter((task) => task.status === "done").length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-line bg-surface-2/50 px-3 py-2">
            <span className="font-mono text-[0.52rem] uppercase tracking-wider text-fg-subtle">{stat.label}</span>
            <span className="ml-2 font-display text-xs font-semibold text-fg">{stat.value}</span>
          </div>
        ))}
      </div>

      {view === "board" ? (
        <DndContext sensors={sensors} onDragStart={onDragStart} onDragEnd={onDragEnd}>
          <div className="scrollbar-none -mx-1 flex gap-3 overflow-x-auto px-1 pb-4">
            {columns.map((column) => (
              <BoardColumn key={column.id} id={column.id} label={column.label} tasks={tasks.filter((task) => task.status === column.id)} />
            ))}
          </div>
          <DragOverlay>
            {draggingTask ? <div className="w-[250px] rotate-2"><TaskCard task={draggingTask} dragging /></div> : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <DataTable
          rows={tasks}
          columns={listColumns}
          searchKeys={["title", "project", "assignee"]}
          filters={[
            { key: "status", label: "Status", options: columns.map((column) => ({ value: column.id, label: column.label })) },
            { key: "priority", label: "Prioritas", options: [{ value: "urgent", label: "Urgent" }, { value: "high", label: "Tinggi" }, { value: "medium", label: "Sedang" }, { value: "low", label: "Rendah" }] },
          ]}
          emptyTitle="Tidak ada task"
        />
      )}
      <p className="mt-3 font-mono text-[0.55rem] text-fg-subtle">Tips: gunakan pegangan di kiri kartu untuk memindahkan task.</p>
    </div>
  );
}

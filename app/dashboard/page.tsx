"use client"

import { useState } from "react"
import { storeAlerts, type StoreAlert } from "@/lib/inventory-data"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  CheckCircle2,
  PackageCheck,
  ServerOff,
  TrendingDown,
  Boxes,
  Store,
} from "lucide-react"

type DashboardState = "loading" | "data" | "empty" | "error"

export default function DashboardPage() {
  const [state, setState] = useState<DashboardState>("data")
  const [approved, setApproved] = useState<Record<string, boolean>>({})

  const handleApprove = (id: string) => {
    setApproved((prev) => ({ ...prev, [id]: true }))
  }

  const alertCount = storeAlerts.length

  return (
    <main className="min-h-dvh bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-6 py-6">
        {/* State switcher (demo) */}
        <div className="mb-6 rounded-lg border border-dashed border-border bg-card p-2">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Chuyển trạng thái (demo)
          </p>
          <div className="flex flex-wrap gap-2">
            <StateTab label="Đang tải" active={state === "loading"} onClick={() => setState("loading")} />
            <StateTab label="Có cảnh báo" active={state === "data"} onClick={() => setState("data")} />
            <StateTab label="Rỗng (an toàn)" active={state === "empty"} onClick={() => setState("empty")} />
            <StateTab label="Lỗi máy chủ" active={state === "error"} onClick={() => setState("error")} />
          </div>
        </div>

        {/* Header */}
        <header className="mb-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Boxes className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold leading-tight">Bảng điều khiển cảnh báo tồn kho</h1>
              <p className="text-sm text-muted-foreground">Trưởng vùng — NAVIVIN Phân phối</p>
            </div>
          </div>
          {state === "data" && (
            <Badge variant="destructive" className="gap-1.5 px-3 py-1.5 text-sm">
              <AlertTriangle className="h-4 w-4" />
              {alertCount} cửa hàng cảnh báo
            </Badge>
          )}
        </header>

        {/* Lỗi máy chủ: Alert góc trên */}
        {state === "error" && (
          <Alert variant="destructive" className="mb-5">
            <ServerOff className="h-4 w-4" />
            <AlertTitle>Không thể kết nối đến máy chủ</AlertTitle>
            <AlertDescription>
              Dữ liệu hiển thị là bản lưu tạm cách đây 15 phút. Vui lòng kiểm tra kết nối để cập nhật số liệu mới nhất.
            </AlertDescription>
          </Alert>
        )}

        {/* Bảng dữ liệu */}
        <Card className="overflow-hidden py-0">
          <CardHeader className="border-b border-border bg-card px-6 py-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingDown className="h-4 w-4 text-destructive" />
              Cửa hàng dưới ngưỡng an toàn
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {state === "loading" && <TableSkeleton />}

            {state === "empty" && <EmptyState />}

            {(state === "data" || state === "error") && (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="pl-6">Cửa hàng</TableHead>
                    <TableHead>Khu vực</TableHead>
                    <TableHead>Mã hàng chính</TableHead>
                    <TableHead className="text-center">Tồn / Ngưỡng</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Cập nhật</TableHead>
                    <TableHead className="pr-6 text-right">Hành động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {storeAlerts.map((row) => (
                    <AlertRow
                      key={row.id}
                      row={row}
                      approved={!!approved[row.id]}
                      onApprove={() => handleApprove(row.id)}
                    />
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

function AlertRow({
  row,
  approved,
  onApprove,
}: {
  row: StoreAlert
  approved: boolean
  onApprove: () => void
}) {
  return (
    <TableRow>
      <TableCell className="pl-6 font-medium">
        <div className="flex items-center gap-2">
          <Store className="h-4 w-4 shrink-0 text-muted-foreground" />
          {row.store}
        </div>
      </TableCell>
      <TableCell className="text-muted-foreground">{row.area}</TableCell>
      <TableCell className="font-mono text-xs">{row.topSku}</TableCell>
      <TableCell className="text-center tabular-nums">
        <span className={cn("font-semibold", row.status === "out" ? "text-destructive" : "text-amber-600")}>
          {row.onHand}
        </span>
        <span className="text-muted-foreground"> / {row.safetyStock}</span>
      </TableCell>
      <TableCell>
        {row.status === "out" ? (
          <Badge variant="destructive" className="gap-1">
            <AlertTriangle className="h-3 w-3" />
            Hết hàng
          </Badge>
        ) : (
          <Badge variant="destructive" className="gap-1 bg-amber-500 hover:bg-amber-500">
            <TrendingDown className="h-3 w-3" />
            Dưới ngưỡng
          </Badge>
        )}
      </TableCell>
      <TableCell className="text-xs text-muted-foreground">{row.updatedAgo}</TableCell>
      <TableCell className="pr-6 text-right">
        {approved ? (
          <Badge variant="secondary" className="gap-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            <CheckCircle2 className="h-3 w-3" />
            Đã tạo lệnh xuất
          </Badge>
        ) : (
          <Button size="sm" onClick={onApprove} className="gap-1.5">
            <PackageCheck className="h-4 w-4" />
            Phê duyệt bổ sung
          </Button>
        )}
      </TableCell>
    </TableRow>
  )
}

function StateTab({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
      )}
    >
      {label}
    </button>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h2 className="text-lg font-semibold">Tất cả các điểm bán hiện đang đủ hàng</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        Không có cửa hàng nào dưới ngưỡng an toàn. Hệ thống sẽ tự động cảnh báo khi có điểm bán cần bổ sung.
      </p>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="p-6" aria-busy="true" aria-label="Đang tải bảng dữ liệu">
      <div className="mb-4 grid grid-cols-7 gap-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {Array.from({ length: 5 }).map((_, r) => (
          <div key={r} className="grid grid-cols-7 items-center gap-4">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="mx-auto h-5 w-12" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="ml-auto h-8 w-32 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  )
}

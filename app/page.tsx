"use client"

import { useState } from "react"
import { skuItems } from "@/lib/inventory-data"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"
import { ChevronLeft, Store, WifiOff, CloudUpload, AlertTriangle, Search } from "lucide-react"

type ScreenState = "loading" | "normal" | "offline"

export default function Page() {
  const [state, setState] = useState<ScreenState>("normal")

  return (
    <main className="min-h-dvh bg-muted/40 flex flex-col items-center">
      {/* State switcher (chỉ phục vụ demo wireframe) */}
      <div className="w-full max-w-[375px] px-3 pt-3">
        <div className="rounded-lg border border-dashed border-border bg-card p-2">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Chuyển trạng thái (demo)
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            <StateTab label="Đang tải" active={state === "loading"} onClick={() => setState("loading")} />
            <StateTab label="Bình thường" active={state === "normal"} onClick={() => setState("normal")} />
            <StateTab label="Ngoại tuyến" active={state === "offline"} onClick={() => setState("offline")} />
          </div>
        </div>
      </div>

      {/* Khung điện thoại 375px */}
      <div className="relative flex w-full max-w-[375px] flex-1 flex-col">
        <InventoryScreen state={state} />
      </div>
    </main>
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
        "rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
      )}
    >
      {label}
    </button>
  )
}

function InventoryScreen({ state }: { state: ScreenState }) {
  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card">
        <div className="flex items-center gap-2 px-4 py-3">
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" aria-label="Quay lại">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-semibold leading-tight">Kiểm tồn tại điểm bán</h1>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Store className="h-3 w-3 shrink-0" />
              <span className="truncate">Tạp hóa Minh Tâm — Q.7</span>
            </div>
          </div>
          {state === "offline" ? (
            <Badge variant="secondary" className="shrink-0 gap-1 bg-amber-100 text-amber-700 hover:bg-amber-100">
              <CloudUpload className="h-3 w-3" />
              Chờ ĐB
            </Badge>
          ) : (
            <Badge variant="outline" className="shrink-0 text-xs">
              {skuItems.length} SKU
            </Badge>
          )}
        </div>

        {/* Thanh tìm kiếm (giả lập) */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
            <Search className="h-4 w-4" />
            <span>Tìm mã hàng có giao dịch...</span>
          </div>
        </div>
      </header>

      {/* Nội dung */}
      <div className="flex-1 px-3 pb-28 pt-3">
        {state === "offline" && (
          <Alert className="mb-3 border-amber-300 bg-amber-50 text-amber-800 [&>svg]:text-amber-600">
            <WifiOff className="h-4 w-4" />
            <AlertTitle className="text-amber-800">Mất kết nối mạng</AlertTitle>
            <AlertDescription className="text-amber-700">
              Mất mạng, dữ liệu sẽ được lưu nháp và <span className="font-medium">Chờ đồng bộ</span>.
            </AlertDescription>
          </Alert>
        )}

        {state === "loading" ? (
          <SkuListSkeleton />
        ) : (
          <ul className="flex flex-col gap-3">
            {skuItems.map((item, idx) => (
              <li key={item.id}>
                {/* Minh họa: ô số 2 (index 1) bị nhập sai -> bôi đỏ */}
                <SkuCard item={item} invalid={idx === 1} pending={state === "offline" && idx === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Nút Nộp cố định cuối màn hình */}
      <div className="sticky bottom-0 z-10 border-t border-border bg-card px-4 py-3">
        {state === "offline" && (
          <p className="mb-2 flex items-center justify-center gap-1.5 text-xs text-amber-700">
            <CloudUpload className="h-3.5 w-3.5" />
            Bản nháp sẽ tự đồng bộ khi có mạng
          </p>
        )}
        <Button
          className="h-12 w-full text-base font-semibold"
          disabled={state === "loading"}
          variant={state === "offline" ? "secondary" : "default"}
        >
          {state === "offline" ? "Lưu nháp" : "Nộp"}
        </Button>
      </div>
    </div>
  )
}

function SkuCard({
  item,
  invalid,
  pending,
}: {
  item: { sku: string; name: string; unit: string; lastTxn: string }
  invalid?: boolean
  pending?: boolean
}) {
  return (
    <Card className="gap-0 p-3">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold leading-tight">{item.name}</p>
          <p className="mt-0.5 font-mono text-xs text-muted-foreground">{item.sku}</p>
        </div>
        {pending && (
          <Badge variant="secondary" className="shrink-0 gap-1 bg-amber-100 text-amber-700 hover:bg-amber-100">
            <CloudUpload className="h-3 w-3" />
            Chờ đồng bộ
          </Badge>
        )}
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="flex-1">
          <Label htmlFor={`qty-${item.sku}`} className="mb-1 block text-xs text-muted-foreground">
            Số lượng tồn
          </Label>
          <Input
            id={`qty-${item.sku}`}
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="0"
            defaultValue={invalid ? "-5" : ""}
            aria-invalid={invalid || undefined}
            className={cn(
              "h-12 text-lg font-semibold",
              invalid && "border-destructive ring-2 ring-destructive/30 focus-visible:ring-destructive/40",
            )}
          />
        </div>
        <div className="pb-3 text-right">
          <p className="text-xs text-muted-foreground">{item.unit}</p>
          <p className="text-[11px] text-muted-foreground">GD gần nhất: {item.lastTxn}</p>
        </div>
      </div>

      {invalid && (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-destructive">
          <AlertTriangle className="h-3.5 w-3.5" />
          Chỉ nhập số nguyên dương (≥ 0).
        </p>
      )}
    </Card>
  )
}

function SkuListSkeleton() {
  return (
    <ul className="flex flex-col gap-3" aria-busy="true" aria-label="Đang tải danh sách mã hàng">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i}>
          <Card className="gap-0 p-3">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="mt-2 h-3 w-1/3" />
              </div>
            </div>
            <div className="flex items-end justify-between gap-3">
              <div className="flex-1">
                <Skeleton className="mb-1.5 h-3 w-16" />
                <Skeleton className="h-12 w-full" />
              </div>
              <div className="space-y-1.5 pb-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  )
}

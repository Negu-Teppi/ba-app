export type SkuItem = {
  id: string
  sku: string
  name: string
  unit: string
  lastTxn: string
}

// Chỉ các mã hàng (SKU) có lịch sử giao dịch tại cửa hàng
export const skuItems: SkuItem[] = [
  {
    id: "1",
    sku: "NVV-330-LON",
    name: "NAVIVIN Lon 330ml",
    unit: "Thùng (24 lon)",
    lastTxn: "12/05",
  },
  {
    id: "2",
    sku: "NVV-500-CHAI",
    name: "NAVIVIN Chai 500ml",
    unit: "Thùng (12 chai)",
    lastTxn: "10/05",
  },
  {
    id: "3",
    sku: "NVV-1L-CHAI",
    name: "NAVIVIN Chai 1L",
    unit: "Thùng (6 chai)",
    lastTxn: "08/05",
  },
  {
    id: "4",
    sku: "NVV-ZERO-330",
    name: "NAVIVIN Zero 330ml",
    unit: "Thùng (24 lon)",
    lastTxn: "05/05",
  },
  {
    id: "5",
    sku: "NVV-GIFT-SET",
    name: "NAVIVIN Hộp quà Tết",
    unit: "Hộp",
    lastTxn: "01/05",
  },
]

// ===== Dashboard cảnh báo tồn kho (Trưởng vùng) =====
export type StoreAlert = {
  id: string
  store: string
  area: string
  topSku: string
  onHand: number
  safetyStock: number
  status: "out" | "low"
  updatedAgo: string
}

// Danh sách cửa hàng đang hết hàng hoặc dưới ngưỡng an toàn
export const storeAlerts: StoreAlert[] = [
  {
    id: "s1",
    store: "Tạp hóa Minh Tâm",
    area: "Q.7, TP.HCM",
    topSku: "NVV-330-LON",
    onHand: 0,
    safetyStock: 20,
    status: "out",
    updatedAgo: "5 phút trước",
  },
  {
    id: "s2",
    store: "Siêu thị mini An Phú",
    area: "TP. Thủ Đức",
    topSku: "NVV-500-CHAI",
    onHand: 3,
    safetyStock: 15,
    status: "low",
    updatedAgo: "12 phút trước",
  },
  {
    id: "s3",
    store: "Cửa hàng Bách Hóa Sài Gòn",
    area: "Q.1, TP.HCM",
    topSku: "NVV-1L-CHAI",
    onHand: 0,
    safetyStock: 10,
    status: "out",
    updatedAgo: "8 phút trước",
  },
  {
    id: "s4",
    store: "Tạp hóa Bà Năm",
    area: "Bình Dương",
    topSku: "NVV-ZERO-330",
    onHand: 4,
    safetyStock: 18,
    status: "low",
    updatedAgo: "20 phút trước",
  },
  {
    id: "s5",
    store: "Siêu thị Hòa Bình",
    area: "Đồng Nai",
    topSku: "NVV-GIFT-SET",
    onHand: 1,
    safetyStock: 12,
    status: "low",
    updatedAgo: "32 phút trước",
  },
]

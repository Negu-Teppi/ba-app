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

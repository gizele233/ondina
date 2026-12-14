
export type ProductCategory =
  | 'pulseira'
  | 'colar'
  | 'brinco'
  | 'conjunto'
  | 'outro'

export type ProductStatus =
  | 'available'
  | 'reserved'
  | 'sold'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  images: string[]
  status: ProductStatus
  createdAt: string
  updatedAt?: string
}

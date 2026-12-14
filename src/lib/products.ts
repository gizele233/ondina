import { supabase } from './supabase'
import type { Product, ProductCategory, ProductStatus } from '../types/product'

interface ProductImageRow {
  id: string
  storage_path: string
  alt_text: string
  position: number
}

interface ProductRow {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  status: ProductStatus
  created_at: string
  updated_at: string
  product_images: ProductImageRow[]
}

function getImageUrl(storagePath: string): string {
  const { data } = supabase.storage
    .from('ondina-products')
    .getPublicUrl(storagePath)

  return data.publicUrl
}

function mapProduct(row: ProductRow): Product {
  const images = [...(row.product_images ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((image) => getImageUrl(image.storage_path))

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    category: row.category,
    status: row.status,
    images,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}


export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(`
      id,
      name,
      description,
      price,
      category,
      status,
      created_at,
      updated_at,
      product_images (
        id,
        storage_path,
        alt_text,
        position
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Não foi possível carregar os produtos: ${error.message}`)
  }

  return ((data ?? []) as ProductRow[]).map(mapProduct)
}

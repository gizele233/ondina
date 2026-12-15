import { useEffect, useMemo, useState, type FormEvent, type ChangeEvent } from 'react'
import {
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  ImagePlus,
  Package,
  RefreshCw,
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import type { ProductCategory, ProductStatus } from '../../types/product'

interface AdminImage {
  id: string
  storage_path: string
  alt_text: string
  position: number
  url: string
}

interface AdminProduct {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  status: ProductStatus
  created_at: string
  product_images: AdminImage[]
}

const categoryLabels: Record<ProductCategory, string> = {
  pulseira: 'Pulseira',
  colar: 'Colar',
  brinco: 'Brinco',
  conjunto: 'Conjunto',
  outro: 'Outro',
}

const statusLabels: Record<ProductStatus, string> = {
  available: 'Disponível',
  reserved: 'Reservada',
  sold: 'Vendida',
}

const statusStyles: Record<ProductStatus, string> = {
  available: 'bg-[#E2F0F5] text-[#58798D]',
  reserved: 'bg-[#F8F0DE] text-[#927747]',
  sold: 'bg-[#EDE3D3] text-[#81786D]',
}

function getImageUrl(path: string) {
  return supabase.storage.from('ondina-products').getPublicUrl(path).data.publicUrl
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function AdminProductManager() {
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editingId, setEditingId] = useState<string | null>(null)

  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [editCategory, setEditCategory] = useState<ProductCategory>('pulseira')
  const [editStatus, setEditStatus] = useState<ProductStatus>('available')
  const [newFiles, setNewFiles] = useState<File[]>([])
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [actionError, setActionError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')

  const [previews, setPreviews] = useState<string[]>([])

  useEffect(() => {
    const urls = newFiles.map((file) => URL.createObjectURL(file))
    setPreviews(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [newFiles])

  async function loadProducts() {
    setLoading(true)
    setError('')

    try {
      const { data, error: queryError } = await supabase
        .from('products')
        .select(`
          id,
          name,
          description,
          price,
          category,
          status,
          created_at,
          product_images (
            id,
            storage_path,
            alt_text,
            position
          )
        `)
        .order('created_at', { ascending: false })

      if (queryError) throw queryError

      const mapped = (data ?? []).map((product) => ({
        ...product,
        price: Number(product.price),
        product_images: [...(product.product_images ?? [])]
          .sort((a, b) => a.position - b.position)
          .map((image) => ({
            ...image,
            url: getImageUrl(image.storage_path),
          })),
      })) as AdminProduct[]

      setProducts(mapped)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar as peças.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.trim().toLowerCase())

      const matchesCategory =
        categoryFilter === 'all' || product.category === categoryFilter

      const matchesStatus =
        statusFilter === 'all' || product.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [products, search, categoryFilter, statusFilter])

  function startEditing(product: AdminProduct) {
    setEditingId(product.id)
    setEditName(product.name)
    setEditDescription(product.description)
    setEditPrice(String(product.price).replace('.', ','))
    setEditCategory(product.category)
    setEditStatus(product.status)
    setNewFiles([])
    setRemovedImageIds([])
    setActionError('')
    setActionSuccess('')
  }

  function cancelEditing() {
    setEditingId(null)
    setNewFiles([])
    setRemovedImageIds([])
    setActionError('')
  }

  function handleNewFiles(event: ChangeEvent<HTMLInputElement>, product: AdminProduct) {
    setActionError('')

    const files = Array.from(event.target.files ?? [])
    const remainingImages =
      product.product_images.filter((image) => !removedImageIds.includes(image.id)).length

    if (remainingImages + newFiles.length + files.length > 3) {
      setActionError('Cada peça pode ter no máximo 3 fotos.')
      event.target.value = ''
      return
    }

    const invalid = files.find(
      (file) =>
        !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
        file.size > 5 * 1024 * 1024,
    )

    if (invalid) {
      setActionError('Use imagens JPG, PNG ou WebP com até 5 MB cada.')
      event.target.value = ''
      return
    }

    setNewFiles((current) => [...current, ...files])
    event.target.value = ''
  }

  async function saveChanges(event: FormEvent<HTMLFormElement>, product: AdminProduct) {
    event.preventDefault()
    setActionError('')
    setActionSuccess('')

    const numericPrice = Number(editPrice.replace(',', '.'))

    if (!editName.trim()) {
      setActionError('Informe o nome da peça.')
      return
    }

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setActionError('Informe um preço válido.')
      return
    }

    setSaving(true)
    const uploadedPaths: string[] = []

    try {
      const { error: updateError } = await supabase
        .from('products')
        .update({
          name: editName.trim(),
          description: editDescription.trim(),
          price: numericPrice,
          category: editCategory,
          status: editStatus,
        })
        .eq('id', product.id)

      if (updateError) throw updateError

      const retainedImages = product.product_images.filter(
        (image) => !removedImageIds.includes(image.id),
      )

      if (newFiles.length > 0) {
        const imageRecords = []

        for (const [index, file] of newFiles.entries()) {
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
          const storagePath = `${product.id}/${crypto.randomUUID()}-${safeName}`

          const { error: uploadError } = await supabase.storage
            .from('ondina-products')
            .upload(storagePath, file, {
              cacheControl: '3600',
              upsert: false,
              contentType: file.type,
            })

          if (uploadError) throw uploadError

          uploadedPaths.push(storagePath)

          imageRecords.push({
            product_id: product.id,
            storage_path: storagePath,
            alt_text: `${editName.trim()} - foto ${retainedImages.length + index + 1}`,
            position: retainedImages.length + index,
          })
        }

        const { error: insertError } = await supabase
          .from('product_images')
          .insert(imageRecords)

        if (insertError) throw insertError
      }

      if (removedImageIds.length > 0) {
        const imagesToRemove = product.product_images.filter(
          (image) => removedImageIds.includes(image.id),
        )

        const { error: deleteImagesError } = await supabase
          .from('product_images')
          .delete()
          .in('id', removedImageIds)

        if (deleteImagesError) throw deleteImagesError

        const paths = imagesToRemove.map((image) => image.storage_path)

        if (paths.length > 0) {
          const { error: storageError } = await supabase.storage
            .from('ondina-products')
            .remove(paths)

          if (storageError) {
            setActionError(
              'Peça atualizada, mas algumas imagens antigas não puderam ser removidas do armazenamento.',
            )
          }
        }
      }

      setEditingId(null)
      setNewFiles([])
      setRemovedImageIds([])
      setActionSuccess('Peça atualizada com sucesso!')
      await loadProducts()
    } catch (err) {
      if (uploadedPaths.length > 0) {
        await supabase.storage.from('ondina-products').remove(uploadedPaths)
      }

      setActionError(
        err instanceof Error
          ? err.message
          : 'Não foi possível atualizar a peça.',
      )
    } finally {
      setSaving(false)
    }
  }

  async function changeStatus(product: AdminProduct, newStatus: ProductStatus) {
    setActionError('')
    setActionSuccess('')

    const { error: updateError } = await supabase
      .from('products')
      .update({ status: newStatus })
      .eq('id', product.id)

    if (updateError) {
      setActionError(`Não foi possível alterar o status: ${updateError.message}`)
      return
    }

    setActionSuccess(`Status de "${product.name}" atualizado.`)
    await loadProducts()
  }

  async function deleteProduct(product: AdminProduct) {
    const confirmed = window.confirm(
      `Tem certeza de que deseja excluir "${product.name}"? Essa ação não pode ser desfeita.`,
    )

    if (!confirmed) return

    setActionError('')
    setActionSuccess('')

    const { error: deleteError } = await supabase
      .from('products')
      .delete()
      .eq('id', product.id)

    if (deleteError) {
      setActionError(`Não foi possível excluir a peça: ${deleteError.message}`)
      return
    }

    const paths = product.product_images.map((image) => image.storage_path)

    if (paths.length > 0) {
      const { error: storageError } = await supabase.storage
        .from('ondina-products')
        .remove(paths)

      if (storageError) {
        setActionError(
          'A peça foi excluída, mas algumas imagens permaneceram no armazenamento.',
        )
      }
    }

    setActionSuccess('Peça excluída com sucesso.')
    await loadProducts()
  }

  const editingProduct = products.find((product) => product.id === editingId)

  return (
    <section className="mt-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#81786D]">Seu catálogo completo</p>
          <h3 className="font-[Cormorant_Garamond] text-3xl text-[#718FA1]">
            Gerenciar peças
          </h3>
          <p className="mt-1 text-sm text-[#81786D]">
            {products.length} {products.length === 1 ? 'peça cadastrada' : 'peças cadastradas'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadProducts()}
          disabled={loading}
          className="flex items-center gap-2 rounded-full border border-[#C2DBEB] px-4 py-2 text-sm text-[#718FA1] transition hover:bg-[#E2F0F5] disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Atualizar
        </button>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="relative sm:col-span-1">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81786D]"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar peça..."
            aria-label="Buscar peça pelo nome"
            className="w-full rounded-xl border border-[#EDE3D3] bg-white py-3 pl-11 pr-4 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          aria-label="Filtrar por categoria"
          className="rounded-xl border border-[#EDE3D3] bg-white px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
        >
          <option value="all">Todas as categorias</option>
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Filtrar por status"
          className="rounded-xl border border-[#EDE3D3] bg-white px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
        >
          <option value="all">Todos os status</option>
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {actionError && (
        <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {actionSuccess && (
        <p role="status" className="mb-4 rounded-xl bg-[#E2F0F5] p-3 text-sm text-[#58798D]">
          {actionSuccess}
        </p>
      )}

      {loading ? (
        <p className="py-10 text-center text-sm text-[#81786D]">
          Carregando peças...
        </p>
      ) : error ? (
        <div className="rounded-2xl border border-[#EDE3D3] bg-white p-6 text-center">
          <p className="text-sm text-red-600">{error}</p>
          <button
            onClick={() => void loadProducts()}
            className="mt-4 text-sm text-[#718FA1] underline"
          >
            Tentar novamente
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#EDE3D3] bg-white px-5 py-12 text-center">
          <Package size={30} className="mx-auto mb-3 text-[#C2DBEB]" />
          <p className="text-sm text-[#718FA1]">
            {products.length === 0
              ? 'Você ainda não cadastrou nenhuma peça.'
              : 'Nenhuma peça encontrada com esses filtros.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((product) => {
            const isEditing = editingId === product.id
            const visibleImages = product.product_images.filter(
              (image) => !removedImageIds.includes(image.id),
            )

            return (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-[#EDE3D3] bg-white"
              >
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FAF8F5]">
                    {product.product_images[0] ? (
                      <img
                        src={product.product_images[0].url}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImagePlus className="text-[#C2DBEB]" size={26} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-[#718FA1]">{product.name}</h4>
                    <p className="mt-1 text-sm text-[#81786D]">
                      {categoryLabels[product.category]} · {formatPrice(product.price)}
                    </p>
                    <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs ${statusStyles[product.status]}`}>
                      {statusLabels[product.status]}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Alterar status de ${product.name}`}
                      value={product.status}
                      onChange={(event) =>
                        void changeStatus(product, event.target.value as ProductStatus)
                      }
                      disabled={isEditing}
                      className="rounded-full border border-[#EDE3D3] bg-white px-3 py-2 text-xs text-[#718FA1] outline-none disabled:opacity-50"
                    >
                      <option value="available">Disponível</option>
                      <option value="reserved">Reservada</option>
                      <option value="sold">Vendida</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => isEditing ? cancelEditing() : startEditing(product)}
                      aria-label={isEditing ? 'Cancelar edição' : `Editar ${product.name}`}
                      className="rounded-full border border-[#C2DBEB] p-2.5 text-[#718FA1] transition hover:bg-[#E2F0F5]"
                    >
                      {isEditing ? <X size={17} /> : <Pencil size={17} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => void deleteProduct(product)}
                      disabled={isEditing}
                      aria-label={`Excluir ${product.name}`}
                      className="rounded-full border border-[#E8D5D0] p-2.5 text-[#A66D63] transition hover:bg-red-50 disabled:opacity-40"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                {isEditing && editingProduct && (
                  <form
                    onSubmit={(event) => void saveChanges(event, editingProduct)}
                    className="space-y-5 border-t border-[#EDE3D3] bg-[#FAF8F5] p-5 sm:p-6"
                  >
                    <h5 className="font-[Cormorant_Garamond] text-2xl text-[#718FA1]">
                      Editar peça
                    </h5>

                    <div>
                      <label className="mb-2 block text-sm text-[#718FA1]" htmlFor={`edit-name-${product.id}`}>
                        Nome
                      </label>
                      <input
                        id={`edit-name-${product.id}`}
                        required
                        maxLength={100}
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        className="w-full rounded-xl border border-[#EDE3D3] bg-white px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-[#718FA1]" htmlFor={`edit-description-${product.id}`}>
                        Descrição
                      </label>
                      <textarea
                        id={`edit-description-${product.id}`}
                        rows={3}
                        maxLength={1000}
                        value={editDescription}
                        onChange={(event) => setEditDescription(event.target.value)}
                        className="w-full rounded-xl border border-[#EDE3D3] bg-white px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-2 block text-sm text-[#718FA1]" htmlFor={`edit-price-${product.id}`}>
                          Preço (R$)
                        </label>
                        <input
                          id={`edit-price-${product.id}`}
                          required
                          inputMode="decimal"
                          value={editPrice}
                          onChange={(event) => setEditPrice(event.target.value)}
                          className="w-full rounded-xl border border-[#EDE3D3] bg-white px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-[#718FA1]" htmlFor={`edit-category-${product.id}`}>
                          Categoria
                        </label>
                        <select
                          id={`edit-category-${product.id}`}
                          value={editCategory}
                          onChange={(event) => setEditCategory(event.target.value as ProductCategory)}
                          className="w-full rounded-xl border border-[#EDE3D3] bg-white px-3 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                        >
                          {Object.entries(categoryLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-[#718FA1]" htmlFor={`edit-status-${product.id}`}>
                          Disponibilidade
                        </label>
                        <select
                          id={`edit-status-${product.id}`}
                          value={editStatus}
                          onChange={(event) => setEditStatus(event.target.value as ProductStatus)}
                          className="w-full rounded-xl border border-[#EDE3D3] bg-white px-3 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                        >
                          <option value="available">Disponível</option>
                          <option value="reserved">Reservada</option>
                          <option value="sold">Vendida</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <p className="mb-3 text-sm text-[#718FA1]">Fotos cadastradas</p>

                      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                        {visibleImages.map((image) => (
                          <div key={image.id} className="relative aspect-square overflow-hidden rounded-xl bg-white">
                            <img src={image.url} alt={image.alt_text || product.name} className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setRemovedImageIds((current) => [...current, image.id])}
                              aria-label="Remover esta foto ao salvar"
                              className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-[#A66D63] shadow"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        ))}

                        {previews.map((preview, index) => (
                          <div key={preview} className="relative aspect-square overflow-hidden rounded-xl bg-white">
                            <img src={preview} alt={`Nova foto ${index + 1}`} className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setNewFiles((current) => current.filter((_, i) => i !== index))}
                              aria-label="Remover nova foto"
                              className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-[#A66D63] shadow"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        ))}
                      </div>

                      {visibleImages.length + newFiles.length < 3 && (
                        <label
                          htmlFor={`edit-images-${product.id}`}
                          className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C2DBEB] px-4 py-2 text-sm text-[#718FA1] transition hover:bg-[#E2F0F5]"
                        >
                          <ImagePlus size={16} />
                          Adicionar fotos
                        </label>
                      )}

                      <input
                        id={`edit-images-${product.id}`}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={(event) => handleNewFiles(event, product)}
                        className="sr-only"
                      />

                      <p className="mt-2 text-xs text-[#81786D]">
                        Até 3 fotos no total. As remoções serão aplicadas ao salvar.
                      </p>
                    </div>

                    {actionError && (
                      <p role="alert" className="text-sm text-red-600">{actionError}</p>
                    )}

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 rounded-full bg-[#718FA1] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5F7D90] disabled:opacity-60"
                      >
                        <Save size={16} />
                        {saving ? 'Salvando...' : 'Salvar alterações'}
                      </button>

                      <button
                        type="button"
                        onClick={cancelEditing}
                        disabled={saving}
                        className="rounded-full border border-[#C2DBEB] px-6 py-3 text-sm text-[#718FA1] transition hover:bg-[#E2F0F5]"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

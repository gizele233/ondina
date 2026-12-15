import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  LogOut,
  ShieldCheck,
  Plus,
  ImagePlus,
  X,
  CheckCircle2,
} from 'lucide-react'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { supabase } from '../lib/supabase'
import { AdminProductManager } from '../components/admin/AdminProductManager'

const MAX_IMAGES = 3
const MAX_FILE_SIZE = 5 * 1024 * 1024

type Category = 'pulseira' | 'colar' | 'brinco' | 'conjunto' | 'outro'
type ProductStatus = 'available' | 'reserved' | 'sold'

export function Admin() {
  const { user, isAdmin, loading, error, signIn, signOut } = useAdminAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState<Category>('pulseira')
  const [status, setStatus] = useState<ProductStatus>('available')
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [savingProduct, setSavingProduct] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const urls = selectedFiles.map((file) => URL.createObjectURL(file))
    setPreviews(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [selectedFiles])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)

    try {
      await signIn(email, password)
    } finally {
      setSubmitting(false)
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFormError('')
    setSuccessMessage('')

    const files = Array.from(event.target.files ?? [])

    if (files.length > MAX_IMAGES) {
      setFormError('Você pode selecionar no máximo 3 fotos.')
      event.target.value = ''
      return
    }

    const invalidFile = files.find(
      (file) =>
        !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
        file.size > MAX_FILE_SIZE,
    )

    if (invalidFile) {
      setFormError(
        'Use imagens JPG, PNG ou WebP com até 5 MB cada.',
      )
      event.target.value = ''
      return
    }

    setSelectedFiles(files)
  }

  function removeImage(index: number) {
    setSelectedFiles((current) =>
      current.filter((_, fileIndex) => fileIndex !== index),
    )
  }

  async function handleProductSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    setSuccessMessage('')

    const numericPrice = Number(price.replace(',', '.'))

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setFormError('Informe um preço válido.')
      return
    }

    setSavingProduct(true)

    let productId: string | null = null
    const uploadedPaths: string[] = []

    try {
      const { data: product, error: productError } = await supabase
        .from('products')
        .insert({
          name: name.trim(),
          description: description.trim(),
          price: numericPrice,
          category,
          status,
        })
        .select('id')
        .single()

      if (productError) throw productError

      productId = product.id

      if (selectedFiles.length > 0) {
        const imageRecords = []

        for (const [index, file] of selectedFiles.entries()) {
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
          const storagePath = `${productId}/${crypto.randomUUID()}-${safeName}`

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
            product_id: productId,
            storage_path: storagePath,
            alt_text: `${name.trim()} - foto ${index + 1}`,
            position: index,
          })
        }

        const { error: imagesError } = await supabase
          .from('product_images')
          .insert(imageRecords)

        if (imagesError) throw imagesError
      }

      setSuccessMessage('Peça cadastrada com sucesso!')
      setName('')
      setDescription('')
      setPrice('')
      setCategory('pulseira')
      setStatus('available')
      setSelectedFiles([])
    } catch (err) {
      if (uploadedPaths.length > 0) {
        await supabase.storage
          .from('ondina-products')
          .remove(uploadedPaths)
      }

      if (productId) {
        await supabase.from('products').delete().eq('id', productId)
      }

      setFormError(
        err instanceof Error
          ? err.message
          : 'Não foi possível cadastrar a peça. Tente novamente.',
      )
    } finally {
      setSavingProduct(false)
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5]">
        <p className="text-[#718FA1]">Verificando acesso...</p>
      </main>
    )
  }

  if (isAdmin && user) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] px-4 py-8 sm:px-6">
        <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-[#EDE3D3] pb-6">
          <div>
            <h1 className="font-[Cormorant_Garamond] text-4xl text-[#718FA1]">
              ondina.
            </h1>
            <p className="text-xs tracking-[0.2em] text-[#81786D]">
              PAINEL ADMINISTRATIVO
            </p>
          </div>

          <button
            onClick={() => void signOut()}
            className="flex items-center gap-2 rounded-full border border-[#C2DBEB] px-4 py-2 text-sm text-[#718FA1] transition hover:bg-[#E2F0F5]"
          >
            <LogOut size={16} />
            Sair
          </button>
        </header>

        <section className="mx-auto max-w-5xl py-10">
          <div className="mb-8">
            <p className="mb-2 text-sm text-[#81786D]">
              Bem-vinda ao painel
            </p>
            <h2 className="font-[Cormorant_Garamond] text-4xl text-[#718FA1]">
              Gerenciar a Ondina
            </h2>
            <p className="mt-2 text-sm text-[#81786D]">
              Acesso administrativo: {user.email}
            </p>
          </div>

          <div className="mb-8 flex items-center gap-3 rounded-2xl border border-[#EDE3D3] bg-white p-5">
            <ShieldCheck className="shrink-0 text-[#D4B984]" size={26} />
            <div>
              <h3 className="font-medium text-[#718FA1]">
                Área administrativa protegida
              </h3>
              <p className="mt-1 text-sm text-[#81786D]">
                Cadastre e organize as peças disponíveis na loja.
              </p>
            </div>
          </div>

          <section className="rounded-3xl border border-[#EDE3D3] bg-white p-5 sm:p-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-full bg-[#E2F0F5] p-3">
                <Plus className="text-[#718FA1]" size={22} />
              </div>
              <div>
                <h3 className="font-[Cormorant_Garamond] text-3xl text-[#718FA1]">
                  Cadastrar nova peça
                </h3>
                <p className="mt-1 text-sm text-[#81786D]">
                  Preencha os detalhes para adicionar ao catálogo.
                </p>
              </div>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-6">
              <div>
                <label htmlFor="product-name" className="mb-2 block text-sm text-[#718FA1]">
                  Nome da peça *
                </label>
                <input
                  id="product-name"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Ex.: Pulseira Maré"
                  className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
                />
              </div>

              <div>
                <label htmlFor="product-description" className="mb-2 block text-sm text-[#718FA1]">
                  Descrição
                </label>
                <textarea
                  id="product-description"
                  rows={4}
                  maxLength={1000}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Conte um pouco sobre os detalhes e materiais da peça..."
                  className="w-full resize-y rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="product-price" className="mb-2 block text-sm text-[#718FA1]">
                    Preço (R$) *
                  </label>
                  <input
                    id="product-price"
                    required
                    inputMode="decimal"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    placeholder="Ex.: 49,90"
                    className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
                  />
                </div>

                <div>
                  <label htmlFor="product-category" className="mb-2 block text-sm text-[#718FA1]">
                    Categoria *
                  </label>
                  <select
                    id="product-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value as Category)}
                    className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                  >
                    <option value="pulseira">Pulseira</option>
                    <option value="colar">Colar</option>
                    <option value="brinco">Brinco</option>
                    <option value="conjunto">Conjunto</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="product-status" className="mb-2 block text-sm text-[#718FA1]">
                  Disponibilidade *
                </label>
                <select
                  id="product-status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as ProductStatus)}
                  className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none focus:border-[#C2DBEB]"
                >
                  <option value="available">Disponível</option>
                  <option value="reserved">Reservada</option>
                  <option value="sold">Vendida</option>
                </select>
              </div>

              <div>
                <div className="mb-2">
                  <p className="text-sm text-[#718FA1]">Fotos da peça</p>
                  <p className="mt-1 text-xs text-[#81786D]">
                    Até 3 imagens. JPG, PNG ou WebP, máximo de 5 MB cada.
                  </p>
                </div>

                <label
                  htmlFor="product-images"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#C2DBEB] bg-[#FAF8F5] px-5 py-8 text-center transition hover:bg-[#E2F0F5]"
                >
                  <ImagePlus size={28} className="mb-3 text-[#718FA1]" />
                  <span className="text-sm font-medium text-[#718FA1]">
                    Selecionar fotos
                  </span>
                  <span className="mt-1 text-xs text-[#81786D]">
                    {selectedFiles.length} de {MAX_IMAGES} imagens selecionadas
                  </span>
                </label>
                <input
                  id="product-images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {previews.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {previews.map((preview, index) => (
                      <div key={preview} className="relative aspect-square overflow-hidden rounded-xl bg-[#EDE3D3]">
                        <img
                          src={preview}
                          alt={`Prévia da foto ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label={`Remover foto ${index + 1}`}
                          className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-[#718FA1] shadow transition hover:bg-[#E2F0F5]"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {formError && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {formError}
                </p>
              )}

              {successMessage && (
                <p role="status" className="flex items-center gap-2 rounded-xl bg-[#E2F0F5] p-3 text-sm text-[#718FA1]">
                  <CheckCircle2 size={18} />
                  {successMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={savingProduct}
                className="w-full rounded-full bg-[#718FA1] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#5F7D90] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {savingProduct ? 'Salvando peça...' : 'Cadastrar peça'}
              </button>
            </form>
          </section>

          <div className="mt-8 text-center">
            <Link to="/" className="text-sm text-[#81786D] underline transition hover:text-[#718FA1]">
              Voltar para a loja
            </Link>
          </div>
          <AdminProductManager />
        </section>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-[#EDE3D3] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="font-[Cormorant_Garamond] text-5xl text-[#718FA1]">
            ondina.
          </h1>
          <p className="mt-1 text-xs tracking-[0.25em] text-[#81786D]">
            JOIAS EM MIÇANGAS
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-[#D4B984]" />
          <h2 className="mt-6 font-[Cormorant_Garamond] text-3xl text-[#718FA1]">
            Área administrativa
          </h2>
          <p className="mt-2 text-sm text-[#81786D]">
            Entre para gerenciar suas peças.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-[#718FA1]">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seu@email.com"
              className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-[#718FA1]">
              Senha
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Digite sua senha"
              className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#718FA1] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5F7D90] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Entrando...' : 'Entrar'}
          </button>

          <Link
            to="/admin/recuperar-senha"
            className="block text-center text-sm underline"
          >
            Esqueci minha senha
          </Link>
        </form>

        <a
          href="/"
          className="mt-6 block text-center text-sm text-[#81786D] transition hover:text-[#718FA1]"
        >
          Voltar para a loja
        </a>
      </section>
    </main>
  )
}

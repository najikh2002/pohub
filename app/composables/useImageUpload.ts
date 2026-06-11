export const useImageUpload = () => {
  const supabase = useSupabaseClient()
  const isUploading = ref(false)

  const uploadAsWebp = async (file: File): Promise<string | null> => {
    isUploading.value = true
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = (event) => {
        const img = new Image()
        img.src = event.target?.result as string
        img.onload = () => {
          const canvas = document.createElement('canvas')
          const MAX_WIDTH = 800
          let width = img.width
          let height = img.height

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width
            width = MAX_WIDTH
          }

          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx?.drawImage(img, 0, 0, width, height)

          canvas.toBlob(async (blob) => {
            if (!blob) return resolve(null)
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.webp`
            
            const { data, error } = await supabase.storage
              .from('product-images')
              .upload(fileName, blob, { contentType: 'image/webp' })

            if (error) {
              resolve(null)
            } else {
              const { data: url } = supabase.storage.from('product-images').getPublicUrl(data.path)
              resolve(url.publicUrl)
            }
            isUploading.value = false
          }, 'image/webp', 0.8)
        }
      }
    })
  }

  return { uploadAsWebp, isUploading }
}
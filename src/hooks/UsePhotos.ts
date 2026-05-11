import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Photo } from '../types/index'

export function usePhotos(year: number, month: number | null) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchPhotos() {
      setLoading(true)
      setError(null)

      let query = supabase
        .from('photos')
        .select('*')
        .eq('year', year)
        .order('month', { ascending: true })
        .order('day', { ascending: true })

      if (month !== null) {
        query = query.eq('month', month)
      }

      const { data, error } = await query

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      // Generate signed URLs for each photo
      const photosWithUrls = await Promise.all(
        (data ?? []).map(async (photo) => {
          const { data: signedData } = await supabase
            .storage
            .from('photos')
            .createSignedUrl(photo.image_url, 3600)

          return {
            ...photo,
            signed_url: signedData?.signedUrl ?? null,
          }
        })
      )

      setPhotos(photosWithUrls)
      setLoading(false)
    }

    fetchPhotos()
  }, [year, month])

  return { photos, loading, error }
}
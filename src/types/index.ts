export interface Photo {
  id: string
  year: number
  month: number
  day: number
  caption: string | null
  image_url: string
  created_at: string | null
  signed_url?: string | null
}

export type Role = 'admin' | 'viewer'
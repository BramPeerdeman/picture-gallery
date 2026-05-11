export interface Photo {
  id: string
  year: number
  month: number
  day: number
  caption: string | null
  image_url: string
  created_at: string
}

export type Role = 'admin' | 'viewer'
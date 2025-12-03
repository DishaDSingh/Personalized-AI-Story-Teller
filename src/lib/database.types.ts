export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      stories: {
        Row: {
          id: string
          title: string
          content: string
          voice_name: string
          voice_id: string
          audio_url: string | null
          duration: number | null
          created_at: string
          user_id: string | null
        }
        Insert: {
          id?: string
          title: string
          content: string
          voice_name: string
          voice_id: string
          audio_url?: string | null
          duration?: number | null
          created_at?: string
          user_id?: string | null
        }
        Update: {
          id?: string
          title?: string
          content?: string
          voice_name?: string
          voice_id?: string
          audio_url?: string | null
          duration?: number | null
          created_at?: string
          user_id?: string | null
        }
      }
      voice_profiles: {
        Row: {
          id: string
          name: string
          murf_voice_id: string
          language: string
          gender: string
          age_group: string
          description: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          murf_voice_id: string
          language?: string
          gender: string
          age_group: string
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          murf_voice_id?: string
          language?: string
          gender?: string
          age_group?: string
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
    }
  }
}

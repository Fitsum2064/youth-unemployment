export type UserRole = 'youth' | 'employer'

export interface User {
  id: string
  name: string
  email?: string
  role: UserRole
  city: string
  neighborhood: string | null
  skills: string[]
  availability: Availability | null
  created_at: string
}

export interface Availability {
  days: string[]
  hours: string
}

export type PayType = 'hourly' | 'daily' | 'fixed'
export type JobStatus = 'open' | 'filled' | 'closed'

export interface Job {
  id: string
  title: string
  description: string
  city: string
  neighborhood: string
  address: string | null
  latitude: number | null
  longitude: number | null
  skills_required: string[]
  pay: number
  pay_type: PayType
  employer_id: string
  status: JobStatus
  created_at: string
  employer?: User
}

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected'

export interface Application {
  id: string
  job_id: string
  user_id: string
  status: ApplicationStatus
  applied_at: string
  job?: Job
  user?: User
}

export interface Database {
  public: {
    Tables: {
      users: {
        Row: User
        Insert: Omit<User, 'created_at'>
        Update: Partial<Omit<User, 'id' | 'created_at'>>
      }
      jobs: {
        Row: Job
        Insert: Omit<Job, 'id' | 'created_at'>
        Update: Partial<Omit<Job, 'id' | 'created_at' | 'employer_id'>>
      }
      applications: {
        Row: Application
        Insert: Omit<Application, 'id' | 'applied_at'>
        Update: Partial<Omit<Application, 'id' | 'applied_at' | 'job_id' | 'user_id'>>
      }
    }
  }
}


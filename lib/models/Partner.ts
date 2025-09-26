export interface Address {
  street?: string
  city?: string
  state?: string
  country?: string
  zipCode?: string
}

export interface Certification {
  name?: string
  issuedBy?: string
  validUntil?: Date
}

export interface Partner {
  _id?: string
  name: string
  domain: string
  description: string
  keywords: string[]
  website?: string
  email?: string
  phone?: string
  address?: Address
  services?: string[]
  technologies?: string[]
  industryFocus?: string[]
  companySize?: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+'
  founded?: number
  rating?: number
  logo?: string
  certifications?: Certification[]
  isActive?: boolean
  isVerified?: boolean
  lastUpdated?: Date
  createdBy: string // Admin ObjectId as string
  updatedBy?: string // Admin ObjectId as string
  createdAt?: Date
  updatedAt?: Date
}

export interface PartnerSearchFilters {
  keywords?: string[]
  domain?: string
  limit?: number
  skip?: number
}



"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo, useRef } from "react"
import type { Partner } from "@/lib/models/Partner"
import { PartnerCard } from "./PartnerCard"
import { SearchBar } from "./SearchBar"
import { Loader2, AlertCircle, Grid3X3, List, Plus } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import debounce from "lodash.debounce"
import { CreatePartnerModal } from "./CreatePartnerModal"
import { EditPartnerModal } from "./EditPartnerModal"
import { DeletePartnerModal } from "./DeletePartnerModal"

interface SearchFilters {
  domain?: string
  sortBy?: "name" | "domain" | "recent"
}

export const PartnerList: React.FC = () => {
  const [allPartners, setAllPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentFilters, setCurrentFilters] = useState<SearchFilters>({})
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null)
  const { user } = useAuth()
  const abortControllerRef = useRef<AbortController | null>(null)

  const authToken = useMemo(() => {
    try {
      const userData = localStorage.getItem("admin_user")
      if (!userData) return ""
      return JSON.parse(userData)?.data?.token || ""
    } catch {
      return ""
    }
  }, [user])

  // Fetch all partners from API
  const fetchAllPartners = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    abortControllerRef.current = new AbortController()

    setLoading(true)
    setError("")

    try {
      const response = await fetch("https://admin-portal-17ft.onrender.com/api/partners", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        },
        signal: abortControllerRef.current.signal
      })

      if (!response.ok) throw new Error("Failed to fetch partners")

      const data = await response.json()
      const partners = data?.data?.partners || []
      
      setAllPartners(partners)
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setError("Failed to load partners. Please try again.")
        console.error("Error fetching partners:", err)
      }
    } finally {
      setLoading(false)
    }
  }, [authToken])

  // CRUD Handlers
  const handleCreateSuccess = useCallback(() => {
    fetchAllPartners()
  }, [fetchAllPartners])

  const handleEdit = useCallback((partner: Partner) => {
    setSelectedPartner(partner)
    setEditModalOpen(true)
  }, [])

  const handleEditSuccess = useCallback(() => {
    fetchAllPartners()
  }, [fetchAllPartners])

  const handleDelete = useCallback((partner: Partner) => {
    setSelectedPartner(partner)
    setDeleteModalOpen(true)
  }, [])

  const handleDeleteSuccess = useCallback(() => {
    fetchAllPartners()
  }, [fetchAllPartners])

  // Rest of your existing filtering and search logic...
  const filteredPartners = useMemo(() => {
    let filtered = [...allPartners]

    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase().trim()
      filtered = filtered.filter(partner => {
        const nameMatch = partner.name.toLowerCase().includes(searchLower)
        const domainMatch = partner.domain.toLowerCase().includes(searchLower)
        const descriptionMatch = partner.description?.toLowerCase().includes(searchLower)
        const keywordMatch = partner.keywords?.some(keyword => 
          keyword.toLowerCase().includes(searchLower)
        )
        const serviceMatch = partner.services?.some(service => 
          service.toLowerCase().includes(searchLower)
        )
        const techMatch = partner.technologies?.some(tech => 
          tech.toLowerCase().includes(searchLower)
        )

        return nameMatch || domainMatch || descriptionMatch || keywordMatch || serviceMatch || techMatch
      })
    }

    if (currentFilters.domain) {
      filtered = filtered.filter(partner => 
        partner.domain.toLowerCase().includes(currentFilters.domain!.toLowerCase())
      )
    }

    if (currentFilters.sortBy) {
      filtered = filtered.sort((a, b) => {
        switch (currentFilters.sortBy) {
          case "name":
            return a.name.localeCompare(b.name)
          case "domain":
            return a.domain.localeCompare(b.domain)
          case "recent":
            return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
          default:
            return 0
        }
      })
    }

    return filtered
  }, [allPartners, searchTerm, currentFilters])

  const debouncedSetSearchTerm = useMemo(
    () => debounce((term: string) => {
      setSearchTerm(term)
      setSearching(false)
    }, 300),
    []
  )

  const handleSearch = useCallback((term: string) => {
    if (term !== searchTerm) {
      setSearching(true)
      debouncedSetSearchTerm(term)
    }
  }, [searchTerm, debouncedSetSearchTerm])

  const handleViewModeChange = useCallback((value: string) => {
    if (value) {
      setViewMode(value as "grid" | "list")
    }
  }, [])

  useEffect(() => {
    if (authToken) {
      fetchAllPartners()
    }
  }, [authToken, fetchAllPartners])

  useEffect(() => {
    return () => {
      debouncedSetSearchTerm.cancel()
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [debouncedSetSearchTerm])

  if (loading && allPartners.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <span className="text-muted-foreground">Loading partners...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          {error}
          <button 
            onClick={fetchAllPartners}
            className="ml-2 underline hover:no-underline"
          >
            Try again
          </button>
        </AlertDescription>
      </Alert>
    )
  }

  const isSearchActive = searchTerm.trim().length > 0
  const showSearching = searching && isSearchActive

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <SearchBar onSearch={handleSearch} className="flex-1" />
        <Button onClick={() => setCreateModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Partner
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">
              {isSearchActive ? `Search Results for "${searchTerm}"` : "All Partners"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {showSearching 
                ? "Searching..." 
                : `${filteredPartners.length} partner${filteredPartners.length !== 1 ? "s" : ""} found`
              }
            </p>
          </div>

          <ToggleGroup
            type="single"
            value={viewMode}
            onValueChange={handleViewModeChange}
          >
            <ToggleGroupItem value="grid" aria-label="Grid view">
              <Grid3X3 className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List view">
              <List className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {showSearching && (
          <div className="flex items-center justify-center py-2">
            <div className="flex items-center space-x-2">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Filtering results...</span>
            </div>
          </div>
        )}

        {filteredPartners.length === 0 && !showSearching ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {isSearchActive 
                ? "No partners found matching your search criteria." 
                : "No partners available."
              }
            </p>
            {!isSearchActive && (
              <Button 
                onClick={() => setCreateModalOpen(true)}
                className="mt-4"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add First Partner
              </Button>
            )}
          </div>
        ) : !showSearching ? (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "space-y-4"
          }>
            {filteredPartners.map((partner) => (
              <PartnerCard 
                key={partner._id} 
                partner={partner}
                viewMode={viewMode}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Modals */}
      <CreatePartnerModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />

      <EditPartnerModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSuccess={handleEditSuccess}
        partner={selectedPartner}
      />

      <DeletePartnerModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onSuccess={handleDeleteSuccess}
        partner={selectedPartner}
      />
    </div>
  )
}
"use client"

import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, AlertTriangle } from "lucide-react"
import type { Partner } from "@/lib/models/Partner"

interface DeletePartnerModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  partner: Partner | null
}

export const DeletePartnerModal: React.FC<DeletePartnerModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  partner
}) => {
  const [loading, setLoading] = useState(false)

  const getAuthToken = () => {
    try {
      const userData = localStorage.getItem("admin_user")
      if (!userData) return ""
      return JSON.parse(userData)?.data?.token || ""
    } catch {
      return ""
    }
  }

  const handleDelete = async () => {
    if (!partner) return

    setLoading(true)

    try {
      const token = getAuthToken()
      const response = await fetch(`https://admin-portal-17ft.onrender.com/api/partners/${partner._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (!response.ok) {
        throw new Error("Failed to delete partner")
      }

      onSuccess()
      onClose()
    } catch (error) {
      console.error("Error deleting partner:", error)
      alert("Failed to delete partner. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!partner) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Delete Partner
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{partner.name}</strong>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            type="button" 
            variant="destructive" 
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete Partner"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
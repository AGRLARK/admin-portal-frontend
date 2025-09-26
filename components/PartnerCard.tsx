"use client"

import type React from "react"
import { memo } from "react"
import type { Partner } from "@/lib/models/Partner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Tag, ExternalLink, Mail, Phone, Star } from "lucide-react"
import { MdEdit, MdDelete } from "react-icons/md"

export interface PartnerCardProps {
  partner: Partner
  viewMode: "grid" | "list"
  onEdit: (partner: Partner) => void
  onDelete: (partner: Partner) => void
}

export const PartnerCard: React.FC<PartnerCardProps> = memo(({ partner, viewMode = "grid", onEdit, onDelete }) => {
  const isListView = viewMode === "list"

  const renderKeywords = () => (
    <div className="space-y-2">
      <div className="flex items-center space-x-1">
        <Tag className="h-3 w-3 text-muted-foreground" />
        <span className="text-xs font-medium text-muted-foreground">Keywords</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {partner.keywords?.slice(0, isListView ? 10 : 6).map((keyword, index) => (
          <Badge key={index} variant="secondary" className="text-xs px-2 py-1">
            {keyword}
          </Badge>
        ))}
        {partner.keywords?.length > (isListView ? 10 : 6) && (
          <Badge variant="outline" className="text-xs px-2 py-1">
            +{partner.keywords.length - (isListView ? 10 : 6)} more
          </Badge>
        )}
      </div>
    </div>
  )

  const renderContactInfo = () => {
    if (!isListView) return null

    return (
      <div className="space-y-2">
        {partner.website && (
          <a
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-sm text-primary hover:underline"
          >
            <ExternalLink className="h-3 w-3" />
            <span>Visit Website</span>
          </a>
        )}

        {partner.email && (
          <a
            href={`mailto:${partner.email}`}
            className="flex items-center space-x-2 text-xs text-muted-foreground hover:text-primary"
          >
            <Mail className="h-3 w-3" />
            <span>{partner.email}</span>
          </a>
        )}

        {partner.phone && (
          <a
            href={`tel:${partner.phone}`}
            className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary"
          >
            <Phone className="h-3 w-3" />
            <span>{partner.phone}</span>
          </a>
        )}
      </div>
    )
  }

  const renderRating = () => {
    if (!partner.rating || partner.rating === 0) return null

    return (
      <div className="flex items-center space-x-1">
        <Star className="h-4 w-4 text-yellow-500 fill-current" />
        <span className="text-sm font-medium">{partner.rating}</span>
      </div>
    )
  }

  const renderActionButtons = () => (
    <div className="flex space-x-1">
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={() => onEdit(partner)}
        className="h-8 w-8 p-0 hover:bg-blue-100 hover:text-blue-600"
        title="Edit partner"
      >
        <MdEdit className="h-4 w-4" />
      </Button>
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={() => onDelete(partner)}
        className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-600"
        title="Delete partner"
      >
        <MdDelete className="h-4 w-4" />
      </Button>
    </div>
  )

  if (isListView) {
    return (
      <Card className="transition-all duration-200 hover:shadow-md hover:border-primary/20">
        <div className="p-4">
          <div className="flex items-start justify-between space-x-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Building2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <CardTitle className="text-lg font-semibold truncate">{partner.name}</CardTitle>
                </div>
                <div className="flex items-center space-x-2">
                  {renderRating()}
                  {renderActionButtons()}
                </div>
              </div>

              <CardDescription className="text-sm font-medium text-primary mb-2">
                {partner.domain}
              </CardDescription>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                {partner.description}
              </p>

              {renderKeywords()}
            </div>

            <div className="flex-shrink-0 w-48 space-y-3">
              {renderContactInfo()}

              {partner.companySize && (
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium">Size:</span> {partner.companySize} employees
                </div>
              )}

              {partner.founded && (
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium">Founded:</span> {partner.founded}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <Building2 className="h-5 w-5 text-primary flex-shrink-0" />
            <CardTitle className="text-lg font-semibold text-balance">{partner.name}</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            {renderRating()}
            {renderActionButtons()}
          </div>
        </div>
        <CardDescription className="text-sm font-medium text-primary">{partner.domain}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty line-clamp-3">
          {partner.description}
        </p>

        {renderKeywords()}

        {partner.companySize && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Company Size:</span> {partner.companySize}
          </div>
        )}
      </CardContent>
    </Card>
  )
})

PartnerCard.displayName = "PartnerCard"
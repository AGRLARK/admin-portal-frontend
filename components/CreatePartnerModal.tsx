"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Plus, AlertCircle } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PartnerFormData {
    name: string
    domain: string
    description: string
    keywords: string[]
    website: string
    email: string
    phone: string
    services: string[]
    technologies: string[]
    industryFocus: string[]
    companySize?: string
    founded: number
    rating: number
    logo: string
    isActive: boolean
    isVerified: boolean
}

interface FormErrors {
    name?: string
    domain?: string
    description?: string
    website?: string
    email?: string
    phone?: string
    companySize?: string
    founded?: string
    rating?: string
    general?: string
}

interface CreatePartnerModalProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

// Validation functions
const validateName = (name: string): string | undefined => {
    if (!name.trim()) return "Company name is required"
    if (name.length < 2) return "Company name must be at least 2 characters long"
    if (name.length > 100) return "Company name cannot exceed 100 characters"
    return undefined
}

const validateDomain = (domain: string): string | undefined => {
    if (!domain.trim()) return "Domain is required"
    if (domain.length > 50) return "Domain cannot exceed 50 characters"
    return undefined
}

const validateDescription = (description: string): string | undefined => {
    if (!description.trim()) return "Description is required"
    if (description.length < 10) return "Description must be at least 10 characters long"
    if (description.length > 1000) return "Description cannot exceed 1000 characters"
    return undefined
}

const validateWebsite = (website: string): string | undefined => {
    if (website && !website.match(/^https?:\/\/.+/)) {
        return "Please provide a valid website URL starting with http:// or https://"
    }
    return undefined
}

const validateEmail = (email: string): string | undefined => {
    if (email && !email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
        return "Please provide a valid email address"
    }
    return undefined
}

const validatePhone = (phone: string): string | undefined => {
    if (phone && !phone.match(/^[\+]?[1-9][\d]{0,15}$/)) {
        return "Please provide a valid phone number"
    }
    return undefined
}

const validateFounded = (founded: number): string | undefined => {
    const currentYear = new Date().getFullYear()
    if (founded < 1800) return "Founded year cannot be before 1800"
    if (founded > currentYear) return "Founded year cannot be in the future"
    return undefined
}

const validateRating = (rating: number): string | undefined => {
    if (rating < 0 || rating > 5) return "Rating must be between 0 and 5"
    return undefined
}

const validateCompanySize = (size: string): string | undefined => {
    const validSizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']
    if (size && !validSizes.includes(size)) {
        return `Company size must be one of: ${validSizes.join(', ')}`
    }
    return undefined
}

export const CreatePartnerModal: React.FC<CreatePartnerModalProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState<FormErrors>({})
    const [formData, setFormData] = useState<PartnerFormData>({
        name: "",
        domain: "",
        description: "",
        keywords: [],
        website: "",
        email: "",
        phone: "",
        services: [],
        technologies: [],
        industryFocus: [],
        founded: new Date().getFullYear(),
        rating: 0,
        logo: "",
        isActive: true,
        isVerified: false
    })

    const [tempKeyword, setTempKeyword] = useState("")
    const [tempService, setTempService] = useState("")
    const [tempTech, setTempTech] = useState("")
    const [tempIndustry, setTempIndustry] = useState("")



    // Reset form when modal closes
    useEffect(() => {
        if (!isOpen) {
            setFormData({
                name: "",
                domain: "",
                description: "",
                keywords: [],
                website: "",
                email: "",
                phone: "",
                services: [],
                technologies: [],
                industryFocus: [],
                founded: new Date().getFullYear(),
                rating: 0,
                logo: "",
                isActive: true,
                isVerified: false
            })
            setErrors({})
            setTempKeyword("")
            setTempService("")
            setTempTech("")
            setTempIndustry("")
        }
    }, [isOpen])

    const getAuthToken = () => {
        try {
            const userData = localStorage.getItem("admin_user")
            if (!userData) return ""
            return JSON.parse(userData)?.data?.token || ""
        } catch {
            return ""
        }
    }

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {
            name: validateName(formData.name),
            domain: validateDomain(formData.domain),
            description: validateDescription(formData.description),
            website: validateWebsite(formData.website),
            email: validateEmail(formData.email),
            phone: validatePhone(formData.phone),
            founded: validateFounded(formData.founded),
            rating: validateRating(formData.rating)
        }

        setErrors(newErrors)

        return !Object.values(newErrors).some(error => error !== undefined)
    }

    const handleInputChange = (field: keyof PartnerFormData, value: string | number | boolean) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))

        // Clear error when user starts typing
        if (errors[field as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const handleAddKeyword = () => {
        if (tempKeyword.trim() && !formData.keywords.includes(tempKeyword.trim())) {
            setFormData(prev => ({
                ...prev,
                keywords: [...prev.keywords, tempKeyword.trim()]
            }))
            setTempKeyword("")
        }
    }

    const handleRemoveKeyword = (keyword: string) => {
        setFormData(prev => ({
            ...prev,
            keywords: prev.keywords.filter(k => k !== keyword)
        }))
    }

    const handleAddService = () => {
        if (tempService.trim() && !formData.services.includes(tempService.trim())) {
            setFormData(prev => ({
                ...prev,
                services: [...prev.services, tempService.trim()]
            }))
            setTempService("")
        }
    }

    const handleRemoveService = (service: string) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.filter(s => s !== service)
        }))
    }

    const handleAddTechnology = () => {
        if (tempTech.trim() && !formData.technologies.includes(tempTech.trim())) {
            setFormData(prev => ({
                ...prev,
                technologies: [...prev.technologies, tempTech.trim()]
            }))
            setTempTech("")
        }
    }

    const handleRemoveTechnology = (tech: string) => {
        setFormData(prev => ({
            ...prev,
            technologies: prev.technologies.filter(t => t !== tech)
        }))
    }

    const handleAddIndustry = () => {
        if (tempIndustry.trim() && !formData.industryFocus.includes(tempIndustry.trim())) {
            setFormData(prev => ({
                ...prev,
                industryFocus: [...prev.industryFocus, tempIndustry.trim()]
            }))
            setTempIndustry("")
        }
    }

    const handleRemoveIndustry = (industry: string) => {
        setFormData(prev => ({
            ...prev,
            industryFocus: prev.industryFocus.filter(i => i !== industry)
        }))
    }

    const handleKeyPress = (e: React.KeyboardEvent, type: 'keyword' | 'service' | 'tech' | 'industry') => {
        if (e.key === 'Enter') {
            e.preventDefault()
            switch (type) {
                case 'keyword':
                    handleAddKeyword()
                    break
                case 'service':
                    handleAddService()
                    break
                case 'tech':
                    handleAddTechnology()
                    break
                case 'industry':
                    handleAddIndustry()
                    break
            }
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setLoading(true)
        setErrors(prev => ({ ...prev, general: undefined }))

        try {
            const token = getAuthToken()
            const response = await fetch("https://admin-portal-17ft.onrender.com/api/partners", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (!response.ok) {
                // Handle server-side validation errors
                if (data.message) {
                    throw new Error(data.message)
                }
                throw new Error("Failed to create partner")
            }

            onSuccess()
            onClose()
        } catch (error: any) {
            console.error("Error creating partner:", error)
            setErrors(prev => ({
                ...prev,
                general: error.message || "Failed to create partner. Please try again."
            }))
        } finally {
            setLoading(false)
        }
    }

    const hasErrors = Object.values(errors).some(error => error !== undefined)

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Partner</DialogTitle>
                    <DialogDescription>
                        Create a new partner company in the library. Fields marked with * are required.
                    </DialogDescription>
                </DialogHeader>

                {errors.general && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{errors.general}</AlertDescription>
                    </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Basic Information */}
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="name">Company Name *</Label>
                                <Input
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) => handleInputChange("name", e.target.value)}
                                    required
                                    className={errors.name ? "border-destructive" : ""}
                                />
                                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <Label htmlFor="domain">Domain *</Label>
                                <Input
                                    id="domain"
                                    value={formData.domain}
                                    onChange={(e) => handleInputChange("domain", e.target.value)}
                                    required
                                    className={errors.domain ? "border-destructive" : ""}
                                    placeholder="e.g., Cloud Services, Data Analytics"
                                />
                                {errors.domain && <p className="text-sm text-destructive mt-1">{errors.domain}</p>}
                            </div>

                            <div>
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => handleInputChange("description", e.target.value)}
                                    required
                                    rows={3}
                                    className={errors.description ? "border-destructive" : ""}
                                    placeholder="Brief description of the partner company (10-1000 characters)"
                                />
                                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                    <span>{formData.description.length}/1000 characters</span>
                                    {errors.description && <span className="text-destructive">{errors.description}</span>}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="website">Website</Label>
                                <Input
                                    id="website"
                                    type="url"
                                    value={formData.website}
                                    onChange={(e) => handleInputChange("website", e.target.value)}
                                    className={errors.website ? "border-destructive" : ""}
                                    placeholder="https://example.com"
                                />
                                {errors.website && <p className="text-sm text-destructive mt-1">{errors.website}</p>}
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                    className={errors.email ? "border-destructive" : ""}
                                    placeholder="contact@company.com"
                                />
                                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    value={formData.phone}
                                    onChange={(e) => handleInputChange("phone", e.target.value)}
                                    className={errors.phone ? "border-destructive" : ""}
                                    placeholder="+1234567890"
                                />
                                {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                            </div>

                            {/* <div>
                <Label htmlFor="companySize">Company Size</Label>
                <Select value={formData.companySize} onValueChange={(value: any) => handleInputChange("companySize", value)}>
                  <SelectTrigger className={errors.companySize ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select company size" />
                  </SelectTrigger>
                  <SelectContent>
                    {companySizeOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.companySize && <p className="text-sm text-destructive mt-1">{errors.companySize}</p>}
              </div> */}

                            <div>
                                <Label htmlFor="founded">Founded Year</Label>
                                <Input
                                    id="founded"
                                    type="number"
                                    value={formData.founded}
                                    onChange={(e) => handleInputChange("founded", parseInt(e.target.value) || new Date().getFullYear())}
                                    className={errors.founded ? "border-destructive" : ""}
                                    min={1800}
                                    max={new Date().getFullYear()}
                                />
                                {errors.founded && <p className="text-sm text-destructive mt-1">{errors.founded}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Arrays */}
                    <div className="space-y-4">
                        <div>
                            <Label>Keywords</Label>
                            <div className="flex gap-2 mb-2">
                                <Input
                                    value={tempKeyword}
                                    onChange={(e) => setTempKeyword(e.target.value)}
                                    onKeyPress={(e) => handleKeyPress(e, 'keyword')}
                                    placeholder="Add keyword and press Enter"
                                />
                                <Button type="button" onClick={handleAddKeyword}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.keywords.map((keyword, index) => (
                                    <div key={index} className="bg-secondary px-2 py-1 rounded text-sm flex items-center gap-1">
                                        {keyword}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveKeyword(keyword)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                                {formData.keywords.length === 0 && (
                                    <p className="text-sm text-muted-foreground">No keywords added yet</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <Label>Services</Label>
                            <div className="flex gap-2 mb-2">
                                <Input
                                    value={tempService}
                                    onChange={(e) => setTempService(e.target.value)}
                                    onKeyPress={(e) => handleKeyPress(e, 'service')}
                                    placeholder="Add service and press Enter"
                                />
                                <Button type="button" onClick={handleAddService}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.services.map((service, index) => (
                                    <div key={index} className="bg-secondary px-2 py-1 rounded text-sm flex items-center gap-1">
                                        {service}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveService(service)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                                {formData.services.length === 0 && (
                                    <p className="text-sm text-muted-foreground">No services added yet</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <Label>Technologies</Label>
                            <div className="flex gap-2 mb-2">
                                <Input
                                    value={tempTech}
                                    onChange={(e) => setTempTech(e.target.value)}
                                    onKeyPress={(e) => handleKeyPress(e, 'tech')}
                                    placeholder="Add technology and press Enter"
                                />
                                <Button type="button" onClick={handleAddTechnology}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.technologies.map((tech, index) => (
                                    <div key={index} className="bg-secondary px-2 py-1 rounded text-sm flex items-center gap-1">
                                        {tech}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveTechnology(tech)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                                {formData.technologies.length === 0 && (
                                    <p className="text-sm text-muted-foreground">No technologies added yet</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <Label>Industry Focus</Label>
                            <div className="flex gap-2 mb-2">
                                <Input
                                    value={tempIndustry}
                                    onChange={(e) => setTempIndustry(e.target.value)}
                                    onKeyPress={(e) => handleKeyPress(e, 'industry')}
                                    placeholder="Add industry focus and press Enter"
                                />
                                <Button type="button" onClick={handleAddIndustry}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.industryFocus.map((industry, index) => (
                                    <div key={index} className="bg-secondary px-2 py-1 rounded text-sm flex items-center gap-1">
                                        {industry}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveIndustry(industry)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                                {formData.industryFocus.length === 0 && (
                                    <p className="text-sm text-muted-foreground">No industries added yet</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading || hasErrors}>
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Partner"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
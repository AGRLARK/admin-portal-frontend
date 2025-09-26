"use client"

import React, { useState, useCallback, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"

interface SearchBarProps {
  onSearch: (term: string) => void
  placeholder?: string
  className?: string
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder = "Search partners...",
  className = ""
}) => {
  const [inputValue, setInputValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  // Handle input changes
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    onSearch(value)
  }, [onSearch])

  // Clear search
  const handleClear = useCallback(() => {
    setInputValue("")
    onSearch("")
    inputRef.current?.focus()
  }, [onSearch])

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear()
    }
  }, [handleClear])

  // Focus on mount (optional)
  useEffect(() => {
    // Auto-focus can be annoying on mobile, so we'll skip it
    // inputRef.current?.focus()
  }, [])

  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 text-sm border border-input rounded-md bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        
        {inputValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
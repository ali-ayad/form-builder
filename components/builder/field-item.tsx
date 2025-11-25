"use client"

import type { FormField } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"

interface FieldItemProps {
  field: FormField
  isSelected: boolean
  onSelect: () => void
  onRemove: () => void
}

export function FieldItem({ field, isSelected, onSelect, onRemove }: FieldItemProps) {
  return (
    <div
      onClick={onSelect}
      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
        isSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <label className="text-sm font-medium text-foreground">{field.label || `Untitled ${field.type}`}</label>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="h-8 w-8 p-0"
        >
          <Trash2 className="w-4 h-4 text-destructive" />
        </Button>
      </div>

      {/* Field preview based on type */}
      {field.type === "text" && <Input placeholder={field.placeholder || "Enter text..."} disabled />}
      {field.type === "number" && <Input type="number" placeholder="Enter number..." disabled />}
      {field.type === "checkbox" && (
        <div className="flex items-center gap-2">
          <Checkbox disabled />
          <span className="text-sm text-muted-foreground">{field.placeholder || "Checkbox option"}</span>
        </div>
      )}

      {field.required && <p className="text-xs text-muted-foreground mt-2">Required field</p>}
    </div>
  )
}

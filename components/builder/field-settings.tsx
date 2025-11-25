"use client"

import type { FormField } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface FieldSettingsProps {
  field: FormField | null
  onUpdate: (field: FormField) => void
}

export function FieldSettings({ field, onUpdate }: FieldSettingsProps) {
  if (!field) {
    return (
      <div className="w-64 border-l border-border bg-card p-6 flex items-center justify-center text-muted-foreground">
        <p className="text-sm">Select a field to edit</p>
      </div>
    )
  }

  return (
    <div className="w-64 border-l border-border bg-card p-6 overflow-y-auto">
      <h2 className="text-lg font-semibold text-foreground mb-6">Field Settings</h2>

      <div className="space-y-6">
        {/* Label */}
        <div>
          <Label htmlFor="label" className="text-sm font-medium mb-2 block">
            Label
          </Label>
          <Input
            id="label"
            value={field.label}
            onChange={(e) => onUpdate({ ...field, label: e.target.value })}
            placeholder="Field label"
          />
        </div>

        {/* Placeholder */}
        <div>
          <Label htmlFor="placeholder" className="text-sm font-medium mb-2 block">
            Placeholder
          </Label>
          <Input
            id="placeholder"
            value={field.placeholder || ""}
            onChange={(e) => onUpdate({ ...field, placeholder: e.target.value })}
            placeholder="Placeholder text"
          />
        </div>

        {/* Required */}
        <div className="flex items-center gap-3">
          <Checkbox
            id="required"
            checked={field.required}
            onCheckedChange={(checked) => onUpdate({ ...field, required: checked as boolean })}
          />
          <Label htmlFor="required" className="text-sm font-medium cursor-pointer">
            Required
          </Label>
        </div>

        {/* Field Type Display */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Type</Label>
          <div className="text-sm text-muted-foreground px-3 py-2 bg-muted rounded">
            {field.type.charAt(0).toUpperCase() + field.type.slice(1)}
          </div>
        </div>
      </div>
    </div>
  )
}

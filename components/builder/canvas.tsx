"use client"

import type { FormField } from "@/lib/types"
import { FieldItem } from "./field-item"

interface CanvasProps {
  fields: FormField[]
  selectedFieldId: string | null
  onSelectField: (id: string) => void
  onRemoveField: (id: string) => void
}

export function Canvas({ fields, selectedFieldId, onSelectField, onRemoveField }: CanvasProps) {
  return (
    <div className="flex-1 bg-background p-12 overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        {fields.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-2">No fields added yet</p>
            <p className="text-sm">Click "Add Fields" on the left to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {fields.map((field) => (
              <FieldItem
                key={field.id}
                field={field}
                isSelected={selectedFieldId === field.id}
                onSelect={() => onSelectField(field.id)}
                onRemove={() => onRemoveField(field.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

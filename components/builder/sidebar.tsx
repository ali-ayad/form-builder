"use client"

import { Button } from "@/components/ui/button"
import type { FieldType } from "@/lib/types"
import { Plus } from "lucide-react"

interface SidebarProps {
  onAddField: (type: FieldType) => void
}

export function Sidebar({ onAddField }: SidebarProps) {
  const fieldTypes: { type: FieldType; label: string }[] = [
    { type: "text", label: "Text Input" },
    { type: "number", label: "Number Input" },
    { type: "checkbox", label: "Checkbox" },
  ]

  return (
    <div className="w-64 border-r border-border bg-card p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Add Fields</h2>
        <div className="space-y-2">
          {fieldTypes.map((field) => (
            <Button
              key={field.type}
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => onAddField(field.type)}
            >
              <Plus className="w-4 h-4 mr-2" />
              {field.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

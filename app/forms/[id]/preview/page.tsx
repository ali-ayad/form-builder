"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import type { FormField, Form } from "@/lib/types"
import { getFormById } from "@/lib/storage"

export default function FormPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params) // unwrap params
  const [form, setForm] = useState<Form | null>(null)
  const [values, setValues] = useState<Record<string, any>>({})
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loaded = getFormById(id)
    if (loaded) setForm(loaded)
    else setNotFound(true)
  }, [id])

  const handleChange = (fieldId: string, value: any) => {
    setValues({ ...values, [fieldId]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Preview submission:", values)
  }

  if (notFound) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Form not found</p>
      </main>
    )
  }

  if (!form) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading form...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <Link href={`/forms/${form.id}`}>
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to editor
          </Button>
        </Link>

        <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-foreground mb-2">{form.title}</h1>
          {form.description && (
            <p className="text-muted-foreground mb-8">{form.description}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {form.fields.map((field: FormField) => (
              <div key={field.id}>
                <Label htmlFor={field.id} className="text-base font-medium mb-2 block">
                  {field.label}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>

                {field.type === "text" && (
                  <Input
                    id={field.id}
                    placeholder={field.placeholder}
                    value={values[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    required={field.required}
                  />
                )}

                {field.type === "number" && (
                  <Input
                    id={field.id}
                    type="number"
                    placeholder={field.placeholder}
                    value={values[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    required={field.required}
                  />
                )}

                {field.type === "checkbox" && (
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={field.id}
                      checked={values[field.id] || false}
                      onCheckedChange={(checked) => handleChange(field.id, checked)}
                    />
                    <Label htmlFor={field.id} className="text-sm cursor-pointer font-normal">
                      {field.placeholder}
                    </Label>
                  </div>
                )}
              </div>
            ))}

            <Button type="submit" size="lg" className="w-full mt-8">
              Submit
            </Button>
          </form>
        </div>
      </div>
    </main>
  )
}

"use client"

import { use, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import type { Form } from "@/lib/types"
import { Check } from "lucide-react"
import { getFormById, saveResponse } from "@/lib/storage"

export default function SubmitFormPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params) // <-- unwrap params correctly

  const [form, setForm] = useState<Form | null>(null)
  const [values, setValues] = useState<Record<string, any>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formNotFound, setFormNotFound] = useState(false)

  useEffect(() => {
    const loaded = getFormById(id)
    if (loaded) setForm(loaded)
    else setFormNotFound(true)
  }, [id])

  const handleChange = (fieldId: string, value: any) => {
    setValues({ ...values, [fieldId]: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 800))

    saveResponse({
      id: crypto.randomUUID(),
      formId: form.id,
      data: values,
      submittedAt: new Date(),
    })

    console.log("Form submitted:", values)
    setSubmitted(true)
    setIsLoading(false)
  }

  if (formNotFound) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-12 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Form Not Found</h2>
          <p className="text-muted-foreground">This form doesn't exist or has been deleted.</p>
        </Card>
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

  if (submitted) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Thank you!</h2>
          <p className="text-muted-foreground mb-6">Your response has been recorded successfully.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false)
              setValues({})
            }}
          >
            Submit Another Response
          </Button>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-foreground mb-2">{form.title}</h1>
          {form.description && <p className="text-muted-foreground mb-8">{form.description}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            {form.fields.map((field) => (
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

            <Button type="submit" size="lg" className="w-full mt-8" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  )
}

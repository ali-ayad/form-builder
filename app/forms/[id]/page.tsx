"use client"

import { use } from "react"
import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/builder/sidebar"
import { Canvas } from "@/components/builder/canvas"
import { FieldSettings } from "@/components/builder/field-settings"
import type { FormField, FieldType, Form } from "@/lib/types"
import { ArrowLeft, Eye, Share2, BarChart3 } from "lucide-react"
import Link from "next/link"
import { getFormById, saveForms, getAllForms } from "@/lib/storage"

export default function FormBuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const [form, setForm] = useState<Form | null>(null)
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

const { id } = use(params)

  useEffect(() => {
    const loadedForm = getFormById(id)
    if (loadedForm) {
      setForm(loadedForm)
    } else {
      const newForm: Form = {
        id: id,
        title: "Untitled Form",
        description: "",
        fields: [],
        responses: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setForm(newForm)
      saveFormToStorage(newForm)
    }
    setIsLoading(false)
  }, [id])

  const saveFormToStorage = (updatedForm: Form) => {
    const forms = getAllForms()
    const index = forms.findIndex((f) => f.id === updatedForm.id)
    if (index >= 0) {
      forms[index] = updatedForm
    } else {
      forms.push(updatedForm)
    }
    saveForms(forms)
  }

  const handleAddField = (type: FieldType) => {
    if (!form) return
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} field`,
      required: false,
      placeholder: "",
    }
    const updatedForm = { ...form, fields: [...form.fields, newField], updatedAt: new Date() }
    setForm(updatedForm)
    setSelectedFieldId(newField.id)
    saveFormToStorage(updatedForm)
  }

  const handleRemoveField = (id: string) => {
    if (!form) return
    const updatedForm = { ...form, fields: form.fields.filter((field) => field.id !== id), updatedAt: new Date() }
    setForm(updatedForm)
    if (selectedFieldId === id) setSelectedFieldId(null)
    saveFormToStorage(updatedForm)
  }

  const handleUpdateField = (updatedField: FormField) => {
    if (!form) return
    const updatedForm = {
      ...form,
      fields: form.fields.map((field) => (field.id === updatedField.id ? updatedField : field)),
      updatedAt: new Date(),
    }
    setForm(updatedForm)
    saveFormToStorage(updatedForm)
  }

  if (isLoading || !form) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading form...</p>
      </main>
    )
  }

  const selectedField = form.fields.find((field) => field.id === selectedFieldId) || null
  const formUrl = typeof window !== "undefined" ? `${window.location.origin}/submit/${form.id}` : ""

  return (
    <main className="h-screen bg-background flex flex-col">
      {/* HEADER */}
      <div className="border-b border-border bg-card p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/forms">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            </Link>

            <div>
              <Input
                value={form.title}
                onChange={(e) => {
                  const updatedForm = { ...form, title: e.target.value, updatedAt: new Date() }
                  setForm(updatedForm)
                  saveFormToStorage(updatedForm)
                }}
                placeholder="Form title"
                className="text-xl font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0"
              />

              <Input
                value={form.description || ""}
                onChange={(e) => {
                  const updatedForm = { ...form, description: e.target.value, updatedAt: new Date() }
                  setForm(updatedForm)
                  saveFormToStorage(updatedForm)
                }}
                placeholder="Add description"
                className="text-sm bg-transparent border-none p-0 h-auto text-muted-foreground focus-visible:ring-0"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Link href={`/forms/${form.id}/preview`}>
              <Button variant="outline"><Eye className="w-4 h-4 mr-2" />Preview</Button>
            </Link>

            <Link href={`/forms/${form.id}/responses`}>
              <Button variant="outline"><BarChart3 className="w-4 h-4 mr-2" />Responses</Button>
            </Link>

            <Button onClick={() => saveFormToStorage(form)}>Save</Button>
          </div>
        </div>
      </div>

      {/* SHARE */}
      <div className="border-b border-border bg-muted/30 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-sm">
            <p className="text-muted-foreground mb-1">Share this form:</p>
            <div className="flex items-center gap-2">
              <code className="bg-background px-3 py-1 rounded text-sm border border-border">{formUrl}</code>
              <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(formUrl)}>
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* BUILDER */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onAddField={handleAddField} />
        <Canvas fields={form.fields} selectedFieldId={selectedFieldId} onSelectField={setSelectedFieldId} onRemoveField={handleRemoveField} />
        <FieldSettings field={selectedField} onUpdate={handleUpdateField} />
      </div>
    </main>
  )
}

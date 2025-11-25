"use client"
import { use } from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Trash } from "lucide-react"
import type { Form } from "@/lib/types"
import { getAllForms, saveForm, saveForms } from "@/lib/storage"

export default function FormsPage() {
  const [forms, setForms] = useState<Form[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedForms = getAllForms()
    setForms(storedForms)
    setIsLoading(false)
  }, [])



const handleCreateForm = () => {
  const newForm: Form = {
    id: crypto.randomUUID(),
    title: "New Form",
    description: "",
    fields: [],
    responses: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  saveForm(newForm)             // <-- Save single form, not whole array
  setForms([...forms, newForm]) // update UI list
}


  const handleDeleteForm = (id: string) => {
    const updated = forms.filter((f) => f.id !== id)
    setForms(updated)
    saveForms(updated)
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading forms...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">My Forms</h1>
            <p className="text-muted-foreground">Create and manage your forms</p>
          </div>
          <Button onClick={handleCreateForm} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Create Form
          </Button>
        </div>

        {forms.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No forms yet</p>
            <Button onClick={handleCreateForm}>Create your first form</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <Card key={form.id} className="relative p-6 group">
                {/* Delete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    handleDeleteForm(form.id)
                  }}
                  className="absolute top-3 right-3 p-2 rounded-md text-red-500 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash className="w-4 h-4" />
                </button>

                <Link href={`/forms/${form.id}`}>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {form.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {form.description || "No description"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {form.fields.length} fields
                  </p>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

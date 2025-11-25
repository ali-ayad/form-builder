"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Download, Trash2, Share2 } from "lucide-react"
import { useState, useEffect } from "react"
import type { FormResponse, Form, FormField } from "@/lib/types"
import { getFormById, getResponses, deleteResponse } from "@/lib/storage"

export default function FormResponsesPage({
  params,
}: {
  params: { id: string }
}) {
  const [form, setForm] = useState<Form | null>(null)
  const [responses, setResponses] = useState<FormResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadedForm = getFormById(params.id)
    if (loadedForm) {
      setForm(loadedForm)
      const loadedResponses = getResponses(params.id)
      setResponses(loadedResponses)
    }
    setIsLoading(false)
  }, [params.id])

  const formUrl = typeof window !== "undefined" ? `${window.location.origin}/submit/${params.id}` : ""

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(formUrl)
    alert("Form URL copied to clipboard!")
  }

  const handleDeleteResponse = (responseId: string) => {
    deleteResponse(responseId)
    setResponses(responses.filter((r) => r.id !== responseId))
  }

  const handleExport = () => {
    if (!form) return

    // Simple CSV export
    const headers = form.fields.map((f) => f.label).join(",")
    const rows = responses.map((r) =>
      form.fields
        .map((f) => {
          const value = r.data[f.id]
          return typeof value === "boolean" ? (value ? "Yes" : "No") : value || ""
        })
        .join(","),
    )

    const csv = [headers, ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${form.title}-responses.csv`
    a.click()
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (isLoading || !form) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading responses...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href={`/forms/${form.id}`}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Responses</h1>
              <p className="text-sm text-muted-foreground">
                {responses.length} response{responses.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleExport} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground mb-1">Share your form</p>
              <code className="text-sm text-muted-foreground bg-background px-2 py-1 rounded border border-border">
                {formUrl}
              </code>
            </div>
            <Button variant="outline" size="sm" onClick={handleCopyUrl}>
              <Share2 className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </Card>

        {responses.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No responses yet. Share your form to start collecting data.</p>
            <Button asChild>
              <Link href={`/submit/${form.id}`}>View Form</Link>
            </Button>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted">
                    <TableHead className="text-foreground font-semibold">Submitted</TableHead>
                    {form.fields.map((field: FormField) => (
                      <TableHead key={field.id} className="text-foreground font-semibold">
                        {field.label}
                      </TableHead>
                    ))}
                    <TableHead className="text-foreground font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {responses.map((response) => (
                    <TableRow key={response.id} className="border-border hover:bg-muted/50">
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(response.submittedAt)}
                      </TableCell>
                      {form.fields.map((field: FormField) => (
                        <TableCell key={field.id} className="text-sm text-foreground max-w-xs truncate">
                          {typeof response.data[field.id] === "boolean"
                            ? response.data[field.id]
                              ? "✓"
                              : "—"
                            : response.data[field.id] || "—"}
                        </TableCell>
                      ))}
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteResponse(response.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}
      </div>
    </main>
  )
}

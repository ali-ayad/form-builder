// Form field types and interfaces

export type FieldType = "text" | "number" | "checkbox"

export interface FormField {
  id: string
  type: FieldType
  label: string
  required: boolean
  placeholder?: string
}

export interface Form {
  id: string
  title: string
  description?: string
  fields: FormField[]
  createdAt: Date
  updatedAt: Date
}

export interface FormResponse {
  id: string
  formId: string
  data: Record<string, any>
  submittedAt: Date
}

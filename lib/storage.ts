// storage.ts
export const FORMS_STORAGE_KEY = "forms_data"
export const RESPONSES_STORAGE_KEY = "responses_data"

// -------------------- FORMS --------------------

// Get all forms
export function getAllForms() {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(FORMS_STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error reading forms from storage:", error)
    return []
  }
}

// Save all forms
export function saveForms(forms: any[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(forms))
  } catch (error) {
    console.error("Error saving forms to storage:", error)
  }
}

// Save a single form (update if exists, add if new)
export function saveForm(updatedForm: any) {
  const forms = getAllForms()
  const index = forms.findIndex((f: any) => f.id === updatedForm.id)

  if (index !== -1) {
    forms[index] = { ...forms[index], ...updatedForm } // merge safely
  } else {
    forms.push(updatedForm)
  }

  saveForms(forms)
}

// Get form by ID
export function getFormById(formId: string) {
  const forms = getAllForms()
  return forms.find((f: any) => f.id === formId) || null
}

// -------------------- RESPONSES --------------------

// Get responses for a form
export function getResponses(formId: string) {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(RESPONSES_STORAGE_KEY)
    const allResponses = data ? JSON.parse(data) : []
    return allResponses.filter((r: any) => r.formId === formId)
  } catch (error) {
    console.error("Error reading responses from storage:", error)
    return []
  }
}

// Save a response
export function saveResponse(response: any) {
  if (typeof window === "undefined") return
  try {
    const data = localStorage.getItem(RESPONSES_STORAGE_KEY)
    const allResponses = data ? JSON.parse(data) : []
    allResponses.push(response)
    localStorage.setItem(RESPONSES_STORAGE_KEY, JSON.stringify(allResponses))
  } catch (error) {
    console.error("Error saving response to storage:", error)
  }
}

// Delete a response
export function deleteResponse(responseId: string) {
  if (typeof window === "undefined") return
  try {
    const data = localStorage.getItem(RESPONSES_STORAGE_KEY)
    const allResponses = data ? JSON.parse(data) : []
    const filtered = allResponses.filter((r: any) => r.id !== responseId)
    localStorage.setItem(RESPONSES_STORAGE_KEY, JSON.stringify(filtered))
  } catch (error) {
    console.error("Error deleting response from storage:", error)
  }
}

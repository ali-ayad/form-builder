import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center">
      <div className="text-center max-w-md mx-auto px-6">
        <h1 className="text-4xl font-bold text-foreground mb-4">Form Builder</h1>
        <p className="text-muted-foreground mb-8">
          Create beautiful forms with an intuitive drag-free builder. Add fields, customize settings, and share with
          your audience.
        </p>
        <Link href="/forms">
          <Button size="lg">Get Started</Button>
        </Link>
      </div>
    </main>
  )
}

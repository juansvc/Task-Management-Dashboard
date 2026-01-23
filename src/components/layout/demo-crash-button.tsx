import { useState } from 'react'
import { Bug } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DemoCrashButton() {
  const [shouldCrash, setShouldCrash] = useState(false)

  if (shouldCrash) {
    throw new Error('Demo Error: Testing Error Boundary!')
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShouldCrash(true)}
        className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
        title="Click to test Error Boundary"
      >
        <Bug className="h-4 w-4" />
        <span className="hidden sm:inline">Test Crash</span>
      </Button>
    </div>
  )
}

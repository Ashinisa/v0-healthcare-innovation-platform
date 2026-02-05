import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, AlertCircle, ArrowLeft, RefreshCw } from "lucide-react"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">HealthInnovate</span>
          </Link>
        </div>

        <Card className="border-border shadow-lg text-center">
          <CardHeader className="space-y-4 pb-4">
            <div className="mx-auto h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <CardTitle className="text-2xl font-bold">Something went wrong</CardTitle>
            <CardDescription className="text-base">
              We encountered an error during authentication
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {params?.error && (
              <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                <p className="text-sm text-destructive font-mono">
                  Error: {params.error}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <Button asChild className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/auth/login">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try again
                </Link>
              </Button>
              <Button variant="ghost" asChild className="w-full">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to home
                </Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              If this problem persists, please{" "}
              <Link href="/contact" className="text-primary hover:text-primary/80">
                contact support
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

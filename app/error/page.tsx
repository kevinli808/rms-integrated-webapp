// Next.js version of ErrorPage
'use client';
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";

export default function ErrorPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-[#d4e5e0] flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AlertCircle className="w-16 h-16 text-red-500" />
          </div>
          <CardTitle className="text-2xl">Page Not Found</CardTitle>
          <CardDescription>
            The page you're looking for doesn't exist or has been moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={() => router.push("/homepage")}
            className="w-full bg-[#90b8ad] hover:bg-[#7ca89d] gap-2"
          >
            <Home className="w-4 h-4" />
            Go to Dashboard
          </Button>
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="w-full gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

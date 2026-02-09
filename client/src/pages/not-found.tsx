import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/ui/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-4 shadow-xl border-none">
          <CardContent className="pt-6">
            <div className="flex mb-4 gap-2 text-red-500 font-bold items-center justify-center">
              <AlertCircle className="h-8 w-8" />
              <h1 className="text-2xl">404 Page Not Found</h1>
            </div>

            <p className="mt-4 text-center text-gray-600 mb-8">
              Oops! It seems like the page you are looking for does not exist.
            </p>
            
            <div className="flex justify-center">
              <Link href="/">
                <Button className="rounded-full px-8">
                  Return Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

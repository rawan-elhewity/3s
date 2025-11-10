import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiService } from "@/lib/api";

const ApiTest = () => {
  const [results, setResults] = useState<any>({});
  const [loading, setLoading] = useState<string>("");

  const testBlogPosts = async () => {
    setLoading("blog");
    try {
      const response = await apiService.getBlogPosts();
      setResults(prev => ({ ...prev, blog: response }));
    } catch (error) {
      setResults(prev => ({ ...prev, blog: { error: error.message } }));
    }
    setLoading("");
  };

  const testContact = async () => {
    setLoading("contact");
    try {
      const response = await apiService.submitContact({
        name: "اختبار",
        email: "test@example.com",
        message: "رسالة اختبار"
      });
      setResults(prev => ({ ...prev, contact: response }));
    } catch (error) {
      setResults(prev => ({ ...prev, contact: { error: error.message } }));
    }
    setLoading("");
  };

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <h1 className="text-3xl font-bold mb-8">اختبار الاتصال بالـ Backend</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>اختبار Blog Posts API</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={testBlogPosts} 
              disabled={loading === "blog"}
              className="mb-4"
            >
              {loading === "blog" ? "جاري الاختبار..." : "اختبار Blog Posts"}
            </Button>
            {results.blog && (
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-64">
                {JSON.stringify(results.blog, null, 2)}
              </pre>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>اختبار Contact API</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={testContact} 
              disabled={loading === "contact"}
              className="mb-4"
            >
              {loading === "contact" ? "جاري الاختبار..." : "اختبار Contact"}
            </Button>
            {results.contact && (
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-64">
                {JSON.stringify(results.contact, null, 2)}
              </pre>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>معلومات الاتصال</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>Frontend URL:</strong> http://localhost:3001</p>
            <p><strong>Backend URL:</strong> http://localhost:8080</p>
            <p><strong>API Base URL:</strong> {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApiTest;
// Next.js version of Reports
'use client';
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { isAuthenticated } from "../utils/api";
import { FileText, Download, Calendar, Filter } from "lucide-react";

export default function Reports() {
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/landing");
    }
  }, [router]);
  const reportTypes = [
    {
      title: "Daily Summary",
      description: "Comprehensive daily operational report",
      icon: <FileText className="w-5 h-5 text-[#90b8ad]" />,
    },
    {
      title: "Weekly Analysis",
      description: "Weekly performance and trend analysis",
      icon: <Calendar className="w-5 h-5 text-[#90b8ad]" />,
    },
    {
      title: "Monthly Overview",
      description: "Complete monthly operational overview",
      icon: <FileText className="w-5 h-5 text-[#90b8ad]" />,
    },
    {
      title: "Custom Report",
      description: "Generate custom reports with specific filters",
      icon: <Filter className="w-5 h-5 text-[#90b8ad]" />,
    },
  ];
  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">Reports</h1>
          <p className="text-gray-600 mt-2">Generate and view system reports</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportTypes.map((report) => (
            <Card key={report.title}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {report.icon}
                    <CardTitle className="text-base">{report.title}</CardTitle>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Generate
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{report.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Daily Summary - 2026-03-20", date: "Today", size: "245 KB" },
                { name: "Daily Summary - 2026-03-19", date: "Yesterday", size: "238 KB" },
                { name: "Weekly Analysis - Week 12", date: "2026-03-17", size: "512 KB" },
                { name: "Monthly Overview - February", date: "2026-03-01", size: "1.2 MB" },
              ].map((report) => (
                <div
                  key={report.name}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-sm">{report.name}</p>
                      <p className="text-xs text-gray-500">{report.date} • {report.size}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

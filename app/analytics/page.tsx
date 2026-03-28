// Next.js version of Analytics
'use client';
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { isAuthenticated } from "../utils/api";
import { BarChart3, LineChart, PieChart, TrendingUp } from "lucide-react";

export default function Analytics() {
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/landing");
    }
  }, [router]);
  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">Analytics</h1>
          <p className="text-gray-600 mt-2">Advanced analytics and historical data visualization</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <LineChart className="w-5 h-5 text-[#90b8ad]" />
                <CardTitle className="text-base">Time Series</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Analyze sensor trends over time with interactive charts
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#90b8ad]" />
                <CardTitle className="text-base">Comparisons</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Compare performance across different time periods
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#90b8ad]" />
                <CardTitle className="text-base">Forecasting</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Predictive analytics for maintenance planning
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-[#90b8ad]" />
                <CardTitle className="text-base">Distribution</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                View operational status distribution and patterns
              </CardDescription>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Advanced analytics features are currently in development. This section will include:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-gray-600">
              <li>Historical data trends and patterns</li>
              <li>Customizable date range selection</li>
              <li>Export capabilities for reports</li>
              <li>Anomaly detection and alerts</li>
              <li>Performance metrics and KPIs</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

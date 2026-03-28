// Next.js version of Lightgate
'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { isAuthenticated } from "../utils/api";
import { Lightbulb, Power, Activity, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function Lightgate() {
  const router = useRouter();
  const [status, setStatus] = useState<"ON" | "OFF">("ON");
  const [operationalTime, setOperationalTime] = useState(0);
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/landing");
      return;
    }
    const interval = setInterval(() => {
      setOperationalTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [router]);
  const performanceData = [
    { time: "00:00", intensity: 85, efficiency: 92 },
    { time: "04:00", intensity: 88, efficiency: 90 },
    { time: "08:00", intensity: 92, efficiency: 95 },
    { time: "12:00", intensity: 95, efficiency: 94 },
    { time: "16:00", intensity: 90, efficiency: 93 },
    { time: "20:00", intensity: 87, efficiency: 91 },
  ];
  const dailyActivityData = [
    { day: "Mon", activations: 45 },
    { day: "Tue", activations: 52 },
    { day: "Wed", activations: 48 },
    { day: "Thu", activations: 61 },
    { day: "Fri", activations: 55 },
    { day: "Sat", activations: 38 },
    { day: "Sun", activations: 42 },
  ];
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  const toggleStatus = () => {
    setStatus(status === "ON" ? "OFF" : "ON");
  };
  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800 flex items-center gap-3">
              <Lightbulb className="w-8 h-8 text-[#e8a84d]" />
              Lightgate Monitoring
            </h1>
            <p className="text-gray-600 mt-2">Real-time lightgate sensor monitoring and control</p>
          </div>
          <Badge
            variant={status === "ON" ? "default" : "secondary"}
            className={`text-lg px-4 py-2 ${status === "ON" ? "bg-green-600" : "bg-gray-500"}`}
          >
            {status}
          </Badge>
        </div>
        {/* Status Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Power className="w-4 h-4" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-[#6b9c97]">{status}</p>
              <p className="text-xs text-gray-500 mt-1">Last checked: Just now</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Operational Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{formatTime(operationalTime)}</p>
              <p className="text-xs text-gray-500 mt-1">Today's runtime</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Light Intensity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">92%</p>
              <Progress value={92} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Efficiency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">94.5%</p>
              <p className="text-xs text-green-600 mt-1">↑ 2.3% from yesterday</p>
            </CardContent>
          </Card>
        </div>
        {/* Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Control Panel</CardTitle>
            <CardDescription>Manage lightgate operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={toggleStatus}
                className={status === "ON" ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}
              >
                <Power className="w-4 h-4 mr-2" />
                Turn {status === "ON" ? "OFF" : "ON"}
              </Button>
              <Button variant="outline">
                <Activity className="w-4 h-4 mr-2" />
                Run Diagnostics
              </Button>
              <Button variant="outline">
                Reset Counters
              </Button>
            </div>
          </CardContent>
        </Card>
        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics (24 Hours)</CardTitle>
            <CardDescription>Light intensity and efficiency over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="intensity" stroke="#e8a84d" strokeWidth={2} name="Intensity %" />
                <Line type="monotone" dataKey="efficiency" stroke="#90b8ad" strokeWidth={2} name="Efficiency %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        {/* Activity Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Number of activations per day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={dailyActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="activations" stroke="#90b8ad" fill="#90b8ad" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>System Alerts</CardTitle>
              <CardDescription>Recent notifications and warnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-md">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">System Operating Normally</p>
                    <p className="text-xs text-gray-500">All parameters within acceptable range</p>
                    <p className="text-xs text-gray-400 mt-1">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-md">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Scheduled Maintenance Due</p>
                    <p className="text-xs text-gray-500">Next maintenance in 3 days</p>
                    <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-md">
                  <Activity className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Efficiency Improved</p>
                    <p className="text-xs text-gray-500">2.3% increase from previous day</p>
                    <p className="text-xs text-gray-400 mt-1">3 hours ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

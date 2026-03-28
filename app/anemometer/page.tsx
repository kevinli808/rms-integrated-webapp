// Next.js version of Anemometer
'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { isAuthenticated } from "../utils/api";
import { Wind, Power, Zap, Gauge, AlertCircle, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function Anemometer() {
  const router = useRouter();
  const [status, setStatus] = useState<"ON" | "OFF">("ON");
  const [windSpeed, setWindSpeed] = useState(0);
  const [powerOutput, setPowerOutput] = useState(0);
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/landing");
      return;
    }
    const interval = setInterval(() => {
      const baseSpeed = 12;
      const variation = Math.random() * 8 - 4;
      const newSpeed = Math.max(0, baseSpeed + variation);
      setWindSpeed(parseFloat(newSpeed.toFixed(1)));
      const power = Math.pow(newSpeed / 15, 3) * 100;
      setPowerOutput(parseFloat(Math.min(100, power).toFixed(1)));
    }, 2000);
    return () => clearInterval(interval);
  }, [router]);
  const windSpeedData = [
    { time: "00:00", speed: 10.2, direction: 180 },
    { time: "04:00", speed: 12.5, direction: 175 },
    { time: "08:00", speed: 15.8, direction: 165 },
    { time: "12:00", speed: 18.3, direction: 170 },
    { time: "16:00", speed: 16.1, direction: 185 },
    { time: "20:00", speed: 13.4, direction: 190 },
  ];
  const powerGenerationData = [
    { hour: "00-04", power: 45 },
    { hour: "04-08", power: 62 },
    { hour: "08-12", power: 85 },
    { hour: "12-16", power: 78 },
    { hour: "16-20", power: 68 },
    { hour: "20-24", power: 52 },
  ];
  const toggleStatus = () => {
    setStatus(status === "ON" ? "OFF" : "ON");
  };
  const getWindCategory = (speed: number) => {
    if (speed < 5) return "Calm";
    if (speed < 12) return "Moderate";
    if (speed < 20) return "Strong";
    return "Very Strong";
  };
  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800 flex items-center gap-3">
              <Wind className="w-8 h-8 text-[#90b8ad]" />
              Anemometer Monitoring
            </h1>
            <p className="text-gray-600 mt-2">Wind turbine and anemometer real-time data</p>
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
                <Wind className="w-4 h-4" />
                Wind Speed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{windSpeed} m/s</p>
              <p className="text-xs text-gray-500 mt-1">{getWindCategory(windSpeed)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Power Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{powerOutput}%</p>
              <Progress value={powerOutput} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                RPM
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{Math.round(windSpeed * 8.5)}</p>
              <p className="text-xs text-gray-500 mt-1">Rotations per minute</p>
            </CardContent>
          </Card>
        </div>
        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Wind Direction</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-4">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1 h-12 bg-[#90b8ad] rounded-full transform -rotate-45 origin-bottom"></div>
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 text-xs font-semibold">N</div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 text-xs font-semibold">S</div>
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 text-xs font-semibold">W</div>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 text-xs font-semibold">E</div>
                </div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-2">185° (South)</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Daily Energy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Generated</span>
                  <span className="font-semibold">145.3 kWh</span>
                </div>
                <Progress value={72} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Target</span>
                  <span className="font-semibold">200 kWh</span>
                </div>
                <Progress value={100} className="h-2 bg-gray-200" />
              </div>
              <p className="text-xs text-green-600 flex items-center gap-1 pt-2">
                <TrendingUp className="w-3 h-3" />
                12% above yesterday
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Operational Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Uptime Today</span>
                <span className="text-sm font-semibold">23h 45m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Wind Speed</span>
                <span className="text-sm font-semibold">14.2 m/s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Peak Output</span>
                <span className="text-sm font-semibold">98.7%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Efficiency</span>
                <span className="text-sm font-semibold text-green-600">96.2%</span>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Control Panel</CardTitle>
            <CardDescription>Manage wind turbine operations</CardDescription>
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
                <Gauge className="w-4 h-4 mr-2" />
                Calibrate Sensors
              </Button>
              <Button variant="outline">
                Emergency Stop
              </Button>
            </div>
          </CardContent>
        </Card>
        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Wind Speed Trend (24 Hours)</CardTitle>
              <CardDescription>Historical wind speed measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={windSpeedData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis label={{ value: 'm/s', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="speed" stroke="#90b8ad" strokeWidth={2} name="Wind Speed (m/s)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Power Generation (Today)</CardTitle>
              <CardDescription>Average power output by time period</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={powerGenerationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="power" fill="#90b8ad" name="Power Output %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Recent notifications and warnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-md">
                <Wind className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Optimal Wind Conditions</p>
                  <p className="text-xs text-gray-500">Wind speed in optimal range for power generation</p>
                  <p className="text-xs text-gray-400 mt-1">5 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Power Output Increased</p>
                  <p className="text-xs text-gray-500">12% improvement over yesterday's average</p>
                  <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-md">
                <AlertCircle className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Routine Check Completed</p>
                  <p className="text-xs text-gray-500">All systems functioning normally</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Next.js version of Other
'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { isAuthenticated } from "../utils/api";
import { Waves, Gauge, CloudRain, Sun, RadioTower, Battery, Wifi, AlertCircle, CheckCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function Other() {
  const router = useRouter();
  const [solarPanel, setSolarPanel] = useState({ status: "ACTIVE", output: 78 });
  const [pressureSensor, setPressureSensor] = useState({ value: 1013.2, status: "NORMAL" });
  const [rainGauge, setRainGauge] = useState({ value: 0.0, status: "DRY" });
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/landing");
      return;
    }
    const interval = setInterval(() => {
      setSolarPanel(prev => ({ ...prev, output: Math.max(0, Math.min(100, prev.output + (Math.random() - 0.5) * 5)) }));
      setPressureSensor(prev => ({ ...prev, value: 1013 + Math.random() * 4 }));
    }, 3000);
    return () => clearInterval(interval);
  }, [router]);
  const pressureData = [
    { time: "00:00", pressure: 1012.5 },
    { time: "04:00", pressure: 1013.2 },
    { time: "08:00", pressure: 1014.8 },
    { time: "12:00", pressure: 1015.1 },
    { time: "16:00", pressure: 1013.9 },
    { time: "20:00", pressure: 1012.8 },
  ];
  const uvIndexData = [
    { time: "06:00", uv: 0 },
    { time: "09:00", uv: 3 },
    { time: "12:00", uv: 8 },
    { time: "15:00", uv: 6 },
    { time: "18:00", uv: 2 },
    { time: "21:00", uv: 0 },
  ];
  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">Other Sensors</h1>
          <p className="text-gray-600 mt-2">Environmental and auxiliary sensor monitoring</p>
        </div>
        {/* Quick Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Sun className="w-4 h-4" />
                Solar Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{solarPanel.output.toFixed(1)}%</p>
              <Badge className="mt-2 bg-green-600">ACTIVE</Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Air Pressure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{pressureSensor.value.toFixed(1)} hPa</p>
              <p className="text-xs text-gray-500 mt-2">{pressureSensor.status}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <CloudRain className="w-4 h-4" />
                Rainfall
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-gray-800">{rainGauge.value} mm</p>
              <p className="text-xs text-gray-500 mt-2">Today's total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <RadioTower className="w-4 h-4" />
                Network Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-green-600">ONLINE</p>
              <div className="flex items-center gap-2 mt-2">
                <Wifi className="w-4 h-4 text-green-600" />
                <span className="text-xs text-gray-500">Signal: Excellent</span>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Tabbed Sensor Details */}
        <Tabs defaultValue="environmental" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="environmental">Environmental</TabsTrigger>
            <TabsTrigger value="power">Power Systems</TabsTrigger>
            <TabsTrigger value="communication">Communication</TabsTrigger>
          </TabsList>
          <TabsContent value="environmental" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Atmospheric Pressure (24h)</CardTitle>
                  <CardDescription>Barometric pressure trend</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={pressureData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis domain={[1010, 1020]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="pressure" stroke="#90b8ad" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>UV Index (Today)</CardTitle>
                  <CardDescription>UV radiation levels throughout the day</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={uvIndexData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis domain={[0, 12]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="uv" stroke="#e8a84d" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Environmental Sensors Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Pressure Sensor", status: "ONLINE", value: `${pressureSensor.value.toFixed(1)} hPa`, icon: Gauge },
                    { name: "Rain Gauge", status: "ONLINE", value: `${rainGauge.value} mm`, icon: CloudRain },
                    { name: "UV Sensor", status: "ONLINE", value: "UV Index: 5", icon: Sun },
                    { name: "Soil Moisture", status: "ONLINE", value: "42%", icon: Waves },
                  ].map((sensor) => (
                    <div key={sensor.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center gap-3">
                        <sensor.icon className="w-5 h-5 text-[#90b8ad]" />
                        <div>
                          <p className="font-medium text-sm">{sensor.name}</p>
                          <p className="text-xs text-gray-500">{sensor.value}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-600">{sensor.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="power" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sun className="w-5 h-5 text-[#e8a84d]" />
                    Solar Panel
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Output</span>
                    <span className="font-semibold">{solarPanel.output.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Voltage</span>
                    <span className="font-semibold">24.3 V</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Current</span>
                    <span className="font-semibold">8.5 A</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Today's Energy</span>
                    <span className="font-semibold">5.2 kWh</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Battery className="w-5 h-5 text-green-600" />
                    Battery Bank
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Charge Level</span>
                    <span className="font-semibold">87%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Voltage</span>
                    <span className="font-semibold">48.2 V</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Temperature</span>
                    <span className="font-semibold">24.5°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Health</span>
                    <span className="font-semibold text-green-600">Good</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <RadioTower className="w-5 h-5 text-[#90b8ad]" />
                    Backup Generator
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <Badge variant="secondary">STANDBY</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Fuel Level</span>
                    <span className="font-semibold">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Last Run</span>
                    <span className="font-semibold">2 days ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Next Test</span>
                    <span className="font-semibold">5 days</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="communication" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Network Status</CardTitle>
                  <CardDescription>Communication system health</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                    <div className="flex items-center gap-3">
                      <Wifi className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-sm">Primary Network</p>
                        <p className="text-xs text-gray-500">Signal: -45 dBm (Excellent)</p>
                      </div>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                    <div className="flex items-center gap-3">
                      <RadioTower className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-sm">Cellular Backup</p>
                        <p className="text-xs text-gray-500">4G LTE - 4 bars</p>
                      </div>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center gap-3">
                      <RadioTower className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-sm">Satellite Link</p>
                        <p className="text-xs text-gray-500">Standby mode</p>
                      </div>
                    </div>
                    <Badge variant="secondary">STANDBY</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Data Transmission</CardTitle>
                  <CardDescription>Last 24 hours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Packets Sent</span>
                    <span className="font-semibold">1,243,567</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Packets Received</span>
                    <span className="font-semibold">1,243,491</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Packet Loss</span>
                    <span className="font-semibold text-green-600">0.006%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Average Latency</span>
                    <span className="font-semibold">23 ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Uptime</span>
                    <span className="font-semibold">99.98%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-md">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">All Systems Operational</p>
                      <p className="text-xs text-gray-500">All sensors reporting normally</p>
                      <p className="text-xs text-gray-400 mt-1">Just now</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                    <Battery className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Battery Charging</p>
                      <p className="text-xs text-gray-500">Solar panel at optimal output</p>
                      <p className="text-xs text-gray-400 mt-1">15 minutes ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

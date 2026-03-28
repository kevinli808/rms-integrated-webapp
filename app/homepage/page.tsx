// Next.js version of Homepage
'use client';
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { CheckCircle2, Clock, Lightbulb, Wind, Thermometer, Droplets } from "lucide-react";
import { getSensorData, isAuthenticated, type SensorData } from "../utils/api";
import { StatusPanel } from "../components/dashboard/status-panel";
import { DevicePanel } from "../components/dashboard/device-panel";
import { ConditionPanel } from "../components/dashboard/condition-panel";
import { SensorPanel } from "../components/dashboard/sensor-panel";
import { GraphPanel } from "../components/dashboard/graph-panel";

export default function Homepage() {
  const router = useRouter();
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      router.push("/landing");
      return;
    }
    // Fetch initial sensor data
    fetchSensorData();
    // Set up polling for real-time updates (every 5 seconds)
    const interval = setInterval(fetchSensorData, 5000);
    return () => clearInterval(interval);
  }, [router]);

  const fetchSensorData = async () => {
    try {
      const data = await getSensorData();
      setSensorData(data);
    } catch (error) {
      console.error("Error fetching sensor data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !sensorData) {
    return (
      <div className="min-h-screen bg-[#d4e5e0] flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#d4e5e0] p-6">
      <div className="max-w-350 mx-auto space-y-6">
        {/* Top Row: Status, Device States, Condition */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Status Panel */}
          <StatusPanel
            serverStatus={sensorData.server.status}
            lastUpdate={sensorData.lastUpdate}
          />
          {/* Lightgate Panel */}
          <DevicePanel
            icon={<Lightbulb className="w-8 h-8 text-[#e8a84d]" />}
            title="Lightgate"
            status={sensorData.lightgate.status}
          />
          {/* Anemometer Panel */}
          <DevicePanel
            icon={<Wind className="w-8 h-8 text-[#90b8ad]" />}
            title="Anemometer"
            status={sensorData.anemometer.status}
          />
          {/* Condition Panel */}
          <ConditionPanel
            lightgate={sensorData.lightgate.status}
            anemometer={sensorData.anemometer.status}
            temperature={sensorData.temperature.acceptable}
            humidity={sensorData.humidity.acceptable}
          />
        </div>
        {/* Second Row: Temperature and Humidity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SensorPanel
            icon={<Thermometer className="w-8 h-8 text-[#e8a84d]" />}
            title="Temperature"
            value={`${sensorData.temperature.value}${sensorData.temperature.unit}`}
          />
          <SensorPanel
            icon={<Droplets className="w-8 h-8 text-[#6ba3c4]" />}
            title="Humidity"
            value={`${sensorData.humidity.value}${sensorData.humidity.unit}`}
          />
        </div>
        {/* Graphs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GraphPanel title="GRAPH" graphId="1" />
          <GraphPanel title="GRAPH" graphId="2" />
          <GraphPanel title="GRAPH" graphId="3" />
          <GraphPanel title="GRAPH" graphId="4" />
        </div>
      </div>
    </div>
  );
}

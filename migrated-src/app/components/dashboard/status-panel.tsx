import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

interface StatusPanelProps {
  serverStatus: "UP" | "DOWN";
  lastUpdate: string;
}

export function StatusPanel({ serverStatus, lastUpdate }: StatusPanelProps) {
  return (
    <Card className="bg-white shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-[#718a8d] text-base">Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          {serverStatus === "UP" ? (
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          ) : (
            <XCircle className="w-10 h-10 text-red-600" />
          )}
          <div>
            <p className="text-sm text-gray-500">Server</p>
            <p className="text-xl font-semibold text-[#6b9c97]">{serverStatus}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="w-8 h-8 text-[#718a8d] mt-1" />
          <div>
            <p className="text-sm text-gray-500">Last Update</p>
            <p className="text-sm font-medium text-gray-700">{lastUpdate}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

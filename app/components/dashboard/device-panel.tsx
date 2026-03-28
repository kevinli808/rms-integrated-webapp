import { Card, CardContent } from "../ui/card";

interface DevicePanelProps {
  icon: React.ReactNode;
  title: string;
  status: "ON" | "OFF";
}

export function DevicePanel({ icon, title, status }: DevicePanelProps) {
  return (
    <Card className="bg-white shadow-md">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          {icon}
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-semibold text-[#6b9c97]">{status}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

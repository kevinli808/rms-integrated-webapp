import { Card, CardContent } from "../ui/card";

interface SensorPanelProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

export function SensorPanel({ icon, title, value }: SensorPanelProps) {
  return (
    <Card className="bg-white shadow-md">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          {icon}
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-3xl font-semibold text-gray-800">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

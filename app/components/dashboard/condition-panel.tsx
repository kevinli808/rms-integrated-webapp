import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface ConditionPanelProps {
  lightgate: "ON" | "OFF";
  anemometer: "ON" | "OFF";
  temperature: boolean;
  humidity: boolean;
}

export function ConditionPanel({ lightgate, anemometer, temperature, humidity }: ConditionPanelProps) {
  const conditions = [
    { label: "Lightgate", value: lightgate },
    { label: "Anemometer", value: anemometer },
    { label: "Temperature", value: temperature ? "ACCEPTABLE" : "WARNING" },
    { label: "Humidity", value: humidity ? "ACCEPTABLE" : "WARNING" },
  ];

  return (
    <Card className="bg-white shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-[#718a8d] text-base">Condition</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {conditions.map((condition) => (
            <div key={condition.label} className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{condition.label}</span>
              <span className="text-sm font-semibold text-[#6b9c97]">{condition.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

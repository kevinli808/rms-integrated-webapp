import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface GraphPanelProps {
  title: string;
  graphId: string;
}

export function GraphPanel({ title, graphId }: GraphPanelProps) {
  return (
    <Card className="bg-white shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-[#718a8d] text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-48 bg-gray-50 rounded-md flex items-center justify-center border border-gray-200">
          <p className="text-gray-400 text-sm">Graph visualization placeholder #{graphId}</p>
        </div>
      </CardContent>
    </Card>
  );
}

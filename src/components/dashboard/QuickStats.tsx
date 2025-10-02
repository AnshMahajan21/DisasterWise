import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type QuickStatsProps = {
  completedCount: number;
  totalCount: number;
};

export default function QuickStats({ completedCount, totalCount }: QuickStatsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Quick Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 dark:text-gray-300">
          You have completed{" "}
          <span className="font-bold text-primary">{completedCount}/{totalCount}</span>{" "}
          preparedness modules.
        </p>
      </CardContent>
    </Card>
  );
}

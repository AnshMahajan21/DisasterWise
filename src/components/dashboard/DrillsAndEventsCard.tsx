import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from 'lucide-react';

export default function DrillsAndEventsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Calendar className="text-purple-500" />
            Upcoming Drills/Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-500 dark:text-gray-400">No upcoming drills or events.</p>
      </CardContent>
    </Card>
  );
}

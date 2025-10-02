import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from 'lucide-react';

const tips = [
    "During an earthquake, drop, cover, and hold on.",
    "Never drive through flooded roads. Turn around, don't drown.",
    "During a heatwave, drink plenty of water even if you don't feel thirsty.",
    "Have a designated family meeting point in case you get separated.",
    "Keep a 'Go-Bag' with essentials ready for any emergency."
];


export function QuickTips() {
    // In a real app, this could be randomized or fetched from an API
    const tip = tips[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Lightbulb className="text-yellow-500" />
            Emergency Quick Tip
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 dark:text-gray-300">{tip}</p>
      </CardContent>
    </Card>
  );
}

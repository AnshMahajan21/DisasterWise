import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function ResourcesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <FileText className="text-green-500" />
            Resources
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-blue-600 dark:text-blue-400">
            <li><Link href="#" className="hover:underline">PDF Guides</Link></li>
            <li><Link href="#" className="hover:underline">Video Tutorials</Link></li>
            <li><Link href="#" className="hover:underline">Infographics</Link></li>
        </ul>
      </CardContent>
    </Card>
  );
}

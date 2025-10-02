import { resources } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Emergency Resources | Disaster wise',
};

export default function ResourcesPage() {
  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'Government':
        return 'default';
      case 'Medical':
        return 'destructive';
      case 'Shelter':
        return 'secondary';
      case 'Info':
        return 'outline';
      default:
        return 'default';
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="bg-green-50 dark:bg-green-900/20">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline"><span className="text-destructive">Emergency</span> Resource Directory</CardTitle>
          <CardDescription className="text-green-800 dark:text-green-200">
            A quick-access list of important contacts and organizations for emergency situations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg bg-background/50">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">Organization</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact Information</TableHead>
                  <TableHead className="text-right">Website/Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resources.map((resource) => (
                  <TableRow key={resource.name}>
                    <TableCell className="font-medium">{resource.name}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(resource.type) as any}>{resource.type}</Badge>
                    </TableCell>
                    <TableCell>{resource.contact}</TableCell>
                    <TableCell className="text-right">{resource.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import AlertForm from "./AlertForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Megaphone } from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | SafeCamp Bharat",
};

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
             <div className='flex items-center gap-4'>
                <Megaphone className="w-10 h-10 text-primary" />
                <div>
                    <CardTitle className='text-3xl font-headline'>Admin Dashboard</CardTitle>
                    <CardDescription>Send notifications to all students.</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <AlertForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

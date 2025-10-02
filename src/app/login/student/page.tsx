import { AuthForm } from '../AuthForm';

export const metadata = {
  title: 'Student Login | Disaster wise',
};

export default function StudentLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/10">
      <div className="w-full max-w-md">
        <AuthForm userType="student" />
      </div>
    </div>
  );
}

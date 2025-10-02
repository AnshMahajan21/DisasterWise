import { AuthForm } from '../../login/AuthForm';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata = {
  title: 'Student Registration | SafeCamp Bharat',
};

export default function StudentRegisterPage() {
    const bgImage = PlaceHolderImages.find((img) => img.id === 'login-background');
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4">
       {bgImage && (
         <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            data-ai-hint={bgImage.imageHint}
            quality={80}
            fill
            className="object-cover -z-10 opacity-20"
          />
      )}
      <div className="w-full max-w-md">
        <AuthForm userType="student" isRegisterPage={true} />
      </div>
    </div>
  );
}

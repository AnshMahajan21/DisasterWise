import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export const Logo = ({ className }: { className?: string }) => {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  if (!logoImage) {
    return (
      <div
        className={cn("bg-muted rounded-lg flex items-center justify-center", className)}
      >
        <span className="text-muted-foreground text-xs">Logo</span>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
        <Image
          src={logoImage.imageUrl}
          alt={logoImage.description}
          data-ai-hint={logoImage.imageHint}
          fill
          className="object-contain"
          priority
        />
    </div>
  );
};

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Logo = ({ className }: { className?: string }) => {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  if (!logoImage) {
    return null;
  }

  return (
    <Image
      src={logoImage.imageUrl}
      alt={logoImage.description}
      data-ai-hint={logoImage.imageHint}
      width={100}
      height={100}
      className={className}
    />
  );
};

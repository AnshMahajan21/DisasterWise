import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Logo = ({ className }: { className?: string }) => {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  if (!logoImage) {
    return (
      <div
        className={className}
        style={{
          width: '100px',
          height: '100px',
          backgroundColor: '#cccccc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
        }}
      >
        <span style={{ color: '#ffffff', fontSize: '12px' }}>Logo</span>
      </div>
    );
  }

  return (
    <Image
      src={logoImage.imageUrl}
      alt={logoImage.description}
      data-ai-hint={logoImage.imageHint}
      width={100}
      height={100}
      className={className}
      priority
    />
  );
};

import { BrandMark } from '../../components/BrandMark';

interface AlZahidLogoProps {
  className?: string;
  alt?: string;
}

export function AlZahidLogo({
  className = 'h-10 w-10',
}: AlZahidLogoProps) {
  return <BrandMark variant="icon" size="lg" className={className} />;
}

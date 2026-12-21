import React from 'react';
import {
  BookOpen,
  Bookmark,
  Compass,
  Feather,
  Flame,
  GitBranch,
  Globe,
  Headphones,
  Heart,
  HeartHandshake,
  Home,
  Hourglass,
  Landmark,
  Library,
  MessageSquareQuote,
  Palette,
  Radio,
  Scale,
  ScrollText,
  Search,
  Shield,
  ShieldCheck,
  Sprout,
  Sun,
  Users,
} from 'lucide-react';

interface EncyclopediaIconProps {
  iconKey: string;
  className?: string;
}

export const EncyclopediaIcon: React.FC<EncyclopediaIconProps> = ({
  iconKey,
  className = 'w-4 h-4',
}) => {
  switch (iconKey) {
    case 'radio':
      return <Radio className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'scroll-text':
      return <ScrollText className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'feather':
      return <Feather className={className} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={className} aria-hidden="true" />;
    case 'library':
      return <Library className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sun className={className} aria-hidden="true" />;
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'hourglass':
      return <Hourglass className={className} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'message-square-quote':
      return <MessageSquareQuote className={className} aria-hidden="true" />;
    case 'bookmark':
      return <Bookmark className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
};

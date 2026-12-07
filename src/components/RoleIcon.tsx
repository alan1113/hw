import {
  Eye,
  FlaskConical,
  Crosshair,
  Shield,
  Smile,
  Users,
  MoonStar,
  Crown,
  Award,
} from 'lucide-react';

interface RoleIconProps {
  roleId: string;
  className?: string;
}

export function RoleIcon({ roleId, className = 'h-5 w-5' }: RoleIconProps) {
  switch (roleId) {
    case 'seer':
      return <Eye className={className} />;
    case 'witch':
      return <FlaskConical className={className} />;
    case 'hunter':
      return <Crosshair className={className} />;
    case 'guard':
      return <Shield className={className} />;
    case 'idiot':
      return <Smile className={className} />;
    case 'villager':
      return <Users className={className} />;
    case 'werewolf':
      return <MoonStar className={className} />;
    case 'wolf-king':
      return <Crown className={className} />;
    case 'sheriff':
      return <Award className={className} />;
    default:
      return <Users className={className} />;
  }
}

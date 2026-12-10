import { Baby, BadgeCheck, Building2, FilePenLine, Flower2, HandHeart, HardHat, HeartHandshake, House, Layers, MapPinned, Network, Scale, Users, UsersRound, Wallet, type LucideIcon } from 'lucide-react';
import type { Service } from '@/lib/services';
import { extraOf } from '@/lib/catalogue';

// One distinct icon per service, on its pastel tone, so services can be told apart at a glance.
const icons: Record<string, LucideIcon> = {
 'income-certificate': Wallet,
 'obc-certificate': BadgeCheck,
 'birth-certificate': Baby,
 'death-certificate': Flower2,
 'notarised-affidavit': FilePenLine,
 'rental-agreement': House,
 'minority-certificate': HandHeart,
 'caste-certificate': Users,
 'domicile-certificate': MapPinned,
 'residence-certificate': Building2,
 'caste-certificate-civil-contractors': HardHat,
 'marriage-certificate': HeartHandshake,
 'ews-certificate': Scale,
 'non-creamy-layer-certificate': Layers,
 'family-tree-attestation': Network,
 'surviving-family-members-certificate': UsersRound,
};

export function ServiceIcon({ service, size = 'md' }: { service: Service; size?: 'md' | 'lg' }) {
 const Icon = icons[service.slug] ?? BadgeCheck;
 return <span className={`tile tone-${extraOf(service).tone}${size === 'lg' ? ' tile-lg' : ''}`} aria-hidden="true"><Icon strokeWidth={1.8}/></span>;
}

import React from 'react';
import {
  ShieldCheck,
  Workflow,
  Radio,
  Cpu,
  Lock,
  Terminal,
  Layers,
  Sparkles,
  LucideIcon
} from 'lucide-react';

interface SoftwareIconProps {
  name: string;
  className?: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Workflow,
  Radio,
  Cpu,
  Lock,
  Terminal,
  Layers,
  Sparkles
};

export const SoftwareIcon: React.FC<SoftwareIconProps> = ({ name, className = 'w-6 h-6' }) => {
  const IconComponent = ICON_MAP[name] || Layers;
  return <IconComponent className={className} />;
};

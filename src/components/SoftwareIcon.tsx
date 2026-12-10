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
  if (name.startsWith('/assets/')) return <img src={name} alt="" className={className+' object-contain'} onError={e=>{e.currentTarget.style.visibility='hidden'}}/>;
  const IconComponent = ICON_MAP[name] || Layers;
  return <IconComponent className={className} />;
};

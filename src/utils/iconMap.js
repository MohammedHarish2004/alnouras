import { createElement } from 'react';
import {
  Award,
  BadgeCheck,
  Building2,
  Factory,
  FileCheck2,
  HardHat,
  HeartPulse,
  Leaf,
  ShieldAlert,
  ShieldCheck,
  Truck,
} from 'lucide-react';

const ICON_MAP = {
  Award,
  BadgeCheck,
  Building2,
  Factory,
  FileCheck2,
  HardHat,
  HeartPulse,
  Leaf,
  ShieldAlert,
  ShieldCheck,
  Truck,
};

/**
 * Render a Lucide icon by name from JSON configuration without creating components during render.
 */
export function DynamicIcon({ name, className = 'h-5 w-5', ...props }) {
  const IconComponent = ICON_MAP[name] || ShieldCheck;
  return createElement(IconComponent, {
    className,
    'aria-hidden': 'true',
    ...props,
  });
}

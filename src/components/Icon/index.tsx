import type { LucideIcon } from 'lucide-react'

import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Info,
  Key,
  Leaf,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Recycle,
  Rocket,
  Settings,
  Shield,
  ShoppingCart,
  Star,
  Sun,
  Target,
  ThumbsUp,
  TrendingUp,
  Truck,
  User,
  Users,
  Wrench,
  Zap,
} from 'lucide-react'
import React from 'react'

import type { IconName } from '@/fields/iconField'

/** Static map — keep in sync with iconOptions in src/fields/iconField.ts. */
const iconMap: Record<IconName, LucideIcon> = {
  check: Check,
  'circle-check': CheckCircle2,
  star: Star,
  heart: Heart,
  mail: Mail,
  phone: Phone,
  'map-pin': MapPin,
  shield: Shield,
  zap: Zap,
  users: Users,
  user: User,
  clock: Clock,
  calendar: Calendar,
  lightbulb: Lightbulb,
  rocket: Rocket,
  target: Target,
  'trending-up': TrendingUp,
  'chart-bar': BarChart3,
  settings: Settings,
  wrench: Wrench,
  globe: Globe,
  house: Home,
  'building-2': Building2,
  briefcase: Briefcase,
  'file-text': FileText,
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  award: Award,
  'thumbs-up': ThumbsUp,
  'message-circle': MessageCircle,
  info: Info,
  'circle-help': HelpCircle,
  'triangle-alert': AlertTriangle,
  lock: Lock,
  key: Key,
  'shopping-cart': ShoppingCart,
  gift: Gift,
  truck: Truck,
  recycle: Recycle,
  leaf: Leaf,
  sun: Sun,
  'arrow-right': ArrowRight,
}

type Props = {
  name?: string | null
  className?: string
}

/** Renders a curated icon by name; unknown/empty names render nothing. */
export const Icon: React.FC<Props> = ({ name, className }) => {
  if (!name) return null
  const Component = iconMap[name as IconName]
  if (!Component) return null
  return <Component aria-hidden="true" className={className} />
}

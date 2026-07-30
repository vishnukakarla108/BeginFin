import {
  Wallet,
  Briefcase,
  TrendingUp,
  CreditCard,
  PiggyBank,
  FileText,
  ShieldCheck,
  Scale,
  HeartPulse,
  CircleHelp,
} from 'lucide-react'

const ICONS = {
  Wallet,
  Briefcase,
  TrendingUp,
  CreditCard,
  PiggyBank,
  FileText,
  ShieldCheck,
  Scale,
  HeartPulse,
}

export default function ModuleIcon({ name, className }) {
  const Icon = ICONS[name] || CircleHelp
  return <Icon className={className} strokeWidth={1.75} />
}

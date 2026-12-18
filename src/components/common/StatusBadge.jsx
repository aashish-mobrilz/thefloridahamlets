import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  MinusCircle,
  Coins,
} from 'lucide-react';

const STATUS_STYLES = {
  Paid: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: CheckCircle2,
  },
  Approved: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: CheckCircle2,
  },
  Active: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: CheckCircle2,
  },
  Accepted: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: CheckCircle2,
  },
  Issued: {
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: CheckCircle2,
  },
  Partial: {
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: Clock,
  },
  Pending: {
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: Clock,
  },
  'Pending Invite': {
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: Clock,
  },
  Unpaid: {
    classes: 'bg-rose-50 text-rose-800 border-rose-200',
    Icon: AlertCircle,
  },
  Rejected: {
    classes: 'bg-rose-50 text-rose-800 border-rose-200',
    Icon: XCircle,
  },
  Expired: {
    classes: 'bg-rose-50 text-rose-800 border-rose-200',
    Icon: XCircle,
  },
  Inactive: {
    classes: 'bg-slate-100 text-slate-700 border-slate-300',
    Icon: MinusCircle,
  },
  Credit: {
    classes: 'bg-sky-50 text-sky-800 border-sky-200',
    Icon: Coins,
  },
};

export function StatusBadge({ status, label }) {
  const config = STATUS_STYLES[status] || {
    classes: 'bg-muted text-foreground border-border',
    Icon: Clock,
  };
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${config.classes}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label || status}</span>
    </span>
  );
}

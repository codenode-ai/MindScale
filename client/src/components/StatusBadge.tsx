import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';

type Status = 'pending' | 'in_progress' | 'completed' | 'expired';

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  pending: { 
    variant: 'secondary' as const,
    className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
  },
  in_progress: { 
    variant: 'secondary' as const,
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
  },
  completed: { 
    variant: 'secondary' as const,
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  expired: { 
    variant: 'secondary' as const,
    className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useTranslation();
  const config = statusConfig[status];

  return (
    <Badge 
      variant={config.variant} 
      className={config.className}
      data-testid={`status-${status}`}
    >
      {t(`status.${status}`)}
    </Badge>
  );
}

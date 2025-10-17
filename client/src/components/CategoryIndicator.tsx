import { Badge } from '@/components/ui/badge';

type Category = 'low' | 'medium' | 'high';

interface CategoryIndicatorProps {
  category: Category;
  score?: number;
}

const categoryConfig = {
  low: {
    label: { 'pt-BR': 'Baixo', 'es': 'Bajo', 'en': 'Low' },
    className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  },
  medium: {
    label: { 'pt-BR': 'Médio', 'es': 'Medio', 'en': 'Medium' },
    className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
  },
  high: {
    label: { 'pt-BR': 'Alto', 'es': 'Alto', 'en': 'High' },
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
};

export default function CategoryIndicator({ category, score }: CategoryIndicatorProps) {
  const config = categoryConfig[category];
  const lang = document.documentElement.lang as 'pt-BR' | 'es' | 'en' || 'pt-BR';

  return (
    <Badge 
      variant="secondary" 
      className={config.className}
      data-testid={`category-${category}`}
    >
      {config.label[lang]} {score !== undefined && `(${score}%)`}
    </Badge>
  );
}

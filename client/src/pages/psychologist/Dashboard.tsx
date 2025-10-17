import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, FileQuestion, ClipboardList, TrendingUp } from 'lucide-react';

export default function PsychologistDashboard() {
  const { t } = useTranslation();

  const stats = [
    { icon: Brain, label: 'Características', value: '12', color: 'text-chart-1' },
    { icon: FileQuestion, label: 'Quizzes Ativos', value: '8', color: 'text-chart-2' },
    { icon: ClipboardList, label: 'Avaliações', value: '15', color: 'text-chart-3' },
    { icon: TrendingUp, label: 'Aplicações', value: '247', color: 'text-chart-4' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t('nav.dashboard')}</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral das suas atividades
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover-elevate">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">
                    Nova avaliação criada • há {i} dia{i > 1 ? 's' : ''}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Empresas Ativas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">TechCorp Ltda</span>
                <span className="text-sm text-muted-foreground">45 funcionários</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Vendas Pro SA</span>
                <span className="text-sm text-muted-foreground">120 funcionários</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

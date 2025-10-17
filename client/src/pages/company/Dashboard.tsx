import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, ClipboardCheck, Clock, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function CompanyDashboard() {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, label: 'Total de Funcionários', value: '45', color: 'text-chart-1' },
    { icon: ClipboardCheck, label: 'Avaliações Ativas', value: '12', color: 'text-chart-2' },
    { icon: Clock, label: 'Pendentes', value: '8', color: 'text-chart-3' },
    { icon: CheckCircle2, label: 'Concluídas', value: '4', color: 'text-chart-4' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t('nav.dashboard')}</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral das avaliações da empresa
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
            <CardTitle>Taxa de Conclusão por Departamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { dept: 'Vendas', rate: 85 },
              { dept: 'TI', rate: 60 },
              { dept: 'RH', rate: 100 },
            ].map((item) => (
              <div key={item.dept} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.dept}</span>
                  <span className="text-muted-foreground">{item.rate}%</span>
                </div>
                <Progress value={item.rate} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avaliações Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Perfil Comportamental</span>
                <span className="text-muted-foreground">12 enviadas</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Liderança</span>
                <span className="text-muted-foreground">8 enviadas</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Resiliência</span>
                <span className="text-muted-foreground">5 enviadas</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

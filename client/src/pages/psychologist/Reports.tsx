import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, Eye } from 'lucide-react';

export default function PsychologistReports() {
  const { t } = useTranslation();

  const reports = [
    { id: '1', name: 'Relatório Individual - Maria Silva', date: '2024-01-15', type: 'individual' },
    { id: '2', name: 'Análise Departamental - Vendas', date: '2024-01-14', type: 'department' },
    { id: '3', name: 'Comparativo Temporal - Q4 2023', date: '2024-01-12', type: 'temporal' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('nav.reports')}</h1>
          <p className="text-muted-foreground mt-1">
            Relatórios e análises geradas
          </p>
        </div>
        <Button className="gap-2" data-testid="button-generate-report">
          <FileText className="h-4 w-4" />
          Gerar Novo Relatório
        </Button>
      </div>

      <div className="space-y-3">
        {reports.map((report) => (
          <Card key={report.id} className="hover-elevate" data-testid={`card-report-${report.id}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <p className="text-base">{report.name}</p>
                  <p className="text-sm text-muted-foreground font-normal">
                    Gerado em {new Date(report.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2" data-testid={`button-view-report-${report.id}`}>
                    <Eye className="h-3 w-3" />
                    Visualizar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2" data-testid={`button-download-${report.id}`}>
                    <Download className="h-3 w-3" />
                    PDF
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}

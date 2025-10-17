import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText } from 'lucide-react';
import CategoryIndicator from '@/components/CategoryIndicator';
import { mockEmployees, mockResults, mockPsychologicalTraits } from '@/lib/mockData';

export default function CompanyResults() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const getEmployeeName = (employeeId: string) => {
    return mockEmployees.find(e => e.id === employeeId)?.name || '';
  };

  const getTraitName = (traitId: string) => {
    const trait = mockPsychologicalTraits.find(t => t.id === traitId);
    return trait?.name[lang] || '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('nav.results')}</h1>
          <p className="text-muted-foreground mt-1">
            Resultados das avaliações aplicadas
          </p>
        </div>
        <Button className="gap-2" data-testid="button-export-results">
          <Download className="h-4 w-4" />
          {t('common.export')} Excel
        </Button>
      </div>

      <div className="space-y-4">
        {mockResults.map((result) => (
          <Card key={result.id} className="hover-elevate" data-testid={`card-result-${result.id}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <p className="text-base">{getEmployeeName('1')} - {getTraitName(result.traitId)}</p>
                  <p className="text-sm text-muted-foreground font-normal">
                    Pontuação: {result.score}/40
                  </p>
                </div>
                <CategoryIndicator category={result.category} score={result.percentage} />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" data-testid={`button-view-result-${result.id}`}>
                  Ver Detalhes
                </Button>
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-download-result-${result.id}`}>
                  <Download className="h-3 w-3" />
                  PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

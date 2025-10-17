import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Download } from 'lucide-react';
import CategoryIndicator from '@/components/CategoryIndicator';
import { Progress } from '@/components/ui/progress';
import { mockResults, mockPsychologicalTraits } from '@/lib/mockData';

export default function EmployeeResults() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const getTraitName = (traitId: string) => {
    const trait = mockPsychologicalTraits.find(t => t.id === traitId);
    return trait?.name[lang] || '';
  };

  const getTraitDescription = (traitId: string) => {
    const trait = mockPsychologicalTraits.find(t => t.id === traitId);
    return trait?.description[lang] || '';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="max-w-4xl w-full space-y-6">
        <Card>
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <CardTitle className="text-2xl">{t('employee.thankYou')}</CardTitle>
            <p className="text-muted-foreground">
              Suas respostas foram enviadas com sucesso
            </p>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('employee.yourResults')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {mockResults.map((result) => (
              <div key={result.id} className="space-y-3" data-testid={`result-${result.id}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{getTraitName(result.traitId)}</h3>
                    <p className="text-sm text-muted-foreground">
                      {getTraitDescription(result.traitId)}
                    </p>
                  </div>
                  <CategoryIndicator category={result.category} score={result.percentage} />
                </div>
                <Progress value={result.percentage} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  Pontuação: {result.score}/40 ({result.percentage}%)
                </p>
              </div>
            ))}

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-4">
                Para uma interpretação detalhada dos seus resultados, entre em contato com o departamento de RH.
              </p>
              <Button variant="outline" className="gap-2" data-testid="button-download-results">
                <Download className="h-4 w-4" />
                Baixar Resultados (PDF)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

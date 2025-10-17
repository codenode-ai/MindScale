import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ClipboardCheck, Clock, FileQuestion } from 'lucide-react';

export default function EmployeeWelcome() {
  const { t } = useTranslation();

  const assessmentInfo = {
    name: 'Perfil Comportamental Geral',
    quizCount: 2,
    estimatedTime: 6,
    validUntil: '2024-01-30',
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <ClipboardCheck className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">{t('employee.welcome')}</CardTitle>
          <p className="text-muted-foreground">
            Você foi convidado a responder uma avaliação psicológica
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-card border">
              <h3 className="font-semibold mb-3">{assessmentInfo.name}</h3>
              <div className="grid gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <FileQuestion className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Número de questionários:</span>
                  <span className="font-medium">{assessmentInfo.quizCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Tempo estimado:</span>
                  <span className="font-medium">~{assessmentInfo.estimatedTime} minutos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Válido até:</span>
                  <span className="font-medium">
                    {new Date(assessmentInfo.validUntil).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-900 dark:text-amber-200">
                <strong>Instruções:</strong> Responda com sinceridade. Não existem respostas certas ou erradas. 
                Suas respostas são salvas automaticamente e você pode pausar a avaliação a qualquer momento.
              </p>
            </div>
          </div>

          <Button 
            className="w-full" 
            size="lg" 
            data-testid="button-start-assessment"
          >
            {t('employee.start')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

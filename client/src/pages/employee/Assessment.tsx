import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mockQuestions } from '@/lib/mockData';

export default function EmployeeAssessment() {
  const { t, i18n } = useTranslation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const totalQuestions = 10;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const question = mockQuestions[0];

  const handleNext = () => {
    console.log('Resposta selecionada:', selectedAnswer);
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer('');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedAnswer('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Questão {currentQuestion + 1} de {totalQuestions}
              </span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="max-w-3xl w-full">
          <CardContent className="pt-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-6">
                {question.text[lang]}
              </h2>

              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                <div className="space-y-3">
                  {question.alternatives.map((alt) => (
                    <div
                      key={alt.id}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                        selectedAnswer === alt.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover-elevate'
                      }`}
                      onClick={() => setSelectedAnswer(alt.id)}
                      data-testid={`alternative-${alt.id}`}
                    >
                      <RadioGroupItem value={alt.id} id={alt.id} />
                      <Label htmlFor={alt.id} className="flex-1 cursor-pointer">
                        {alt.text[lang]}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="flex justify-between gap-4 pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                data-testid="button-previous"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Anterior
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selectedAnswer}
                data-testid="button-next"
              >
                {currentQuestion === totalQuestions - 1 ? t('employee.submit') : 'Próxima'}
                {currentQuestion < totalQuestions - 1 && <ChevronRight className="h-4 w-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Send, Clock } from 'lucide-react';
import { mockAssessments } from '@/lib/mockData';

export default function PsychologistAssessments() {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const filteredAssessments = mockAssessments.filter(assessment =>
    assessment.name[lang].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('nav.assessments')}</h1>
          <p className="text-muted-foreground mt-1">
            Crie e gerencie avaliações compostas
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-assessment">
          <Plus className="h-4 w-4" />
          {t('psychologist.createAssessment')}
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('common.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-assessments"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredAssessments.map((assessment) => (
          <Card key={assessment.id} className="hover-elevate" data-testid={`card-assessment-${assessment.id}`}>
            <CardHeader>
              <CardTitle className="text-lg">{assessment.name[lang]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Quizzes:</span>
                  <Badge variant="secondary">{assessment.quizzes.length}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">~{assessment.estimatedTime} min</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2" data-testid={`button-edit-assessment-${assessment.id}`}>
                  <Edit className="h-3 w-3" />
                  {t('common.edit')}
                </Button>
                <Button size="sm" className="flex-1 gap-2" data-testid={`button-send-${assessment.id}`}>
                  <Send className="h-3 w-3" />
                  Enviar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

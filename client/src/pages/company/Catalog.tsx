import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Send, Clock } from 'lucide-react';
import { mockAssessments } from '@/lib/mockData';

export default function CompanyCatalog() {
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
          <h1 className="text-2xl font-semibold">{t('nav.catalog')}</h1>
          <p className="text-muted-foreground mt-1">
            Avaliações disponíveis para sua empresa
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('common.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-catalog"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredAssessments.map((assessment) => (
          <Card key={assessment.id} className="hover-elevate" data-testid={`card-catalog-${assessment.id}`}>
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
                  <span className="text-muted-foreground">Tempo estimado: ~{assessment.estimatedTime} min</span>
                </div>
              </div>
              <Button 
                className="w-full gap-2" 
                data-testid={`button-assign-assessment-${assessment.id}`}
              >
                <Send className="h-3 w-3" />
                {t('company.assignAssessment')}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

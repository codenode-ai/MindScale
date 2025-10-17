import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Copy, Eye } from 'lucide-react';
import { mockQuizzes, mockPsychologicalTraits } from '@/lib/mockData';

export default function PsychologistQuizzes() {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const filteredQuizzes = mockQuizzes.filter(quiz =>
    quiz.name[lang].toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTraitName = (traitId: string) => {
    const trait = mockPsychologicalTraits.find(t => t.id === traitId);
    return trait?.name[lang] || '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('nav.quizzes')}</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie seus instrumentos avaliativos
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-quiz">
          <Plus className="h-4 w-4" />
          {t('psychologist.createQuiz')}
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
            data-testid="input-search-quizzes"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredQuizzes.map((quiz) => (
          <Card key={quiz.id} className="hover-elevate" data-testid={`card-quiz-${quiz.id}`}>
            <CardHeader>
              <CardTitle className="text-lg">{quiz.name[lang]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Característica:</span>
                  <Badge variant="secondary">{getTraitName(quiz.traitId)}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Perguntas:</span>
                  <span className="font-medium">{quiz.questionCount}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-preview-${quiz.id}`}>
                  <Eye className="h-3 w-3" />
                  Preview
                </Button>
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-edit-quiz-${quiz.id}`}>
                  <Edit className="h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-duplicate-${quiz.id}`}>
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

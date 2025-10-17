import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { mockPsychologicalTraits } from '@/lib/mockData';

export default function PsychologistTraits() {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const lang = i18n.language as 'pt-BR' | 'es' | 'en';

  const filteredTraits = mockPsychologicalTraits.filter(trait =>
    trait.name[lang].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('nav.traits')}</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie características psicológicas
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-trait">
          <Plus className="h-4 w-4" />
          {t('psychologist.createTrait')}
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
            data-testid="input-search-traits"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTraits.map((trait) => (
          <Card key={trait.id} className="hover-elevate" data-testid={`card-trait-${trait.id}`}>
            <CardHeader>
              <CardTitle className="text-lg">{trait.name[lang]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {trait.description[lang]}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2" data-testid={`button-edit-${trait.id}`}>
                  <Edit className="h-3 w-3" />
                  {t('common.edit')}
                </Button>
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-delete-${trait.id}`}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

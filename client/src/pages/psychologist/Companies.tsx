import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Users, ChevronRight } from 'lucide-react';
import { mockCompanies } from '@/lib/mockData';

export default function PsychologistCompanies() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t('nav.companies')}</h1>
        <p className="text-muted-foreground mt-1">
          Empresas às quais você tem acesso
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {mockCompanies.map((company) => (
          <Card key={company.id} className="hover-elevate" data-testid={`card-company-${company.id}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg">{company.name}</p>
                  <p className="text-sm text-muted-foreground font-normal">CNPJ: {company.cnpj}</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{company.employeeCount} funcionários</span>
              </div>
              <Button variant="outline" className="w-full gap-2" data-testid={`button-view-company-${company.id}`}>
                Ver Funcionários
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

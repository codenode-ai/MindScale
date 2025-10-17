import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LanguageSelector from '@/components/LanguageSelector';
import { Brain, Building2 } from 'lucide-react';

export default function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (role: 'psychologist' | 'company') => {
    console.log('Login:', role, email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-2xl">
              MS
            </div>
          </div>
          <h1 className="text-3xl font-bold">MindScale</h1>
          <p className="text-muted-foreground">
            Avaliações Psicológicas Corporativas
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">{t('auth.login')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="psychologist" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="psychologist" className="gap-2" data-testid="tab-psychologist">
                  <Brain className="h-4 w-4" />
                  Psicólogo
                </TabsTrigger>
                <TabsTrigger value="company" className="gap-2" data-testid="tab-company">
                  <Building2 className="h-4 w-4" />
                  Empresa
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="psychologist" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="psy-email">{t('auth.email')}</Label>
                  <Input
                    id="psy-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="input-psychologist-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="psy-password">{t('auth.password')}</Label>
                  <Input
                    id="psy-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-testid="input-psychologist-password"
                  />
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handleLogin('psychologist')}
                  data-testid="button-psychologist-login"
                >
                  {t('auth.login')}
                </Button>
              </TabsContent>

              <TabsContent value="company" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="comp-email">{t('auth.email')}</Label>
                  <Input
                    id="comp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="input-company-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comp-password">{t('auth.password')}</Label>
                  <Input
                    id="comp-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-testid="input-company-password"
                  />
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handleLogin('company')}
                  data-testid="button-company-login"
                >
                  {t('auth.login')}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <LanguageSelector />
        </div>
      </div>
    </div>
  );
}

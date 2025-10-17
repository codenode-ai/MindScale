import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '../AppSidebar';

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
  };

  return (
    <I18nextProvider i18n={i18n}>
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AppSidebar role="psychologist" userName="Dr. João Silva" />
          <div className="flex-1 p-8 bg-background">
            <p className="text-muted-foreground">Conteúdo principal aqui</p>
          </div>
        </div>
      </SidebarProvider>
    </I18nextProvider>
  );
}

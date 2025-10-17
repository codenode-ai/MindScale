import { useTranslation } from 'react-i18next';
import { useLocation } from 'wouter';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  Brain, 
  FileQuestion, 
  ClipboardList, 
  Building2, 
  FileText,
  Users,
  FolderOpen,
  BarChart3,
  LogOut
} from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface AppSidebarProps {
  role: 'psychologist' | 'company' | 'employee';
  userName?: string;
}

const menuItemsByRole = {
  psychologist: [
    { icon: LayoutDashboard, label: 'nav.dashboard', path: '/psychologist/dashboard' },
    { icon: Brain, label: 'nav.traits', path: '/psychologist/traits' },
    { icon: FileQuestion, label: 'nav.quizzes', path: '/psychologist/quizzes' },
    { icon: ClipboardList, label: 'nav.assessments', path: '/psychologist/assessments' },
    { icon: Building2, label: 'nav.companies', path: '/psychologist/companies' },
    { icon: FileText, label: 'nav.reports', path: '/psychologist/reports' },
  ],
  company: [
    { icon: LayoutDashboard, label: 'nav.dashboard', path: '/company/dashboard' },
    { icon: Users, label: 'nav.employees', path: '/company/employees' },
    { icon: FolderOpen, label: 'nav.catalog', path: '/company/catalog' },
    { icon: BarChart3, label: 'nav.results', path: '/company/results' },
  ],
  employee: [
    { icon: ClipboardList, label: 'nav.assessments', path: '/employee/assessments' },
    { icon: BarChart3, label: 'nav.results', path: '/employee/results' },
  ],
};

export default function AppSidebar({ role, userName = 'Usuário' }: AppSidebarProps) {
  const { t } = useTranslation();
  const [location, navigate] = useLocation();
  const menuItems = menuItemsByRole[role];

  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold text-lg">
            MS
          </div>
          <div>
            <h2 className="font-semibold text-sm">MindScale</h2>
            <p className="text-xs text-muted-foreground">{t(`${role}.title`)}</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-xs uppercase tracking-wider text-muted-foreground">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton 
                      onClick={() => navigate(item.path)}
                      isActive={isActive}
                      data-testid={`nav-${item.label.split('.')[1]}`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{t(item.label)}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4 space-y-3">
        <div className="flex items-center gap-3 px-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{userName}</p>
            <p className="text-xs text-muted-foreground">{t(`${role}.title`)}</p>
          </div>
        </div>
        
        <LanguageSelector />
        
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-2" 
          onClick={() => navigate('/')}
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4" />
          {t('nav.logout')}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

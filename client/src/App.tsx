import { Switch, Route, Redirect } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import AppSidebar from "@/components/AppSidebar";
import Login from "@/pages/Login";

import PsychologistDashboard from "@/pages/psychologist/Dashboard";
import PsychologistTraits from "@/pages/psychologist/Traits";
import PsychologistQuizzes from "@/pages/psychologist/Quizzes";
import PsychologistAssessments from "@/pages/psychologist/Assessments";
import PsychologistCompanies from "@/pages/psychologist/Companies";
import PsychologistReports from "@/pages/psychologist/Reports";

import CompanyDashboard from "@/pages/company/Dashboard";
import CompanyEmployees from "@/pages/company/Employees";
import CompanyCatalog from "@/pages/company/Catalog";
import CompanyResults from "@/pages/company/Results";

import EmployeeWelcome from "@/pages/employee/Welcome";
import EmployeeAssessment from "@/pages/employee/Assessment";
import EmployeeResults from "@/pages/employee/Results";

import NotFound from "@/pages/not-found";

type UserRole = 'psychologist' | 'company' | 'employee' | null;

function DashboardLayout({ role, children }: { role: 'psychologist' | 'company'; children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  const userName = role === 'psychologist' ? 'Dr. João Silva' : 'TechCorp Ltda';

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role={role} userName={userName} />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
          </header>
          <main className="flex-1 overflow-auto p-6 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  const [userRole, setUserRole] = useState<UserRole>('psychologist');

  return (
    <Switch>
      <Route path="/" component={Login} />
      
      <Route path="/psychologist/dashboard">
        <DashboardLayout role="psychologist">
          <PsychologistDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/psychologist/traits">
        <DashboardLayout role="psychologist">
          <PsychologistTraits />
        </DashboardLayout>
      </Route>
      <Route path="/psychologist/quizzes">
        <DashboardLayout role="psychologist">
          <PsychologistQuizzes />
        </DashboardLayout>
      </Route>
      <Route path="/psychologist/assessments">
        <DashboardLayout role="psychologist">
          <PsychologistAssessments />
        </DashboardLayout>
      </Route>
      <Route path="/psychologist/companies">
        <DashboardLayout role="psychologist">
          <PsychologistCompanies />
        </DashboardLayout>
      </Route>
      <Route path="/psychologist/reports">
        <DashboardLayout role="psychologist">
          <PsychologistReports />
        </DashboardLayout>
      </Route>

      <Route path="/company/dashboard">
        <DashboardLayout role="company">
          <CompanyDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/company/employees">
        <DashboardLayout role="company">
          <CompanyEmployees />
        </DashboardLayout>
      </Route>
      <Route path="/company/catalog">
        <DashboardLayout role="company">
          <CompanyCatalog />
        </DashboardLayout>
      </Route>
      <Route path="/company/results">
        <DashboardLayout role="company">
          <CompanyResults />
        </DashboardLayout>
      </Route>

      <Route path="/employee/welcome" component={EmployeeWelcome} />
      <Route path="/employee/assessment" component={EmployeeAssessment} />
      <Route path="/employee/results" component={EmployeeResults} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
}

export default App;

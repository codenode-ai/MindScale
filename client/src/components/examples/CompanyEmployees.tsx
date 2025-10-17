import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import CompanyEmployees from '@/pages/company/Employees';

export default function CompanyEmployeesExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <CompanyEmployees />
      </div>
    </I18nextProvider>
  );
}

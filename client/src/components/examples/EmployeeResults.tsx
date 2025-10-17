import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import EmployeeResults from '@/pages/employee/Results';

export default function EmployeeResultsExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <EmployeeResults />
    </I18nextProvider>
  );
}

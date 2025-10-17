import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import EmployeeWelcome from '@/pages/employee/Welcome';

export default function EmployeeWelcomeExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <EmployeeWelcome />
    </I18nextProvider>
  );
}

import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import EmployeeAssessment from '@/pages/employee/Assessment';

export default function EmployeeAssessmentExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <EmployeeAssessment />
    </I18nextProvider>
  );
}

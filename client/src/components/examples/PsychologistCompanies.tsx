import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import PsychologistCompanies from '@/pages/psychologist/Companies';

export default function PsychologistCompaniesExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <PsychologistCompanies />
      </div>
    </I18nextProvider>
  );
}

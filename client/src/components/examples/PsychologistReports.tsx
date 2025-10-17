import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import PsychologistReports from '@/pages/psychologist/Reports';

export default function PsychologistReportsExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <PsychologistReports />
      </div>
    </I18nextProvider>
  );
}

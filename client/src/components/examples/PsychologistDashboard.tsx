import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import PsychologistDashboard from '@/pages/psychologist/Dashboard';

export default function PsychologistDashboardExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <PsychologistDashboard />
      </div>
    </I18nextProvider>
  );
}

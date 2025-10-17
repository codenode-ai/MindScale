import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import PsychologistAssessments from '@/pages/psychologist/Assessments';

export default function PsychologistAssessmentsExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <PsychologistAssessments />
      </div>
    </I18nextProvider>
  );
}

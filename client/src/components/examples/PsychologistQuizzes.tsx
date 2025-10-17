import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import PsychologistQuizzes from '@/pages/psychologist/Quizzes';

export default function PsychologistQuizzesExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-8 bg-background min-h-screen">
        <PsychologistQuizzes />
      </div>
    </I18nextProvider>
  );
}

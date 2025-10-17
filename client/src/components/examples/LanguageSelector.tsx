import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import LanguageSelector from '../LanguageSelector';

export default function LanguageSelectorExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-4 bg-sidebar">
        <LanguageSelector />
      </div>
    </I18nextProvider>
  );
}

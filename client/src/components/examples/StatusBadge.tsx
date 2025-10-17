import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="flex gap-2 p-4">
        <StatusBadge status="pending" />
        <StatusBadge status="in_progress" />
        <StatusBadge status="completed" />
        <StatusBadge status="expired" />
      </div>
    </I18nextProvider>
  );
}

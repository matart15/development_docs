import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';

type UsersHeaderProps = {
  onCreateClick: () => void;
};

export function UsersHeader({ onCreateClick }: UsersHeaderProps) {
  const { t } = useLanguage();

  return (
    <div className="flex items-center justify-end mb-4">
      <Button onClick={onCreateClick}>
        {t('jobSeeker.addJobSeeker')}
      </Button>
    </div>
  );
}

import type { Database } from '@/__generated__/database';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/useLanguage';

type JobSeekerProfile = Database['public']['Tables']['job_seeker_profiles']['Row'];

type AccountFormProps = {
  jobSeekerProfile: JobSeekerProfile;
};

export function AccountForm({ jobSeekerProfile }: AccountFormProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.accountInfo')}</CardTitle>
        <CardDescription>
          {t('users.accountInfoDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm font-medium">{t('users.accountId')}</label>
              <p className="text-sm text-muted-foreground">
                {jobSeekerProfile.account_id}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">{t('users.currentEmail')}</label>
              <p className="text-sm text-muted-foreground">
                {jobSeekerProfile.email}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">{t('users.userType')}</label>
              <p className="text-sm text-muted-foreground">
                {t('users.jobSeeker')}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">{t('users.createdAt')}</label>
              <p className="text-sm text-muted-foreground">
                {jobSeekerProfile.created_at ? new Date(jobSeekerProfile.created_at).toLocaleDateString() : t('users.notAvailable')}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

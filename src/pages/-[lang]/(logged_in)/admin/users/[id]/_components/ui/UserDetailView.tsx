import { Edit, User } from 'lucide-react';

import type { Database } from '@/__generated__/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/hooks/useLanguage';
import { useNavigate } from '@/router';

// Type for home country contact
type HomeCountryContact = {
  name: string;
  phone: string;
  relationship: string;
};

type JobSeekerProfile = Database['public']['Tables']['job_seeker_profiles']['Row'];
type JobSeekerAdmin = Database['public']['Tables']['job_seeker_admin']['Row'];

type UserDetailViewProps = {
  accountId: string;
  jobSeekerProfile: JobSeekerProfile;
  jobSeekerAdmin: JobSeekerAdmin;
};

export function UserDetailView({ accountId, jobSeekerProfile, jobSeekerAdmin }: UserDetailViewProps) {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const handleEditClick = () => {
    navigate('/:lang?/admin/users/:id/edit', { params: { lang: language, id: accountId } });
  };

  const handleAccountClick = () => {
    navigate('/:lang?/admin/users/:id/account', { params: { lang: language, id: accountId } });
  };

  return (
    <div className="container mx-auto py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {t('users.userDetail') || 'User Detail'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {jobSeekerProfile.first_name}
            {' '}
            {jobSeekerProfile.last_name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleAccountClick}
            className="flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            {t('accounts.editAccount') || 'Edit Account'}
          </Button>
          <Button
            type="button"
            onClick={handleEditClick}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            {t('users.editUser') || 'Edit User'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {t('users.basicInfo') || 'Basic Information'}
            </CardTitle>
            <CardDescription>
              {t('users.basicInfoDescription') || 'Personal and contact information'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.lastName') || 'Last Name'}</label>
                <p className="text-sm">{jobSeekerProfile.last_name || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.firstName') || 'First Name'}</label>
                <p className="text-sm">{jobSeekerProfile.first_name || '—'}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.email') || 'Email'}</label>
              <p className="text-sm">{jobSeekerProfile.email || '—'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.dateOfBirth') || 'Date of Birth'}</label>
                <p className="text-sm">
                  {jobSeekerProfile.date_of_birth ? new Date(jobSeekerProfile.date_of_birth).toLocaleDateString() : '—'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.gender') || 'Gender'}</label>
                <p className="text-sm">
                  {jobSeekerProfile.gender === 'male'
                    ? (t('users.male') || 'Male')
                    : jobSeekerProfile.gender === 'female' ? (t('users.female') || 'Female') : '—'}
                </p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.phone') || 'Phone'}</label>
              <p className="text-sm">{jobSeekerProfile.phone || '—'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.nationality') || 'Nationality'}</label>
                <p className="text-sm">{jobSeekerProfile.nationality || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.residenceStatus') || 'Residence Status'}</label>
                <p className="text-sm">{jobSeekerProfile.residence_status || '—'}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('common.postalCode')}</label>
              <p className="text-sm">{jobSeekerProfile.postal_code || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.address') || 'Address'}</label>
              <p className="text-sm">{jobSeekerProfile.address_line || '—'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.jpConversation') || 'Japanese Conversation'}</label>
                <p className="text-sm">{jobSeekerProfile.jp_conversation || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.jpReadWrite') || 'Japanese Reading/Writing'}</label>
                <p className="text-sm">{jobSeekerProfile.jp_read_write || '—'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admin Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {t('users.adminInfo') || 'Admin Information'}
            </CardTitle>
            <CardDescription>
              {t('users.adminInfoDescription') || 'Administrative and additional information'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.maritalStatus') || 'Marital Status'}</label>
                <p className="text-sm">{jobSeekerAdmin.marital_status || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.livingSituation') || 'Living Situation'}</label>
                <p className="text-sm">{jobSeekerAdmin.living_situation || '—'}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.familyEmploymentStatus') || 'Family Employment Status'}</label>
              <p className="text-sm">{jobSeekerAdmin.family_employment_status || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.familyComposition') || 'Family Composition'}</label>
              <p className="text-sm">{jobSeekerAdmin.family_composition || '—'}</p>
            </div>

            <Separator />

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.homeCountryAddress') || 'Home Country Address'}</label>
              <p className="text-sm">{jobSeekerAdmin.home_country_address || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.homeCountryNationalId') || 'Home Country National ID'}</label>
              <p className="text-sm">{jobSeekerAdmin.home_country_national_id || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.homeCountryContact') || 'Home Country Contact'}</label>
              {jobSeekerAdmin.home_country_contact
                ? (
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">
                          {t('users.homeCountryContactName') || 'Name'}
                          :
                        </span>
                        {' '}
                        {(jobSeekerAdmin.home_country_contact as HomeCountryContact)?.name || '—'}
                      </p>
                      <p>
                        <span className="font-medium">
                          {t('users.homeCountryContactRelationship') || 'Relationship'}
                          :
                        </span>
                        {' '}
                        {(jobSeekerAdmin.home_country_contact as HomeCountryContact)?.relationship || '—'}
                      </p>
                      <p>
                        <span className="font-medium">
                          {t('users.homeCountryContactPhone') || 'Phone'}
                          :
                        </span>
                        {' '}
                        {(jobSeekerAdmin.home_country_contact as HomeCountryContact)?.phone || '—'}
                      </p>
                    </div>
                  )
                : (
                    <p className="text-sm">—</p>
                  )}
            </div>

            <Separator />

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.reasonForJapan') || 'Reason for Japan'}</label>
              <p className="text-sm">{jobSeekerAdmin.reason_for_japan || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.japanEntryDate') || 'Japan Entry Date'}</label>
              <p className="text-sm">
                {jobSeekerAdmin.japan_entry_date ? new Date(jobSeekerAdmin.japan_entry_date).toLocaleDateString() : '—'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.currentAnnualIncome') || 'Current Annual Income'}</label>
                <p className="text-sm">{jobSeekerAdmin.current_annual_income || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.currentMonthlyIncome') || 'Current Monthly Income'}</label>
                <p className="text-sm">{jobSeekerAdmin.current_monthly_income || '—'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.remittance') || 'Remittance'}</label>
                <p className="text-sm">{jobSeekerAdmin.remittance || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">{t('users.remittanceFrequency') || 'Remittance Frequency'}</label>
                <p className="text-sm">{jobSeekerAdmin.remittance_frequency || '—'}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.averageRemittanceAmount') || 'Average Remittance Amount'}</label>
              <p className="text-sm">{jobSeekerAdmin.average_remittance_amount || '—'}</p>
            </div>

            <Separator />

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.progressNotes') || 'Progress Notes'}</label>
              <p className="text-sm whitespace-pre-wrap">{jobSeekerAdmin.progress_notes || '—'}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.coordinatorUserId') || 'Coordinator User ID'}</label>
              <p className="text-sm">{jobSeekerAdmin.coordinator_user_id || '—'}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Information */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t('users.accountInfo') || 'Account Information'}</CardTitle>
          <CardDescription>
            {t('users.accountInfoDescription') || 'Account details and metadata'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.accountId') || 'Account ID'}</label>
              <p className="text-sm font-mono">{accountId}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.userType') || 'User Type'}</label>
              <Badge variant="secondary">{t('users.jobSeeker') || 'Job Seeker'}</Badge>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">{t('users.createdAt') || 'Created At'}</label>
              <p className="text-sm">
                {jobSeekerProfile.created_at ? new Date(jobSeekerProfile.created_at).toLocaleString() : '—'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

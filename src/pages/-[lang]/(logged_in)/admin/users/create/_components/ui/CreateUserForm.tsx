import { UserPlus } from 'lucide-react';

import { SpecDatePicker } from '@/components/SpecComponents/SpecDatePicker';
import { SpecForm } from '@/components/SpecComponents/SpecForm';
import { SpecInput } from '@/components/SpecComponents/SpecInput';
import { SpecPassword } from '@/components/SpecComponents/SpecPassword';
import { SpecSelect } from '@/components/SpecComponents/SpecSelect';
import { SpecTextarea } from '@/components/SpecComponents/SpecTextarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/hooks/useLanguage';

type CreateUserFormProps = {
  form?: any; // Accept form as optional prop
  onSubmit: (data: any) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  fillTestData?: () => void;
  t?: (key: string) => string;
};

export default function CreateUserForm({ form, onSubmit, error, fillTestData, t: tProp }: CreateUserFormProps) {
  const { t: tHook } = useLanguage();
  const t = tProp || tHook;

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Test Data Button - Only visible in development */}
      {import.meta.env.DEV && fillTestData && (
        <div className="mb-4">
          <Button
            type="button"
            variant="outline"
            onClick={fillTestData}
            className="bg-yellow-50 border-yellow-200 text-yellow-800 hover:bg-yellow-100"
          >
            {t('users.fillTestData')}
          </Button>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            {t('jobSeeker.createJobSeeker')}
          </CardTitle>
          <CardDescription>
            {t('users.createUserDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <SpecForm form={form} onSubmit={onSubmit}>
            {/* Authentication Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{t('users.authInfo')}</h3>
                <Separator className="flex-1" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'email',
                    label: t('users.emailRequired'),
                    isRequired: true,
                  }}
                  type="email"
                  placeholder="example@email.com"
                />

                <SpecPassword
                  formProps={{
                    form,
                    fieldName: 'password',
                    label: t('users.passwordRequired'),
                    isRequired: true,
                  }}
                  placeholder="パスワードを入力"
                />
              </div>
            </div>

            {/* Basic Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{t('users.basicInfo')}</h3>
                <Separator className="flex-1" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.last_name',
                    label: t('users.lastNameRequired'),
                    isRequired: true,
                  }}
                  placeholder="姓を入力"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.first_name',
                    label: t('users.firstNameRequired'),
                    isRequired: true,
                  }}
                  placeholder="名を入力"
                />

                <SpecDatePicker
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.date_of_birth',
                    label: t('users.dateOfBirthRequired'),
                    isRequired: true,
                  }}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.gender',
                    label: t('users.genderRequired'),
                    isRequired: true,
                  }}
                  options={[
                    { value: 'male', label: t('users.male') },
                    { value: 'female', label: t('users.female') },
                  ]}
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.phone',
                    label: t('users.phoneRequired'),
                    isRequired: true,
                  }}
                  type="tel"
                  placeholder="09012345678"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.nationality',
                    label: t('users.nationalityRequired'),
                    isRequired: true,
                  }}
                  placeholder="国籍を入力"
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.residence_status',
                    label: t('users.residenceStatusRequired'),
                    isRequired: true,
                  }}
                  options={[
                    { value: 'permanent_resident', label: t('users.permanentResident') },
                    { value: 'long_term_resident', label: t('users.longTermResident') },
                    { value: 'spouse_of_japanese', label: t('users.spouseOfJapanese') },
                    { value: 'spouse_of_permanent', label: t('users.spouseOfPermanent') },
                    { value: 'engineer_specialist', label: t('users.engineerSpecialist') },
                    { value: 'care_worker', label: t('users.careWorker') },
                    { value: 'specified_skilled_1', label: t('users.specifiedSkilled1') },
                    { value: 'specified_skilled_2', label: t('users.specifiedSkilled2') },
                    { value: 'student', label: t('users.student') },
                    { value: 'family_stay', label: t('users.familyStay') },
                    { value: 'specified_activity', label: t('users.specifiedActivity') },
                    { value: 'other', label: t('users.other') },
                  ]}
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.postal_code',
                    label: t('users.postalCodeRequired'),
                    isRequired: true,
                  }}
                  placeholder="1234567"
                  maxLength={7}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.jp_conversation',
                    label: t('users.jpConversationRequired'),
                    isRequired: true,
                  }}
                  options={[
                    { value: 'native', label: t('users.native') },
                    { value: 'business', label: t('users.business') },
                    { value: 'daily', label: t('users.daily') },
                    { value: 'simple', label: t('users.simple') },
                    { value: 'greetings_only', label: t('users.greetingsOnly') },
                  ]}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerProfile.jp_read_write',
                    label: t('users.jpReadWriteRequired'),
                    isRequired: true,
                  }}
                  options={[
                    { value: 'can', label: t('users.can') },
                    { value: 'studying', label: t('users.studying') },
                    { value: 'cannot', label: t('users.cannot') },
                  ]}
                />
              </div>
            </div>

            {/* Admin Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{t('users.adminInfo')}</h3>
                <Separator className="flex-1" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.marital_status',
                    label: t('users.maritalStatus'),
                  }}
                  options={[
                    { value: 'single', label: t('users.single') },
                    { value: 'married', label: t('users.married') },
                  ]}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.living_situation',
                    label: t('users.livingSituation'),
                  }}
                  options={[
                    { value: 'single', label: t('users.livingAlone') },
                    { value: 'living_together', label: t('users.livingTogether') },
                  ]}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.family_employment_status',
                    label: t('users.familyEmploymentStatus'),
                  }}
                  options={[
                    { value: 'employed_family', label: t('users.employedFamily') },
                    { value: 'no_employed_family', label: t('users.noEmployedFamily') },
                  ]}
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.family_composition',
                    label: t('users.familyComposition'),
                  }}
                  placeholder="家族構成を入力"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.home_country_address',
                    label: t('users.homeCountryAddress'),
                  }}
                  placeholder="母国の住所を入力"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.home_country_national_id',
                    label: t('users.homeCountryNationalId'),
                  }}
                  placeholder="母国の国民IDを入力"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.reason_for_japan',
                    label: t('users.reasonForJapan'),
                  }}
                  placeholder="来日理由を入力"
                />

                <SpecDatePicker
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.japan_entry_date',
                    label: t('users.japanEntryDate'),
                  }}
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.current_annual_income',
                    label: t('users.currentAnnualIncome'),
                  }}
                  type="number"
                  placeholder="年収を入力"
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.current_monthly_income',
                    label: t('users.currentMonthlyIncome'),
                  }}
                  type="number"
                  placeholder="月収を入力"
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.remittance',
                    label: t('users.remittance'),
                  }}
                  options={[
                    { value: 'true', label: t('users.yes') },
                    { value: 'false', label: t('users.no') },
                  ]}
                />

                <SpecSelect
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.remittance_frequency',
                    label: t('users.remittanceFrequency'),
                  }}
                  options={[
                    { value: 'weekly', label: t('users.weekly') },
                    { value: 'biweekly', label: t('users.biweekly') },
                    { value: 'monthly', label: t('users.monthly') },
                  ]}
                />

                <SpecInput
                  formProps={{
                    form,
                    fieldName: 'jobSeekerAdmin.average_remittance_amount',
                    label: t('users.averageRemittanceAmount'),
                  }}
                  type="number"
                  placeholder="平均送金額を入力"
                />
              </div>

              <SpecTextarea
                formProps={{
                  form,
                  fieldName: 'jobSeekerAdmin.progress_notes',
                  label: t('users.progressNotes'),
                }}
                rows={4}
                placeholder="進捗メモを入力"
              />
            </div>

          </SpecForm>
        </CardContent>
      </Card>
    </div>
  );
}

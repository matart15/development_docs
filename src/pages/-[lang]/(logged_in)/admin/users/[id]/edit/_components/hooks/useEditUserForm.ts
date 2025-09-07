import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { jobSeekerAdminInsertSchema, jobSeekerProfilesInsertSchema } from '@/__generated__/schema';
import { useUpdateJobSeekerAdmin } from '@/hooks/db/job_seeker_admin/mutations/useUpdateJobSeekerAdmin';
import { useUpdateJobSeekerProfile } from '@/hooks/db/job_seeker_profiles/mutations/useUpdateJobSeekerProfile';
import { useLanguage } from '@/hooks/useLanguage';
import { generateUserTestData } from '@/lib/utils/testData';
import { useNavigate } from '@/router';

// Form validation schema for editing
const editUserSchema = z.object({
  jobSeekerProfile: jobSeekerProfilesInsertSchema.omit({ account_id: true }),
  jobSeekerAdmin: jobSeekerAdminInsertSchema.omit({ account_id: true }),
});

type EditUserFormData = z.infer<typeof editUserSchema>;

// eslint-disable-next-line no-restricted-syntax
export function useEditUserForm(accountId: string, preparedData: EditUserFormData | null) {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const updateJobSeekerProfileMutation = useUpdateJobSeekerProfile();
  const updateJobSeekerAdminMutation = useUpdateJobSeekerAdmin();

  // Create form with prepared data when available
  const form = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema),
    defaultValues: preparedData || {
      jobSeekerProfile: {
        last_name: '',
        first_name: '',
        date_of_birth: '',
        gender: undefined,
        phone: '',
        nationality: '',
        residence_status: undefined,
        postal_code: '',
        jp_conversation: undefined,
        jp_read_write: undefined,
        jlpt: 'none',
        email: '',
        address_line: '',
        nearest_station: '',
        prefecture: '',
        employment_status: undefined,
        desired_employment_types: [],
        desired_job_types: [],
        desired_salary: undefined,
        desired_work_locations: [],
        commuting_method: undefined,
        notes: '',
        preferred_contact_times: [],
        contact_methods: [],
        relocation_possible: undefined,
        emergency_contact: undefined,
        other_languages: [],
        residence_card_number: '',
        residence_expiration: '',
        passport_number: '',
        passport_expiration: '',
        profile_photo_url: '',
        residence_card_front_url: '',
        residence_card_back_url: '',
        en_conversation: undefined,
      },
      jobSeekerAdmin: {
        marital_status: undefined,
        living_situation: undefined,
        family_employment_status: undefined,
        family_composition: '',
        home_country_address: '',
        home_country_national_id: '',
        home_country_contact: undefined,
        reason_for_japan: '',
        japan_entry_date: '',
        current_annual_income: undefined,
        current_monthly_income: undefined,
        remittance: undefined,
        remittance_frequency: undefined,
        average_remittance_amount: undefined,
        progress_notes: '',
        coordinator_user_id: undefined,
      },
    },
  });

  const fillTestData = async () => {
    const testData = generateUserTestData();

    Object.entries(testData).forEach(([sectionKey, sectionData]) => {
      if (sectionData) {
        Object.entries(sectionData).forEach(([key, value]) => {
          form.setValue(`${sectionKey}.${key}` as any, value);
        });
      }
    });

    toast.success(t('users.testDataFilled'));
  };

  const onSubmit = async (data: EditUserFormData) => {
    try {
      // Update both profile and admin data
      await Promise.all([
        updateJobSeekerProfileMutation.mutateAsync({
          account_id: accountId,
          ...data.jobSeekerProfile,
        }),
        updateJobSeekerAdminMutation.mutateAsync({
          account_id: accountId,
          ...data.jobSeekerAdmin,
        }),
      ]);

      toast.success(t('users.updateSuccess'));
      navigate('/:lang?/admin/users', { params: { lang: language } });
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error(t('users.updateError'));
    }
  };

  return {
    form,
    onSubmit,
    fillTestData,
  };
}

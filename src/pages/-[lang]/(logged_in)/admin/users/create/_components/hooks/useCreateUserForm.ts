import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { jobSeekerAdminInsertSchema, jobSeekerProfilesInsertSchema } from '@/__generated__/schema';
import { useLanguage } from '@/hooks/useLanguage';

// Form validation schema
const createUserSchema = z.object({
  email: z.string().email('有効なメールアドレスを入力してください'),
  password: z.string().min(6, 'パスワードは6文字以上で入力してください'),
  jobSeekerProfile: jobSeekerProfilesInsertSchema,
  jobSeekerAdmin: jobSeekerAdminInsertSchema,
});

type CreateUserFormData = z.infer<typeof createUserSchema>;

function generateRandomTestData(): Partial<CreateUserFormData> {
  const randomSuffix = Math.floor(Math.random() * 10000);
  const randomYear = 1990 + Math.floor(Math.random() * 34); // 1990-2023
  const randomMonth = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
  const randomDay = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
  const randomBirthYear = 1980 + Math.floor(Math.random() * 30); // 1980-2009
  const randomBirthMonth = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
  const randomBirthDay = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');

  const genders = ['male', 'female'] as const;
  const residenceStatuses = ['permanent_resident', 'long_term_resident', 'spouse_of_japanese', 'spouse_of_permanent', 'engineer_specialist', 'care_worker', 'specified_skilled_1', 'specified_skilled_2', 'student', 'family_stay', 'specified_activity', 'other'] as const;
  const conversationLevels = ['native', 'business', 'daily', 'simple', 'greetings_only'] as const;
  const readingLevels = ['can', 'studying', 'cannot'] as const;
  const maritalStatuses = ['single', 'married'] as const;
  const livingSituations = ['single', 'living_together'] as const;
  const familyEmploymentStatuses = ['employed_family', 'no_employed_family'] as const;
  const remittanceFrequencies = ['weekly', 'biweekly', 'monthly'] as const;
  const commutingMethods = ['car', 'motorcycle', 'bicycle', 'walking'] as const;

  const firstNames = ['太郎', '花子', '次郎', '美咲', '健太', '愛子', '翔太', '優子', '大輔', '恵美'];
  const lastNames = ['田中', '佐藤', '鈴木', '高橋', '渡辺', '伊藤', '山本', '中村', '小林', '加藤'];
  const nationalities = ['中国', '韓国', 'ベトナム', 'フィリピン', 'ネパール', 'インド', 'バングラデシュ', 'スリランカ', 'ミャンマー', 'カンボジア'];

  const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)]!;
  const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)]!;
  const randomNationality = nationalities[Math.floor(Math.random() * nationalities.length)]!;

  return {
    email: `jobseeker${randomSuffix}@example.com`,
    password: 'Ab123456',
    jobSeekerProfile: {
      last_name: randomLastName,
      first_name: randomFirstName,
      date_of_birth: `${randomBirthYear}-${randomBirthMonth}-${randomBirthDay}`,
      gender: genders[Math.floor(Math.random() * genders.length)]!,
      phone: `090${String(10000000 + Math.floor(Math.random() * 90000000))}`,
      nationality: randomNationality,
      residence_status: residenceStatuses[Math.floor(Math.random() * residenceStatuses.length)]!,
      postal_code: String(1000000 + Math.floor(Math.random() * 9000000)),
      jp_conversation: conversationLevels[Math.floor(Math.random() * conversationLevels.length)]!,
      jp_read_write: readingLevels[Math.floor(Math.random() * readingLevels.length)]!,
      jlpt: 'none',
      email: `jobseeker${randomSuffix}@example.com`,
      account_id: '', // Will be set by the form
      address_line: `東京都渋谷区渋谷${randomSuffix}-${randomSuffix}-${randomSuffix}`,
      nearest_station: '渋谷駅',
      prefecture: '東京都',
      employment_status: Math.random() > 0.5 ? 'employed' : 'unemployed',
      desired_employment_types: ['full_time', 'part_time'],
      desired_job_types: ['エンジニア', 'デザイナー', '営業'],
      desired_salary: 300000 + Math.floor(Math.random() * 700000),
      desired_work_locations: ['東京都', '神奈川県', '埼玉県'],
      commuting_method: commutingMethods[Math.floor(Math.random() * commutingMethods.length)]!,
      notes: '積極的に新しいことにチャレンジしたいです。',
      preferred_contact_times: ['morning', 'afternoon'],
      contact_methods: ['email', 'phone'],
      relocation_possible: Math.random() > 0.5,
      emergency_contact: {
        name: `${randomLastName}${randomFirstName}`,
        relationship: '家族',
        phone: `080${String(10000000 + Math.floor(Math.random() * 90000000))}`,
        email: `emergency${randomSuffix}@example.com`,
      },
      other_languages: [
        { language: '英語', level: '中級' },
        { language: '中国語', level: '初級' },
      ],
      residence_card_number: `AB${String(10000000000 + Math.floor(Math.random() * 90000000000)).slice(0, 10)}`,
      residence_expiration: `${randomYear + 3}-${randomMonth}-${randomDay}`,
      passport_number: `A${String(100000000 + Math.floor(Math.random() * 900000000))}`,
      passport_expiration: `${randomYear + 5}-${randomMonth}-${randomDay}`,
      profile_photo_url: null,
      residence_card_front_url: null,
      residence_card_back_url: null,
      en_conversation: conversationLevels[Math.floor(Math.random() * conversationLevels.length)],
    },
    jobSeekerAdmin: {
      account_id: '', // Will be set by the form
      marital_status: maritalStatuses[Math.floor(Math.random() * maritalStatuses.length)],
      living_situation: livingSituations[Math.floor(Math.random() * livingSituations.length)],
      family_employment_status: familyEmploymentStatuses[Math.floor(Math.random() * familyEmploymentStatuses.length)],
      family_composition: '両親、兄弟2人',
      home_country_address: `${randomNationality}の住所${randomSuffix}`,
      home_country_national_id: `ID${String(100000000 + Math.floor(Math.random() * 900000000))}`,
      home_country_contact: {
        name: `${randomLastName}${randomFirstName}`,
        relationship: '親',
        phone: `+81${String(10000000000 + Math.floor(Math.random() * 90000000000))}`,
      },
      reason_for_japan: '仕事のため、勉強のため',
      japan_entry_date: `${randomYear - 2}-${randomMonth}-${randomDay}`,
      current_annual_income: 3000000 + Math.floor(Math.random() * 7000000),
      current_monthly_income: 250000 + Math.floor(Math.random() * 500000),
      remittance: Math.random() > 0.5,
      remittance_frequency: remittanceFrequencies[Math.floor(Math.random() * remittanceFrequencies.length)],
      average_remittance_amount: 50000 + Math.floor(Math.random() * 200000),
      progress_notes: '日本語学習を継続中。就職活動を積極的に行っている。',
      coordinator_user_id: null,
    },
  };
}

type UseCreateUserFormProps = {
  onSubmit: (data: CreateUserFormData) => Promise<void>;
};

export function useCreateUserForm({ onSubmit }: UseCreateUserFormProps) {
  const { t } = useLanguage();
  const form = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      email: '',
      password: '',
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
        jlpt: 'none', // Default value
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

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await onSubmit(data);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  });

  const fillTestData = async () => {
    const testData = generateRandomTestData();

    // Reset form with the new values - this ensures all components re-render
    form.reset(testData);

    toast.success(t('users.testDataFilled'));
  };

  return {
    form,
    handleSubmit,
    fillTestData,
  };
}

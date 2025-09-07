import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { SpecForm } from '@/components/SpecComponents/SpecForm';
import { SpecInput } from '@/components/SpecComponents/SpecInput';
import { SpecSelect } from '@/components/SpecComponents/SpecSelect';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/hooks/useLanguage';
import { useNavigate } from '@/router';

type FilterFormData = {
  search: string;
  nationality: string;
  residence_status: string;
  gender: string;
  prefecture: string;
  address_line: string;
  nearest_station: string;
  jlpt: string;
  jp_conversation: string;
  jp_read_write: string;
  en_conversation: string;
  employment_status: string;
  commuting_method: string;
  age_from: string;
  age_to: string;
  residence_expiration_from: string;
  residence_expiration_to: string;
};

type SearchInputProps = {
  initialIsOpen: boolean;
  params: Record<string, string>;
};

export function SearchInput({ initialIsOpen, params }: SearchInputProps) {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(initialIsOpen);

  const form = useForm<FilterFormData>({
    defaultValues: {
      search: params.search || '',
      nationality: params.nationality || '',
      residence_status: params.residence_status || '',
      gender: params.gender || '',
      prefecture: params.prefecture || '',
      address_line: params.address_line || '',
      nearest_station: params.nearest_station || '',
      jlpt: params.jlpt || '',
      jp_conversation: params.jp_conversation || '',
      jp_read_write: params.jp_read_write || '',
      en_conversation: params.en_conversation || '',
      employment_status: params.employment_status || '',
      commuting_method: params.commuting_method || '',
      age_from: params.age_from || '',
      age_to: params.age_to || '',
      residence_expiration_from: params.residence_expiration_from || '',
      residence_expiration_to: params.residence_expiration_to || '',
    },
  });

  const handleSearch = (data: FilterFormData) => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', '1'); // Reset to first page

    // Add non-empty values to search params
    if (data.search?.trim()) {
      searchParams.set('search', data.search.trim());
    }
    if (data.nationality?.trim()) {
      searchParams.set('nationality', data.nationality.trim());
    }
    if (data.residence_status?.trim()) {
      searchParams.set('residence_status', data.residence_status.trim());
    }
    if (data.gender?.trim()) {
      searchParams.set('gender', data.gender.trim());
    }
    if (data.prefecture?.trim()) {
      searchParams.set('prefecture', data.prefecture.trim());
    }
    if (data.address_line?.trim()) {
      searchParams.set('address_line', data.address_line.trim());
    }
    if (data.nearest_station?.trim()) {
      searchParams.set('nearest_station', data.nearest_station.trim());
    }
    if (data.jlpt?.trim()) {
      searchParams.set('jlpt', data.jlpt.trim());
    }
    if (data.jp_conversation?.trim()) {
      searchParams.set('jp_conversation', data.jp_conversation.trim());
    }
    if (data.jp_read_write?.trim()) {
      searchParams.set('jp_read_write', data.jp_read_write.trim());
    }
    if (data.en_conversation?.trim()) {
      searchParams.set('en_conversation', data.en_conversation.trim());
    }
    if (data.employment_status?.trim()) {
      searchParams.set('employment_status', data.employment_status.trim());
    }
    if (data.commuting_method?.trim()) {
      searchParams.set('commuting_method', data.commuting_method.trim());
    }
    if (data.age_from?.trim()) {
      searchParams.set('age_from', data.age_from.trim());
    }
    if (data.age_to?.trim()) {
      searchParams.set('age_to', data.age_to.trim());
    }
    if (data.residence_expiration_from?.trim()) {
      searchParams.set('residence_expiration_from', data.residence_expiration_from.trim());
    }
    if (data.residence_expiration_to?.trim()) {
      searchParams.set('residence_expiration_to', data.residence_expiration_to.trim());
    }

    // Navigate with the new parameters
    const params = Object.fromEntries(searchParams.entries());
    navigate({
      pathname: '/:lang?/admin/users',
      search: `?${searchParams.toString()}`,
    }, {
      params: { ...params, lang: language },
    });
  };

  const handleClear = () => {
    form.reset();
    // Navigate to the page with only page parameter
    navigate({
      pathname: '/:lang?/admin/users',
      search: '?page=1',
    }, {
      params: { lang: language },
    });
  };

  const genderOptions = [
    { label: t('common.male'), value: 'male' },
    { label: t('common.female'), value: 'female' },
  ];

  const residenceStatusOptions = [
    { label: t('common.permanentResident'), value: 'permanent_resident' },
    { label: t('common.longTermResident'), value: 'long_term_resident' },
    { label: t('common.spouseOfJapanese'), value: 'spouse_of_japanese' },
    { label: t('common.spouseOfPermanentResident'), value: 'spouse_of_permanent_resident' },
    { label: t('common.student'), value: 'student' },
    { label: t('common.work'), value: 'work' },
    { label: t('common.other'), value: 'other' },
  ];

  const jlptOptions = [
    { label: t('common.n1'), value: 'n1' },
    { label: t('common.n2'), value: 'n2' },
    { label: t('common.n3'), value: 'n3' },
    { label: t('common.n4'), value: 'n4' },
    { label: t('common.n5'), value: 'n5' },
    { label: t('common.none'), value: 'none' },
  ];

  const conversationLevelOptions = [
    { label: t('common.native'), value: 'native' },
    { label: t('common.business'), value: 'business' },
    { label: t('common.daily'), value: 'daily' },
    { label: t('common.simple'), value: 'simple' },
    { label: t('common.greetingsOnly'), value: 'greetings_only' },
  ];

  const readingWritingLevelOptions = [
    { label: t('common.can'), value: 'can' },
    { label: t('common.studying'), value: 'studying' },
    { label: t('common.cannot'), value: 'cannot' },
  ];

  const employmentStatusOptions = [
    { label: t('common.employed'), value: 'employed' },
    { label: t('common.unemployed'), value: 'unemployed' },
  ];

  const commutingMethodOptions = [
    { label: t('common.car'), value: 'car' },
    { label: t('common.motorcycle'), value: 'motorcycle' },
    { label: t('common.bicycle'), value: 'bicycle' },
    { label: t('common.walking'), value: 'walking' },
  ];

  return (
    <div className="space-y-4 w-full">
      {/* Advanced Search Button */}
      <div className="flex items-center gap-2 w-full">
        <Collapsible open={isFilterOpen} onOpenChange={setIsFilterOpen} className="w-full">
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm">
              {initialIsOpen && (
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
              )}
              {t('common.advancedSearch')}
              {isFilterOpen
                ? (
                    <ChevronUp className="ml-2 h-4 w-4" />
                  )
                : (
                    <ChevronDown className="ml-2 h-4 w-4" />
                  )}
            </Button>
          </CollapsibleTrigger>

          <CollapsibleContent className="mt-2 w-full">
            <div className="border rounded-lg p-2 bg-gray-50 w-full">
              <SpecForm
                form={form}
                onSubmit={handleSearch}
                buttonProps={{
                  text: t('common.search'),
                  noSubmitButton: true,
                  size: 'sm',
                }}
                htmlFormProps={{
                  className: 'space-y-2',
                }}
              >
                <div className="space-y-3">
                  {/* Basic Information */}
                  <div className="flex flex-wrap gap-3">
                    {/* Search */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'search',
                          label: t('common.search'),
                        }}
                        placeholder={t('jobSeeker.searchJobSeekerPlaceholder')}
                      />
                    </div>

                    {/* Gender */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'gender',
                          label: t('common.gender'),
                        }}
                        options={genderOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* Nationality */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'nationality',
                          label: t('common.nationality'),
                        }}
                        placeholder={t('common.nationality')}
                      />
                    </div>

                    {/* Age Range */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'age_from',
                          label: t('common.ageFrom'),
                        }}
                        type="number"
                        placeholder="18"
                      />
                    </div>

                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'age_to',
                          label: t('common.ageTo'),
                        }}
                        type="number"
                        placeholder="65"
                      />
                    </div>
                  </div>

                  {/* Residence Information */}
                  <div className="flex flex-wrap gap-3">
                    {/* Residence Status */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'residence_status',
                          label: t('common.residenceStatus'),
                        }}
                        options={residenceStatusOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* Residence Expiration */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'residence_expiration_from',
                          label: t('common.residenceExpirationFrom'),
                        }}
                        type="date"
                      />
                    </div>

                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'residence_expiration_to',
                          label: t('common.residenceExpirationTo'),
                        }}
                        type="date"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex flex-wrap gap-3">
                    {/* Prefecture */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'prefecture',
                          label: t('common.prefecture'),
                        }}
                        placeholder={t('common.prefecture')}
                      />
                    </div>

                    {/* Address Line */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'address_line',
                          label: t('common.address'),
                        }}
                        placeholder={t('common.address')}
                      />
                    </div>

                    {/* Nearest Station */}
                    <div className="w-64">
                      <SpecInput
                        formProps={{
                          form,
                          fieldName: 'nearest_station',
                          label: t('common.nearestStation'),
                        }}
                        placeholder={t('common.nearestStation')}
                      />
                    </div>
                  </div>

                  {/* Language Levels */}
                  <div className="flex flex-wrap gap-3">
                    {/* JLPT */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'jlpt',
                          label: t('common.jlpt'),
                        }}
                        options={jlptOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* Japanese Conversation */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'jp_conversation',
                          label: t('common.japaneseConversation'),
                        }}
                        options={conversationLevelOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* Japanese Reading/Writing */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'jp_read_write',
                          label: t('common.japaneseReadingWriting'),
                        }}
                        options={readingWritingLevelOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* English Conversation */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'en_conversation',
                          label: t('common.englishConversation'),
                        }}
                        options={conversationLevelOptions}
                        useEmptyOption
                      />
                    </div>
                  </div>

                  {/* Preferred Conditions */}
                  <div className="flex flex-wrap gap-3">
                    {/* Employment Status */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'employment_status',
                          label: t('common.employmentStatus'),
                        }}
                        options={employmentStatusOptions}
                        useEmptyOption
                      />
                    </div>

                    {/* Commuting Method */}
                    <div className="w-64">
                      <SpecSelect
                        formProps={{
                          form,
                          fieldName: 'commuting_method',
                          label: t('common.commutingMethod'),
                        }}
                        options={commutingMethodOptions}
                        useEmptyOption
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2 border-t">
                  <Button
                    type="submit"
                    size="sm"
                  >
                    {t('common.search')}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClear}
                    size="sm"
                  >
                    <X className="mr-2 h-4 w-4" />
                    {t('common.clearFilters')}
                  </Button>
                </div>
              </SpecForm>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}

import { LoadingUI } from '@/components/container_allowed/LoadingUI';
import { useLanguage } from '@/hooks/useLanguage';
import { useNavigate } from '@/router';

import { useGetDbData } from '../hooks/useGetDbData';
import { SearchInput } from '../ui/SearchInput';
import { UsersHeader } from '../ui/UsersHeader';
import { UsersTable } from '../ui/UsersTable';

type UsersContainerProps = {
  changeSearchParam: (params: Record<string, string | null>) => void;
  params: Record<string, string>;
};

export function UsersContainer({ changeSearchParam, params }: UsersContainerProps) {
  const navigate = useNavigate();
  const { tableProps, isLoading } = useGetDbData({ changeSearchParam, params });
  const { language } = useLanguage();

  // Step 2: Container prepares data, display loading/error, only render form container with good data
  if (isLoading) {
    return <LoadingUI />;
  }

  // Step 2: Container prepares data, check if there are any filter values
  const hasFilterValues = Boolean(
    params.search
    || params.nationality
    || params.residence_status
    || params.gender
    || params.prefecture
    || params.address_line
    || params.nearest_station
    || params.jlpt
    || params.jp_conversation
    || params.jp_read_write
    || params.en_conversation
    || params.employment_status
    || params.commuting_method
    || params.age_from
    || params.age_to
    || params.residence_expiration_from
    || params.residence_expiration_to,
  );

  const handleCreateClick = () => {
    navigate('/:lang?/admin/users/create', { params: { lang: language } });
  };

  return (
    <div className="container mx-auto py-6">
      <UsersHeader onCreateClick={handleCreateClick} />

      <div className="flex items-center gap-4 mb-4 w-full">
        <SearchInput
          key={JSON.stringify(params)}
          initialIsOpen={hasFilterValues}
          params={params}
        />
      </div>

      <UsersTable
        columns={tableProps.columns}
        table={tableProps.table}
        onRowClick={({ row }) => {
          const accountId = row.original.account_id;
          navigate('/:lang?/admin/users/:id', { params: { lang: language, id: accountId } });
        }}
      />
    </div>
  );
}

import { usePredefinedTableProps } from '@/components/extra/data-table';
import { QUERY_KEYS } from '@/lib/const';
import { usePaginatedQuery } from '@/lib/usePaginatedQuery';

import { useColumns } from './columns';

type UseGetDbDataParams = {
  changeSearchParam: (params: Record<string, string | null>) => void;
  params: Record<string, string>;
};

export const useGetDbData = ({
  changeSearchParam,
  params,
}: UseGetDbDataParams) => {
  const {
    queryResult: { data: queryResult, isLoading },
    pagination: { page, size, count },
  } = usePaginatedQuery({
    queryFn: () =>

      ({
        data: [],
        count: 0,
      }),
    queryKey: [...QUERY_KEYS.jobSeekerProfiles(), params],
  });

  const columns = useColumns();
  const tableProps = usePredefinedTableProps({
    columns,
    data: queryResult?.data ?? [],
    identifierFieldKey: 'account_id',
    pagination: {
      onPageChange: (paginationState) => {
        changeSearchParam({ page: `${paginationState.pageIndex + 1}` });
      },
      pageCount: Math.ceil(count / size),
      pageIndex: page - 1,
      pageSize: size,
    },
  });

  return { isLoading, tableProps };
};

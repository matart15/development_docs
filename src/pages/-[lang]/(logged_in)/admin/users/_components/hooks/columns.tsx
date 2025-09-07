import type { ColumnDef } from '@tanstack/react-table';

import type { Database } from '@/__generated__/database';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';

type JobSeekerProfile = Database['public']['Tables']['job_seeker_profiles']['Row'];

export const useColumns = (): ColumnDef<JobSeekerProfile>[] => {
  const { t } = useLanguage();

  return [
    {
      accessorKey: 'last_name',
      header: t('users.lastName'),
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('last_name')}</div>
      ),
    },
    {
      accessorKey: 'first_name',
      header: t('users.firstName'),
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('first_name')}</div>
      ),
    },
    {
      accessorKey: 'email',
      header: t('users.email'),
      cell: ({ row }) => (
        <div>{row.getValue('email')}</div>
      ),
    },
    {
      accessorKey: 'nationality',
      header: t('users.nationality'),
      cell: ({ row }) => (
        <div>{row.getValue('nationality')}</div>
      ),
    },
    {
      accessorKey: 'residence_status',
      header: t('users.residenceStatus'),
      cell: ({ row }) => {
        const status = row.getValue('residence_status') as string;
        return (
          <Badge variant="secondary">
            {status}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'gender',
      header: t('users.gender'),
      cell: ({ row }) => {
        const gender = row.getValue('gender') as string;
        return (
          <Badge variant="outline">
            {gender === 'male' ? t('users.male') : t('users.female')}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'created_at',
      header: t('users.created'),
      cell: ({ row }) => {
        const date = new Date(row.getValue('created_at') as string);
        return <div>{date.toLocaleDateString()}</div>;
      },
    },
  ];
};

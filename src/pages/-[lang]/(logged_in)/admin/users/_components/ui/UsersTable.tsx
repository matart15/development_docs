import type { ColumnDef, Row, Table as TableType } from '@tanstack/react-table';
import type { z } from 'zod';

import type { jobSeekerProfilesRowSchema } from '@/__generated__/schema';
import { DataTable } from '@/components/extra/data-table';
import { useLanguage } from '@/hooks/useLanguage';

type JobSeekerProfile = z.infer<typeof jobSeekerProfilesRowSchema>;

type UsersTableProps = {
  columns: ColumnDef<JobSeekerProfile, any>[];
  table: TableType<JobSeekerProfile>;
  onRowClick?: ({ row }: { row: Row<JobSeekerProfile> }) => void;
};

export function UsersTable({ columns, table, onRowClick }: UsersTableProps) {
  const { t } = useLanguage();

  return (
    <DataTable
      columns={columns}
      table={table}
      rows={onRowClick ? { onRowClick } : undefined}
      renderTableTop={({ table }) => {
        const selectedRows = table.getFilteredSelectedRowModel().rows.length;
        const totalRows = table.getFilteredRowModel().rows.length;

        return (
          <div className="flex items-center gap-2">
            {selectedRows > 0 && (
              <span className="text-sm text-muted-foreground">
                {t('table.rowsSelected', { selected: selectedRows, total: totalRows })}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}

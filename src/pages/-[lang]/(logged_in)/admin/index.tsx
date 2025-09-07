import { useLanguage } from '@/hooks/useLanguage';

export default function AdminDashboard() {
  const { t } = useLanguage();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            {t('admin.companyManagement')}
          </h3>
          <p className="text-blue-700">企業の登録・編集・削除</p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            {t('admin.userManagement')}
          </h3>
          <p className="text-green-700">求職者の登録・編集・削除</p>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">
            {t('admin.jobManagement')}
          </h3>
          <p className="text-purple-700">求人の作成・編集・削除</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">最近の活動</h2>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-600">{t('admin.developmentInProgress')}</p>
        </div>
      </div>
    </>
  );
}

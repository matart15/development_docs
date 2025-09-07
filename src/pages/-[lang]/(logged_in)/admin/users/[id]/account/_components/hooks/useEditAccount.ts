export function useEditAccount() {
  // Get account ID from URL params
  const accountId = window.location.pathname.split('/')[4]; // /ja/admin/users/[id]/account

  // Fetch user data only if accountId exists

  return {
    accountId,
    isLoading: false,
    error: null,
  };
}

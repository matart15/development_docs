type LoadingProps = {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
};

/**
 * Reusable loading component
 */
export function Loading({ message = '読み込み中...', size = 'md' }: LoadingProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className={`animate-spin rounded-full ${sizeClasses[size]} border-b-2 border-blue-700 mx-auto`}></div>
        <p className="mt-2 text-gray-600">{message}</p>
      </div>
    </div>
  );
}

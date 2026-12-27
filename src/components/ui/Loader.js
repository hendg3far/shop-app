export default function Loader() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex justify-center py-16"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-pink" />
    </div>
  );
}

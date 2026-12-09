export default function Loading() {
  return (
    <main
      role="status"
      aria-label="Loading page"
      className="flex min-h-[70vh] items-center justify-center bg-brisk-mist"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-brisk-steel/20 border-t-brisk-cyan" />
    </main>
  );
}

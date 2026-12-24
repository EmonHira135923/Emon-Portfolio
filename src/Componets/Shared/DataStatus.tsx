interface DataStatusProps {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  emptyMessage?: string;
}

const DataStatus = ({
  loading = false,
  error,
  empty = false,
  emptyMessage = "No portfolio data is available.",
}: DataStatusProps) => {
  if (loading) {
    return (
      <div className="w-full py-12 text-center text-sm font-semibold tracking-widest uppercase text-white/40">
        Loading portfolio data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full rounded-xl border border-red-400/20 bg-red-500/[0.06] px-5 py-4 text-center text-sm text-red-300">
        {error}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="w-full rounded-xl border border-white/[0.07] bg-white/[0.03] px-5 py-4 text-center text-sm text-white/40">
        {emptyMessage}
      </div>
    );
  }

  return null;
};

export default DataStatus;

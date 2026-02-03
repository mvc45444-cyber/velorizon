const Input = ({
  label,
  type = 'text',
  error,
  className = '',
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full rounded-lg border px-3 py-2 text-sm bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 ${error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
            : 'border-slate-700 focus:border-cyan-500'
          }`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;

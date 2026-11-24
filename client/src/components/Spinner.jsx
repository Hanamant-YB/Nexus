const Spinner = ({ size = "md", text = "" }) => {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-10 h-10 border-[3px]",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${sizes[size]} rounded-full border-gray-700
          border-t-indigo-500 animate-spin`}
      />
      {text && (
        <span className="text-gray-400 text-sm">{text}</span>
      )}
    </div>
  );
};

export default Spinner;
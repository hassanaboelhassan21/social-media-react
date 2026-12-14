import type { ComponentProps, ReactNode } from "react";

type AuthInputProps = ComponentProps<"input"> & {
  icon: ReactNode;
  error?: string; 
};

export default function AuthInput({ icon, error, ...rest }: AuthInputProps) {
  
  const borderClass = error
    ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
    : "border-neutral-700 focus:border-blue-500 focus:ring-blue-500/30";

  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-neutral-400">
          {icon}
        </span>

        <input
          {...rest}
          className={`w-full rounded-xl border bg-neutral-800 py-3.5 pl-12 pr-4 text-white color-scheme:dark placeholder:text-neutral-400 focus:outline-none focus:ring-2 ${borderClass}`}
        />
      </div>

      {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
}

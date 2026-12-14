import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type AuthSelectProps = ComponentProps<"select"> & {
  icon: ReactNode;
  error?: string;
};

export default function AuthSelect({
  icon,
  error,
  children,
  ...rest
}: AuthSelectProps) {
  const borderClass = error
    ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
    : "border-neutral-700 focus:border-blue-500 focus:ring-blue-500/30";

  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-neutral-400">
          {icon}
        </span>

        <select
          {...rest}
          className={`w-full appearance-none rounded-xl border bg-neutral-800 py-3.5 pl-12 pr-10 text-white [color-dark] focus:outline-none focus:ring-2 ${borderClass}`}
        >
          {children}
        </select>

        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-neutral-400">
          <ChevronDown size={18} />
        </span>
      </div>

      {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
}

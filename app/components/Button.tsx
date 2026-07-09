import type { ButtonProps } from "@/types";

export default function Button({
  children,
  href,
  variant = "primary",
}: ButtonProps) {
  const baseClasses =
    "rounded-xl px-6 py-3 font-semibold transition inline-flex items-center justify-center";

  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-slate-300 text-slate-900 hover:bg-slate-100",
  };

  const className = `${baseClasses} ${variantClasses[variant]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return <button className={className}>{children}</button>;
}
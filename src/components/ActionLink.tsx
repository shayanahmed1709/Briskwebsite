import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ActionVariant = "blue" | "cyan" | "glass";

type ActionLinkProps = Omit<ComponentProps<typeof Link>, "children"> & {
  variant: ActionVariant;
  frontClassName?: string;
  children: ReactNode;
};

export default function ActionLink({
  variant,
  className = "",
  frontClassName = "",
  children,
  ...props
}: ActionLinkProps) {
  return (
    <Link
      {...props}
      className={`brisk-action brisk-action--${variant} inline-flex ${className}`}
    >
      <span className="brisk-action__shadow" aria-hidden="true" />
      <span className="brisk-action__edge" aria-hidden="true" />
      <span className={`brisk-action__front ${frontClassName}`}>{children}</span>
    </Link>
  );
}

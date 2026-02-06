import type { ReactNode } from "react";

type AppLayoutProps = {
  header?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

const AppLayout = ({ header, children, footer }: AppLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header>{header}</header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer>{footer}</footer>
    </div>
  );
};

export default AppLayout;

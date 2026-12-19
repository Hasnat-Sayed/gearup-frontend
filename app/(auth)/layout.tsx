import { AuthArt } from "@/components/auth/auth-art";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { TopoBackground } from "@/components/shared/topo-background";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <AuthArt />

      <main className="relative isolate flex flex-col px-5 py-5 sm:px-8">
        <TopoBackground pattern="basin" />
        <div className="flex items-center justify-between lg:justify-end">
          <Logo className="lg:hidden" />
          <ThemeToggle />
        </div>
        <div className="mx-auto flex w-full max-w-110 flex-1 flex-col justify-center py-10">
          {children}
        </div>
      </main>
    </div>
  );
}

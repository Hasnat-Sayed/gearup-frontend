import { SessionProvider } from "@/components/auth/session-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getSession } from "@/lib/auth/get-session";

export default async function PublicLayout({ children }: LayoutProps<"/">) {
  const user = await getSession();

  return (
    <SessionProvider user={user}>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar user={user} />
      <main id="content" className="relative isolate flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
    </SessionProvider>
  );
}

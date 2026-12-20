import { SessionProvider } from "@/components/auth/session-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SkipLink } from "@/components/shared/skip-link";
import { getSession } from "@/lib/auth/get-session";

export default async function PublicLayout({ children }: LayoutProps<"/">) {
  const user = await getSession();

  return (
    <SessionProvider user={user}>
      <SkipLink />
      <Navbar user={user} />
      <main id="content" className="relative isolate flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
    </SessionProvider>
  );
}

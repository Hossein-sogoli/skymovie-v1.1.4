import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useRouter } from "next/router";
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();

  const isAdminLogin = router.pathname === "/admin/login";

  const isAdminPanel =
    router.pathname.startsWith("/admin") && !isAdminLogin;
  const isLoginPage = router.pathname === "/login";

  const hideChrome = isAdminPanel || isLoginPage;

  return (
    <SessionProvider session={session}>
      {!hideChrome && <Header />}

      <Component {...pageProps} />

      {!hideChrome && <Footer />}
    </SessionProvider>
  );
}
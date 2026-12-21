import LoginForm from "@/components/LoginForm";
import Head from "next/head";

export default function Login() {
  return (
    <>
      <Head>
        <title>ورود | ثبت نام</title>
        <meta name="description" content="login" />
      </Head>

      <div
        className="relative w-full flex h-screen overflow-hidden bg-gray-950"
        style={{ height: "100dvh" }}
      >
        {/* poster bg */}
        <div className="absolute inset-0 z-0 md:relative md:inset-auto md:w-1/2 h-full md:order-2 overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat animate-float"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('/img/loginBG/posterBG.webp')",
            }}
          ></div>
        </div>

        {/* login form */}
        <div className="relative z-10 w-full md:w-1/2 md:order-1 h-full overflow-y-auto overscroll-contain">
          <LoginForm />
        </div>
      </div>
    </>
  );
}
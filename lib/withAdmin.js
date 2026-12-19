import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export function withAdmin(getServerSidePropsFn) {
  return async (context) => {
    const session = await getServerSession(context.req, context.res, authOptions);

    if (!session || session.user?.role !== "admin") {
      return {
        redirect: {
          destination: "/admin/login",
          permanent: false,
        },
      };
    }

    const safeSession = {
      user: {
        id: session.user.id ?? null,
        name: session.user.name ?? null,
        email: session.user.email ?? null,
        role: session.user.role ?? null,
        image: session.user.image ?? null,
      },
      expires: session.expires ?? null,
    };

    const result = getServerSidePropsFn
      ? await getServerSidePropsFn(context)
      : { props: {} };

    return {
      ...result,
      props: {
        ...(result.props || {}),
        session: safeSession,
      },
    };
  };
}
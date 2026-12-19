import Head from "next/head";
import AdminLayout from "@/components/admin/AdminLayout";
import MovieForm from "@/components/admin/MovieForm";
import { withAdmin } from "@/lib/withAdmin";

function NewMovie({ session }) {
  return (
    <>
      <Head>
        <title>افزودن فیلم جدید | اسکای مووی</title>
      </Head>
      <AdminLayout session={session} active="movies">
        <h1 className="text-2xl font-bold mb-6">افزودن فیلم جدید</h1>
        <MovieForm />
      </AdminLayout>
    </>
  );
}

export const getServerSideProps = withAdmin();

export default NewMovie;
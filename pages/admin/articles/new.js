import Head from "next/head";
import AdminLayout from "@/components/admin/AdminLayout";
import ArticleForm from "@/components/admin/ArticleForm";
import { withAdmin } from "@/lib/withAdmin";

function NewArticle({ session }) {
  return (
    <>
      <Head>
        <title>مقاله جدید | اسکای مووی</title>
      </Head>
      <AdminLayout session={session} active="articles">
        <h1 className="text-2xl font-bold mb-6">انتشار مقاله جدید</h1>
        <ArticleForm />
      </AdminLayout>
    </>
  );
}

export const getServerSideProps = withAdmin();

export default NewArticle;
import PageShell from "@/components/site/PageShell";

export default async function NewsArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  return (
    <PageShell
      title="News"
      description={`Article: ${slug}`}
    />
  );
}

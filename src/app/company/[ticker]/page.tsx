import PageShell from "@/components/site/PageShell";

export default async function CompanyPage({
  params,
}: {
  params: { ticker: string };
}) {
  const { ticker } = params;

  return (
    <PageShell
      title={`Company: ${ticker.toUpperCase()}`}
      description="Company profile, key metrics, and management info will appear here."
    />
  );
}

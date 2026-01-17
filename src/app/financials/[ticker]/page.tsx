import PageShell from "@/components/site/PageShell";

export default async function FinancialsPage({
  params,
}: {
  params: { ticker: string };
}) {
  const { ticker } = params;

  return (
    <PageShell
      title={`Financials: ${ticker.toUpperCase()}`}
      description="Income statement, balance sheet, cash flow and ratios will appear here."
    />
  );
}

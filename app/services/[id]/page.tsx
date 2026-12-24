import { Suspense } from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

async function ServiceDetailsContent({ params }: Props) {
  const { id } = await params;

  return (
    <div>
      <h1>Service ID: {id}</h1>
    </div>
  );
}

export default function ServiceDetails({ params }: Props) {
  return (
    <Suspense fallback={<div>Loading service details...</div>}>
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}

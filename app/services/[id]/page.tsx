type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ServiceDetails({ params }: Props) {
  // Get the id here
  const { id } = await params;

  return (
    <div>
      <h1>Service ID: {id}</h1>
    </div>
  );
}

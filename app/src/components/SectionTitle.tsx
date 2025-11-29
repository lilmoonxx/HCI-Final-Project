export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-lg font-bold text-black mt-6 mb-2 px-4">
      {title.toUpperCase()}
    </h2>
  );
}
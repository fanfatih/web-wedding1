import CurtainReveal from "@/components/CurtainReveal";

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // Mengambil nama dari parameter URL (?to=Nama+Tamu), jika kosong defaultnya "Tamu Undangan"
  const guestName = searchParams.to ? String(searchParams.to).replace(/\+/g, ' ') : "Tamu Undangan";

  return (
    <main className="min-h-screen">
      <CurtainReveal guestName={guestName} />
    </main>
  );
}
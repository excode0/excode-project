import { LibraryView } from "@/components/dashboard/library-view";
import { getLibrary } from "@/services/dashboard";

export const metadata = { title: "My Library" };

export default async function LibraryPage() {
  const library = await getLibrary();
  return <LibraryView items={library} />;
}

import { TeamPreview } from "@/components/team-preview";

// Temporary page to check the setup. Replaced when the home screen is built.
export default function Home() {
  return (
    <main className="mx-auto flex max-w-160 flex-col gap-4 p-4">
      <TeamPreview />
    </main>
  );
}

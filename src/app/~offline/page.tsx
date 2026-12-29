import type { Metadata } from "next";

export const metadata: Metadata = { title: "오프라인" };

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-4 text-center">
      <h1 className="text-h1">인터넷에 연결되어 있지 않아요</h1>
      <p className="text-fg-secondary">연결 상태를 확인한 뒤 다시 시도해 주세요.</p>
    </main>
  );
}

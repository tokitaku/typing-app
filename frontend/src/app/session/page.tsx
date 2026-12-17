import { StudySession } from "@/features/study-session/ui/StudySession";
import type { StudyMode } from "@/shared/types/study";

export default async function SessionPage({
  searchParams
}: {
  searchParams: Promise<{ mode?: string | string[] }>;
}) {
  const { mode: requestedMode } = await searchParams;
  const mode: StudyMode = requestedMode === "review" ? "review" : "learn";

  // モード切り替え時は入力や計測を含むセッション全体を初期化する。
  return <StudySession key={mode} mode={mode} />;
}

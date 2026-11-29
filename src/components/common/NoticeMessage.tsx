import { Alert } from "./Alert"
import type { Notice } from "../../utils/types"

export function NoticeMessage({ notice }: { notice: Notice | null }) {
  if (!notice) return null

  return (
    <Alert
      variant={notice.variant === "error" ? "error" : "info"}
      className="w-full"
    >
      {notice.message}
    </Alert>
  )
}

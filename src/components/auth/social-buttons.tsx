"use client";

import { toast } from "sonner";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.26-.96 2.33-2.04 3.05l3.3 2.56c1.92-1.77 3.02-4.38 3.02-7.47 0-.72-.06-1.41-.18-2.08H12Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.96-.89 6.62-2.42l-3.3-2.56c-.9.6-2.05.96-3.32.96-2.6 0-4.8-1.76-5.6-4.13H3l-3.4 2.64C1.2 19.6 6.2 22 12 22Z" opacity="0" />
      <path fill="#4285F4" d="M12 21.6c2.7 0 4.96-.9 6.62-2.44l-3.3-2.56c-.9.61-2.05.97-3.32.97-2.6 0-4.8-1.75-5.6-4.12H3.02v2.64C4.68 19.52 8.06 21.6 12 21.6Z" />
      <path fill="#FBBC05" d="M6.4 13.45a5.8 5.8 0 0 1 0-3.7V7.1H3.02a9.7 9.7 0 0 0 0 8.78l3.38-2.43Z" />
      <path fill="#EA4335" d="M12 6.28c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.96 3.35 14.7 2.4 12 2.4 8.06 2.4 4.68 4.68 3.02 7.1l3.38 2.65C7.2 7.38 9.4 6.28 12 6.28Z" />
      <path fill="#34A853" d="M12 21.6c2.7 0 4.96-.9 6.62-2.44l-3.3-2.56c-.9.61-2.05.97-3.32.97-2.6 0-4.8-1.75-5.6-4.12H3.02v2.64C4.68 19.52 8.06 21.6 12 21.6Z" />
    </svg>
  );
}

export function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        onClick={() => toast.info("Login Google belum aktif di demo")}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-surface-2/60 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
      >
        <GoogleIcon /> Google
      </button>
      <button
        type="button"
        onClick={() => toast.info("Login Apple belum aktif di demo")}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-surface-2/60 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
      >
        <span className="font-display text-sm"></span> Apple
      </button>
    </div>
  );
}

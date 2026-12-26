import { Toaster } from "sonner";
import "sonner/dist/styles.css";

export default function SiteToaster() {
  return (
    <Toaster
      position="bottom-center"
      theme="system"
      duration={2000}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-2 border border-(--rule) bg-(--paper) px-4 py-3 text-sm leading-relaxed text-(--ink) shadow-sm",
        },
      }}
    />
  );
}

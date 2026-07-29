import { useEffect, useState } from "react";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Deliberately NOT part of the progress keys (careerAnchorResults, questionnaireProgress,
// userProfile, insights cache) — "התחל מחדש" must not clear it.
const TUTORIAL_SEEN_KEY = "careerTutorialVideoSeen";

export default function TutorialVideoButton({ autoOpen = false }: { autoOpen?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!autoOpen) return;
    try {
      if (localStorage.getItem(TUTORIAL_SEEN_KEY)) return;
      localStorage.setItem(TUTORIAL_SEEN_KEY, "1");
      setOpen(true);
    } catch {
      // localStorage unavailable — just don't auto-open
    }
  }, [autoOpen]);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="rounded-full gap-2 no-print"
        onClick={() => setOpen(true)}
        data-testid="button-tutorial-video"
      >
        <PlayCircle className="w-4 h-4" />
        <span className="hidden sm:inline">סרטון הסבר</span>
        <span className="sm:hidden">סרטון</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl" dir="rtl">
          <DialogHeader className="text-right space-y-1 pl-8">
            <DialogTitle className="text-right">איך עובד מצפן הקריירה?</DialogTitle>
            <DialogDescription className="text-right">
              סרטון קצר שמסביר איך למלא את השאלון ומה תקבלו בדוח התוצאות
            </DialogDescription>
          </DialogHeader>
          {/* Video is only mounted while the dialog is open, so closing it
              unmounts the element and stops the audio — no manual pause needed. */}
          {open && (
            <video
              src="/videos/tutorial.mp4"
              poster="/videos/tutorial-poster.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full rounded-md bg-black"
              data-testid="video-tutorial"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

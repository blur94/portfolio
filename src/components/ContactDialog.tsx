"use client";

import { ContactForm } from "@/components/ContactForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * ContactDialog: the contact form in a modal, opened from the nav's "Get in touch"
 * button. The nav loads this file on demand, so the form's code stays out of
 * every page's first load. Never render it on /contact: that page has the same
 * form inline, and the two would share field ids.
 */
export default function ContactDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent initialFocus={() => document.getElementById("cf-name")}>
        <div className="mb-8 max-w-[44ch] pr-12">
          <DialogTitle>Send a message</DialogTitle>
          <DialogDescription className="mt-3">
            Fill in the gaps in the sentence, then add a few lines about what you have in mind.
          </DialogDescription>
        </div>
        <ContactForm size="dialog" />
      </DialogContent>
    </Dialog>
  );
}

"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { schemaResolver, useForm } from "@mantine/form";
import { ChevronDown } from "lucide-react";

import { Button } from "./ui/button";
import {
  sendContactEmail,
  type ContactActionState,
} from "@/app/contact/actions";
import {
  contactFields,
  contactSchema,
  contactTopics,
  emptyContactValues,
  type ContactField,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

const fieldId = (field: ContactField) => `cf-${field}`;
const errorId = (field: ContactField) => `cf-${field}-error`;

/** Refill the form from what the server echoed back (the no-JavaScript path). */
function restoreValues(values?: Partial<Record<ContactField, string>>): ContactFormValues {
  if (!values) return emptyContactValues;
  const topic = contactTopics.find((item) => item.value === values.topic)?.value ?? "";
  return { ...emptyContactValues, ...values, topic };
}

/**
 * ContactForm: a sentence with inline fields for the short facts (name, company,
 * topic, email), then an ordinary labelled message box. It posts to the
 * sendContactEmail server action, so it also works as a plain HTML form before
 * JavaScript loads. With JavaScript, fields validate on blur and on submit.
 * `size="dialog"` is the tighter setting used inside ContactDialog.
 */
export function ContactForm({ size = "page" }: { size?: "page" | "dialog" }) {
  const inDialog = size === "dialog";
  const [serverState, dispatch, isPending] = useActionState<ContactActionState, FormData>(
    sendContactEmail,
    { status: "idle" },
  );
  const [didReset, setDidReset] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  const restored = serverState.status === "error" ? serverState : undefined;

  const form = useForm<ContactFormValues>({
    mode: "controlled",
    initialValues: restoreValues(restored?.values),
    initialErrors: restored?.fieldErrors,
    validate: schemaResolver(contactSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  // A server-side validation failure hands its messages to the form, so they clear as the visitor edits.
  const { setErrors } = form;
  useEffect(() => {
    if (serverState.status === "error" && serverState.fieldErrors) {
      setErrors(serverState.fieldErrors);
    }
  }, [serverState, setErrors]);

  const showSuccess = serverState.status === "success" && !didReset;

  // Move focus to the confirmation, since the submit button it replaced is gone.
  useEffect(() => {
    if (showSuccess) successRef.current?.focus();
  }, [showSuccess]);

  // After "Write another message", start again from the first field.
  useEffect(() => {
    if (didReset) document.getElementById(fieldId("name"))?.focus();
  }, [didReset]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = form.validate();
    if (result.hasErrors) {
      const first = contactFields.find((field) => result.errors[field]);
      if (first) document.getElementById(fieldId(first))?.focus();
      return;
    }
    setDidReset(false);
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };

  // getInputProps returns `error` for Mantine inputs, so map it to ARIA for plain inputs.
  const fieldProps = (field: ContactField, describedBy?: string) => {
    const { error, ...props } = form.getInputProps(field);
    const ids = [describedBy, error ? errorId(field) : undefined].filter(Boolean).join(" ");
    return {
      ...props,
      id: fieldId(field),
      name: field,
      "aria-invalid": Boolean(error) || undefined,
      "aria-describedby": ids || undefined,
    };
  };

  if (showSuccess) {
    return (
      <div className="border-t border-(--border-faint) pt-10">
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-heading text-[clamp(28px,2.6vw,40px)] leading-[1.1] font-semibold tracking-[-0.04em] text-(--text-primary) outline-none"
        >
          Message sent.
        </h3>
        <p className="mt-4 text-lg leading-normal tracking-[-0.02em] text-(--text-secondary) md:text-[22px]">
          I&apos;ll reply by email.
        </p>
        <a
          href="/contact#contact-form"
          className="mt-8 inline-flex h-11 items-center rounded-full border border-(--border-subtle) px-5 font-heading text-sm font-medium tracking-normal text-(--text-primary) transition-colors duration-(--motion-fast) hover:border-(--text-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--text-primary)"
          onClick={(event) => {
            event.preventDefault();
            form.reset();
            setDidReset(true);
          }}
        >
          Write another message
        </a>
      </div>
    );
  }

  const values = form.getValues();
  const errors = form.errors;
  const sentenceFields: ContactField[] = ["name", "company", "topic", "email"];
  const hasSentenceErrors = sentenceFields.some((field) => errors[field]);

  return (
    <form action={dispatch} onSubmit={handleSubmit} noValidate>
      <p
        className={cn(
          // Size and line height travel together: tailwind-merge drops a separate leading class.
          inDialog ? "text-[clamp(20px,2vw,26px)]/[1.75]" : "text-[clamp(24px,2.6vw,38px)]/[1.75]",
          "font-heading font-medium tracking-[-0.03em] text-pretty text-(--text-secondary)",
        )}
      >
        Hi Gilead, I&rsquo;m{" "}
        <Blank label="Your name" htmlFor={fieldId("name")}>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            required
            maxLength={100}
            placeholder="your name"
            size={widthFor(values.name, "your name")}
            className={blankClass}
          />
        </Blank>{" "}
        from{" "}
        <Blank label="Company (optional)" htmlFor={fieldId("company")}>
          <input
            {...fieldProps("company")}
            type="text"
            autoComplete="organization"
            maxLength={100}
            placeholder="company, optional"
            size={widthFor(values.company, "company, optional")}
            className={blankClass}
          />
        </Blank>
        . I&rsquo;d like to talk about{" "}
        <Blank label="What you'd like to talk about" htmlFor={fieldId("topic")}>
          <span className="relative inline-block max-w-full">
            <select
              {...fieldProps("topic")}
              required
              className={cn(
                blankClass,
                "cursor-pointer appearance-none pr-[1.1em]",
                values.topic === "" && "text-(--text-muted)",
              )}
            >
              <option value="" disabled>
                pick a topic
              </option>
              {contactTopics.map((topic) => (
                <option key={topic.value} value={topic.value}>
                  {topic.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 size-[0.6em] -translate-y-1/2 text-(--text-muted)"
            />
          </span>
        </Blank>
        . You can reach me at{" "}
        <Blank label="Your email address" htmlFor={fieldId("email")}>
          <input
            {...fieldProps("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            required
            maxLength={254}
            placeholder="you@company.com"
            size={widthFor(values.email, "you@company.com")}
            className={blankClass}
          />
        </Blank>
        .
      </p>

      {/* Errors for the inline fields sit under the sentence, in field order. Each is tied to its field. */}
      <div aria-live="polite" className={cn("flex flex-col gap-1.5", hasSentenceErrors && "mt-4")}>
        {sentenceFields.map((field) =>
          errors[field] ? <FieldError key={field} id={errorId(field)}>{errors[field]}</FieldError> : null,
        )}
      </div>

      <div className={cn("flex flex-col gap-2.5", inDialog ? "mt-7" : "mt-10")}>
        <label
          htmlFor={fieldId("message")}
          className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-tertiary) uppercase"
        >
          Message
        </label>
        <p id="cf-message-hint" className="text-sm leading-normal tracking-normal text-(--text-muted)">
          A few lines on the work, the timeline, and anything I should know.
        </p>
        <textarea
          {...fieldProps("message", "cf-message-hint")}
          required
          rows={inDialog ? 4 : 6}
          maxLength={5000}
          className={cn(
            inDialog ? "min-h-30" : "min-h-42",
            "mt-1 w-full resize-y rounded-xl border border-(--border-faint) bg-(--bg-page) px-4 py-3.5 text-lg leading-[1.5] tracking-[-0.02em] text-(--text-primary) transition-colors duration-(--motion-fast) outline-none placeholder:text-(--text-muted) hover:border-(--border-default) focus-visible:border-(--text-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-(--text-primary) aria-invalid:border-destructive",
          )}
        />
        <div aria-live="polite">
          {errors.message ? <FieldError id={errorId("message")}>{errors.message}</FieldError> : null}
        </div>
      </div>

      <Button type="submit" variant="arrow" disabled={isPending} className={inDialog ? "mt-6" : "mt-8"}>
        {isPending ? "Sending…" : "Send message"}
      </Button>

      {serverState.status === "error" && !serverState.fieldErrors && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-(--border-default) bg-(--bg-surface-alt) px-4 py-3.5 font-heading text-sm leading-normal font-medium tracking-normal text-(--text-primary)"
        >
          {serverState.message} Try again, or email me directly at{" "}
          <a href="mailto:hello@gileadodo.com" className="underline underline-offset-4">
            hello@gileadodo.com
          </a>
          .
        </p>
      )}
    </form>
  );
}

/**
 * The inline field's look. `field-sizing: content` lets it grow with what is typed;
 * the `size` attribute is the fallback where that is unsupported. max-w-full keeps
 * a long value inside the column, so the sentence wraps instead of scrolling sideways.
 */
const blankClass =
  "inline-block max-w-full min-w-[3ch] field-sizing-content rounded-[3px] border-0 border-b-2 border-(--border-default) bg-transparent px-1 pb-0.5 align-baseline leading-[1.25] text-(--text-primary) transition-colors duration-(--motion-fast) outline-none [font:inherit] focus-visible:outline-solid tracking-[inherit] placeholder:text-(--text-muted) hover:border-(--text-secondary) focus-visible:border-(--text-primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--text-primary) aria-invalid:border-destructive [&>option]:bg-(--bg-page) [&>option]:text-(--text-primary)";

/** Width in characters for browsers without field-sizing: the longer of the value and the placeholder. */
const widthFor = (value: string, placeholder: string) => Math.max(value.length, placeholder.length) + 1;

/** An inline field with a visually hidden label. The label sits beside the control, not around it, so a select's options never leak into its name. */
function Blank({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <>
      <label htmlFor={htmlFor} className="sr-only">
        {label}
      </label>
      {children}
    </>
  );
}

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="font-heading text-base leading-snug font-medium tracking-[-0.01em] text-destructive">
      {children}
    </p>
  );
}

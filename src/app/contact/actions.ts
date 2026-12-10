'use server';

import { Resend } from 'resend';
import ContactFormNotification from '@/components/ContactFormNotification';
import {
  contactFields,
  contactSchema,
  topicLabel,
  type ContactField,
} from '@/lib/contact-schema';

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactActionState =
  | { status: 'idle' }
  | { status: 'success' }
  | {
      status: 'error';
      message: string;
      /** Per-field messages, when the input itself was invalid. */
      fieldErrors?: ContactFieldErrors;
      /** What was submitted, so a page rendered without JavaScript can refill the form. */
      values?: Partial<Record<ContactField, string>>;
    };

const SEND_FAILED =
  'Your message did not send.';

/**
 * Takes FormData, so the form posts here as a plain HTML form when
 * client JavaScript has not loaded.
 */
export async function sendContactEmail(
  _prev: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw: Partial<Record<ContactField, string>> = {};
  for (const field of contactFields) {
    const value = formData.get(field);
    raw[field] = typeof value === 'string' ? value : '';
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      fieldErrors[field] ??= issue.message;
    }
    return {
      status: 'error',
      message: 'Check your details and try again.',
      fieldErrors,
      values: raw,
    };
  }
  const values = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: 'error', message: SEND_FAILED, values: raw };
  }

  const resend = new Resend(apiKey);
  const topic = topicLabel(values.topic);
  const subject = `New portfolio message from ${values.name}: ${topic}`;

  try {
    const { error } = await resend.emails.send({
      to: 'hello@gileadodo.com',
      from: 'Gilead Odo <info@mail.gileadodo.com>',
      replyTo: values.email,
      subject,
      react: ContactFormNotification({
        name: values.name,
        email: values.email,
        company: values.company || undefined,
        topic,
        subject,
        message: values.message,
      }),
    });

    if (error) {
      console.error('Resend rejected a contact email', error);
      return { status: 'error', message: SEND_FAILED, values: raw };
    }
    return { status: 'success' };
  } catch (err) {
    console.error('Contact email failed', err);
    return { status: 'error', message: SEND_FAILED, values: raw };
  }
}

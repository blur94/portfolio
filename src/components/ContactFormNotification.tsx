import * as React from "react";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import { siteUrl } from "@/lib/site";

interface ContactFormNotificationProps {
  name: string;
  email: string;
  company?: string;
  /** Finishes the sentence "would like to talk about …", e.g. "contract work". */
  topic?: string;
  message: string;
}

/**
 * The email Gilead receives when someone submits the contact form.
 * It follows the site's dark theme: black page, one lime action, hairline rules.
 * Email clients cannot load Visby CF or Instrument Serif, so it uses system
 * sans and Georgia italic as the nearest fallbacks.
 */
const ContactFormNotification = ({
  name,
  email,
  company,
  topic,
  message,
}: ContactFormNotificationProps) => {
  const firstName = name.trim().split(/\s+/)[0] || name;
  const preview = message.replace(/\s+/g, " ").trim().slice(0, 110);

  const details: { label: string; value: React.ReactNode }[] = [
    { label: "From", value: name },
    {
      label: "Email",
      value: (
        <Link href={`mailto:${email}`} className="text-ink underline">
          {email}
        </Link>
      ),
    },
    ...(company ? [{ label: "Company", value: company }] : []),
    ...(topic ? [{ label: "Topic", value: topic }] : []),
  ];

  return (
    <Html lang="en" dir="ltr">
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                page: "#000000",
                sheet: "#131313",
                ink: "#f0f0f0",
                soft: "#b4b4b4",
                muted: "#929292",
                rule: "#2b2b2b",
                lime: "#f2fb7a",
                onlime: "#0f0f0f",
              },
            },
          },
        }}
      >
        <Head>
          <meta name="color-scheme" content="dark" />
          <meta name="supported-color-schemes" content="dark" />
        </Head>
        <Preview>{preview}</Preview>
        <Body className="m-0 bg-page px-[12px] py-[32px] font-sans">
          <Container className="mx-auto max-w-[560px] rounded-[20px] border border-solid border-rule bg-sheet px-[32px] py-[32px]">
            {/* Wordmark */}
            <Text className="m-0 font-serif text-[20px] leading-[24px] text-ink italic">
              Gilead Odo
            </Text>

            {/* Kicker */}
            <Text className="m-0 mt-[36px] text-[11px] leading-[16px] font-semibold tracking-[0.08em] text-muted uppercase">
              Portfolio message
            </Text>

            {/* The form's sentence, read back */}
            <Heading
              as="h1"
              className="m-0 mt-[10px] text-[26px] leading-[32px] font-semibold tracking-[-0.02em] text-ink"
            >
              {name}
              {company ? <span className="text-soft"> from {company}</span> : null}
              {topic ? (
                <span className="text-soft"> would like to talk about {topic}.</span>
              ) : (
                <span className="text-soft"> sent you a message.</span>
              )}
            </Heading>

            {/* Message */}
            <Section className="mt-[28px] border-0 border-l-[2px] border-solid border-lime pl-[18px]">
              <Text className="m-0 text-[16px] leading-[26px] whitespace-pre-wrap text-ink">
                {message}
              </Text>
            </Section>

            {/* The one action */}
            <Section className="mt-[32px]">
              <Button
                href={`mailto:${email}`}
                className="rounded-full bg-lime px-[22px] py-[12px] text-[14px] leading-[20px] font-semibold text-onlime no-underline"
              >
                Reply to {firstName}
              </Button>
            </Section>

            {/* Details */}
            <Section className="mt-[36px] border-0 border-t border-solid border-rule">
              {details.map((row) => (
                <Row key={row.label} className="border-0 border-b border-solid border-rule">
                  <Column className="w-[112px] py-[12px] align-top text-[11px] leading-[20px] font-semibold tracking-[0.08em] text-muted uppercase">
                    {row.label}
                  </Column>
                  <Column className="py-[12px] align-top text-[14px] leading-[20px] text-ink">
                    {row.value}
                  </Column>
                </Row>
              ))}
            </Section>

            <Hr className="mx-0 my-0 mt-[32px] w-full border-0" />

            {/* Footer */}
            <Text className="m-0 text-[12px] leading-[18px] text-muted">
              Sent from the contact form on{" "}
              <Link href={siteUrl} className="text-muted underline">
                gileadodo.com
              </Link>
              . Replying to this email goes straight to {firstName}.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

ContactFormNotification.PreviewProps = {
  name: "Sarah Johnson",
  email: "sarah.johnson@example.com",
  company: "Example Ltd",
  topic: "contract work",
  message:
    "Hi Gilead,\n\nWe are rebuilding our payments dashboard in Next.js and need a senior frontend engineer for about three months.\n\nCould we find a time to talk this week?\n\nSarah",
} satisfies ContactFormNotificationProps;

export default ContactFormNotification;

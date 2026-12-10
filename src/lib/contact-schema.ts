import { z } from "zod";

/** What a visitor can say they want to talk about. Labels finish the sentence "I'd like to talk about …". */
export const contactTopics = [
  { value: "contract", label: "contract work" },
  { value: "role", label: "a full-time role" },
  { value: "other", label: "something else" },
] as const;

export type ContactTopic = (typeof contactTopics)[number]["value"];

const topicValues = contactTopics.map((topic) => topic.value) as [ContactTopic, ...ContactTopic[]];

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Add your name").max(100, "Keep your name to 100 characters or fewer"),
  company: z.string().trim().max(100, "Keep the company name to 100 characters or fewer"),
  topic: z.enum(topicValues, { error: "Choose what you'd like to talk about" }),
  email: z.email("Enter a valid email address").max(254, "Keep your email to 254 characters or fewer"),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters")
    .max(5000, "Keep your message to 5,000 characters or fewer"),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactValues;

/** The form's own state: the topic starts empty until the visitor picks one. */
export type ContactFormValues = Omit<ContactValues, "topic"> & { topic: ContactTopic | "" };

export const contactFields: ContactField[] = ["name", "company", "topic", "email", "message"];

export const emptyContactValues: ContactFormValues = {
  name: "",
  company: "",
  topic: "",
  email: "",
  message: "",
};

export function topicLabel(topic: ContactTopic) {
  return contactTopics.find((item) => item.value === topic)?.label ?? topic;
}

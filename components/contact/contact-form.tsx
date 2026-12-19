"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { TopicPicker } from "@/components/contact/topic-picker";
import { TextAreaField } from "@/components/shared/text-area-field";
import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/site";
import {
  CONTACT_TOPICS,
  contactSchema,
  type ContactValues,
} from "@/lib/validations/contact";

/** The backend can't receive messages, so this opens the user's email app. */
export function ContactForm({ defaultName }: { defaultName: string }) {
  const [isOpened, setIsOpened] = useState(false);
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: defaultName,
      topic: CONTACT_TOPICS[0],
      message: "",
    },
  });
  const { errors } = form.formState;
  const topic = useWatch({ control: form.control, name: "topic" });

  function onSubmit(values: ContactValues) {
    window.location.assign(getMailLink(values));
    setIsOpened(true);
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="flex flex-1 flex-col gap-5"
    >
      <TextField
        label="Your name"
        autoComplete="name"
        error={errors.name?.message}
        {...form.register("name")}
      />
      <TopicPicker value={topic} registration={form.register("topic")} />
      <TextAreaField
        label="Message"
        rows={5}
        className="flex-1 grid-rows-[auto_1fr] content-stretch [&_textarea]:min-h-32 [&_textarea]:resize-none"
        error={errors.message?.message}
        {...form.register("message")}
      />
      <Button type="submit" size="lg" className="group">
        Open in my email app
        <Send className="transition-[translate] duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
      </Button>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {isOpened &&
          `Your email app should be open now. Nothing happened? Write to ${CONTACT_EMAIL} instead.`}
      </p>
    </form>
  );
}

function getMailLink({ name, topic, message }: ContactValues) {
  const subject = encodeURIComponent(`${topic} (from ${name})`);
  // Email apps expect \r\n for a new line.
  const body = encodeURIComponent(
    `${message}\n\n${name}`.replace(/\r?\n/g, "\r\n"),
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

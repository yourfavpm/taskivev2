'use client';

import { Select, TextInput, Textarea } from './Inputs';
import { EnquiryShell } from './EnquiryShell';
import { useEnquiryForm } from './useEnquiryForm';
import { CONTACT_TOPICS, asOptions, contactLabels, contactSchema } from '@/lib/enquiry-schemas';

const initial = { fullName: '', email: '', companyName: '', topic: '', message: '' };

/**
 * TASK-072. General contact, for everything that is not a brief.
 *
 * Short on purpose. The engagement and product team forms ask the questions
 * that make a project enquiry answerable; this one exists so that a press
 * question or a partnership note does not have to pretend to be a project.
 */
export default function ContactForm() {
  const form = useEnquiryForm({
    endpoint: '/api/contact',
    schema: contactSchema,
    labels: contactLabels,
    initial,
  });

  const str = (f: string) => (form.values[f] as string) ?? '';
  const bind = (f: string) => ({
    value: str(f),
    onBlur: () => form.checkField(f),
    error: form.errorFor(f),
  });

  return (
    <EnquiryShell
      form={form}
      submitLabel="Send message"
      successTitle="Thanks. Your message is with us."
      successBody="Someone will read it and reply within one business day."
      legend="If you are describing a project, the engagement form asks the questions we would otherwise have to come back for."
    >
      <div className="field-row">
        <TextInput
          id="fullName" label={contactLabels.fullName} autoComplete="name"
          onChange={(e) => form.setValue('fullName', e.target.value)} {...bind('fullName')}
        />
        <TextInput
          id="email" type="email" label={contactLabels.email} autoComplete="email" required
          onChange={(e) => form.setValue('email', e.target.value)} {...bind('email')}
        />
      </div>
      <div className="field-row">
        <TextInput
          id="companyName" label={contactLabels.companyName} optional autoComplete="organization"
          onChange={(e) => form.setValue('companyName', e.target.value)} {...bind('companyName')}
        />
        <Select
          id="topic" label={contactLabels.topic} options={asOptions(CONTACT_TOPICS)}
          onChange={(e) => form.setValue('topic', e.target.value)} {...bind('topic')}
        />
      </div>
      <Textarea
        id="message" label={contactLabels.message} rows={6}
        onChange={(e) => form.setValue('message', e.target.value)} {...bind('message')}
      />
    </EnquiryShell>
  );
}

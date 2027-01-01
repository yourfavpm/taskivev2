'use client';

import { FormSection } from './Choice';
import { Select, TextInput, Textarea } from './Inputs';
import { EnquiryShell } from './EnquiryShell';
import { useEnquiryForm } from './useEnquiryForm';
import {
  COMPANY_SIZES, PROJECT_TYPES, TIMELINES, asOptions,
  engagementLabels, engagementSchema,
} from '@/lib/enquiry-schemas';

const initial = {
  fullName: '', email: '', companyName: '', companyWebsite: '',
  companySize: '', projectType: '', timeline: '', description: '',
};

/**
 * TASK-070. The general engagement enquiry.
 *
 * There is no budget question. That was decision D8, settled by the business
 * owner: scope and timeline are asked here and budget belongs in the first
 * conversation, where it can be discussed rather than guessed from a band.
 */
export default function EngagementForm() {
  const form = useEnquiryForm({
    endpoint: '/api/enquiries',
    schema: engagementSchema,
    labels: engagementLabels,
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
      submitLabel="Send enquiry"
      successTitle="Thanks. Your enquiry is with us."
      successBody="A senior engineer will read it and come back to you within one business day. If it is not a fit, we will say so and point you somewhere better."
    >
      <FormSection title="About you" description="So we know who we are replying to.">
        <div className="field-row">
          <TextInput
            id="fullName" label={engagementLabels.fullName} autoComplete="name"
            onChange={(e) => form.setValue('fullName', e.target.value)} {...bind('fullName')}
          />
          <TextInput
            id="email" type="email" label={engagementLabels.email} autoComplete="email" required
            onChange={(e) => form.setValue('email', e.target.value)} {...bind('email')}
          />
        </div>
        <div className="field-row">
          <TextInput
            id="companyName" label={engagementLabels.companyName} autoComplete="organization"
            onChange={(e) => form.setValue('companyName', e.target.value)} {...bind('companyName')}
          />
          <TextInput
            id="companyWebsite" type="url" label={engagementLabels.companyWebsite} optional
            placeholder="https://" autoComplete="url"
            onChange={(e) => form.setValue('companyWebsite', e.target.value)} {...bind('companyWebsite')}
          />
        </div>
        <Select
          id="companySize" label={engagementLabels.companySize} options={asOptions(COMPANY_SIZES)}
          placeholder="Select a range"
          onChange={(e) => form.setValue('companySize', e.target.value)} {...bind('companySize')}
        />
      </FormSection>

      <FormSection title="What you need" description="Enough for us to put the right person on the reply.">
        <div className="field-row">
          <Select
            id="projectType" label={engagementLabels.projectType} options={asOptions(PROJECT_TYPES)}
            onChange={(e) => form.setValue('projectType', e.target.value)} {...bind('projectType')}
          />
          <Select
            id="timeline" label={engagementLabels.timeline} options={asOptions(TIMELINES)}
            onChange={(e) => form.setValue('timeline', e.target.value)} {...bind('timeline')}
          />
        </div>
        <Textarea
          id="description" label={engagementLabels.description} rows={7}
          hint="What the system has to do, what exists today, and what is going wrong if something is. A few sentences is plenty."
          onChange={(e) => form.setValue('description', e.target.value)} {...bind('description')}
        />
      </FormSection>
    </EnquiryShell>
  );
}

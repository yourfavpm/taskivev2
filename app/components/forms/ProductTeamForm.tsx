'use client';

import { useCallback } from 'react';
import { Checkbox, FormSection } from './Choice';
import { Select, TextInput, Textarea } from './Inputs';
import { EnquiryShell } from './EnquiryShell';
import { useEnquiryForm } from './useEnquiryForm';
import {
  CAPABILITIES, ENGAGEMENT_LENGTHS, SENIORITIES, TIMELINES, asOptions,
  productTeamCrossChecks, productTeamLabels, productTeamSchema,
} from '@/lib/enquiry-schemas';

interface Role { capability: string; seniority: string; count: string }

const emptyRole: Role = { capability: '', seniority: 'Senior', count: '1' };

const initial = {
  fullName: '', email: '', companyName: '', companyWebsite: '',
  productContext: '', engagementLength: '', startTimeline: '',
  wantsRecommendation: false, roles: [{ ...emptyRole }], notes: '',
};

const COUNTS = ['1', '2', '3', '4', '5+'] as const;

/**
 * TASK-071. The dedicated product team enquiry.
 *
 * Two paths through the same form. Either the visitor knows the roles they
 * need and lists them, or they tick "recommend the structure" and describe
 * the product instead. Asking someone to invent a team composition they have
 * not worked out is how a good enquiry turns into an abandoned one.
 *
 * The role rows are genuinely repeatable: add, remove, and each row's errors
 * come back addressed to that row, not to the list as a whole.
 */
export default function ProductTeamForm() {
  const form = useEnquiryForm({
    endpoint: '/api/enquiries/product-team',
    schema: productTeamSchema,
    labels: productTeamLabels,
    initial,
    crossChecks: (v) => productTeamCrossChecks(v as { wantsRecommendation: boolean; roles: unknown[] }),
  });

  const roles = (form.values.roles as Role[]) ?? [];
  const wantsRecommendation = Boolean(form.values.wantsRecommendation);

  const setRoles = useCallback((next: Role[]) => form.setValue('roles', next), [form]);
  const updateRole = (i: number, patch: Partial<Role>) =>
    setRoles(roles.map((r, n) => (n === i ? { ...r, ...patch } : r)));

  const str = (f: string) => (form.values[f] as string) ?? '';
  const bind = (f: string) => ({
    value: str(f),
    onBlur: () => form.checkField(f),
    error: form.errorFor(f),
  });

  return (
    <EnquiryShell
      form={form}
      submitLabel="Request a team"
      successTitle="Thanks. We have your product team enquiry."
      successBody="We will come back within one business day with a proposed structure, who would be on it and what it would take to run."
    >
      <FormSection title="About you">
        <div className="field-row">
          <TextInput
            id="fullName" label={productTeamLabels.fullName} autoComplete="name"
            onChange={(e) => form.setValue('fullName', e.target.value)} {...bind('fullName')}
          />
          <TextInput
            id="email" type="email" label={productTeamLabels.email} autoComplete="email" required
            onChange={(e) => form.setValue('email', e.target.value)} {...bind('email')}
          />
        </div>
        <div className="field-row">
          <TextInput
            id="companyName" label={productTeamLabels.companyName} autoComplete="organization"
            onChange={(e) => form.setValue('companyName', e.target.value)} {...bind('companyName')}
          />
          <TextInput
            id="companyWebsite" type="url" label={productTeamLabels.companyWebsite} optional
            placeholder="https://"
            onChange={(e) => form.setValue('companyWebsite', e.target.value)} {...bind('companyWebsite')}
          />
        </div>
      </FormSection>

      <FormSection
        title="Your product"
        description="What the product does, where it is now, and what the roadmap asks for next."
      >
        <Textarea
          id="productContext" label={productTeamLabels.productContext} rows={7}
          hint="What exists today, what you are heading towards, and what your current engineering set-up cannot cover."
          onChange={(e) => form.setValue('productContext', e.target.value)} {...bind('productContext')}
        />
        <div className="field-row">
          <Select
            id="engagementLength" label={productTeamLabels.engagementLength}
            options={asOptions(ENGAGEMENT_LENGTHS)}
            onChange={(e) => form.setValue('engagementLength', e.target.value)} {...bind('engagementLength')}
          />
          <Select
            id="startTimeline" label={productTeamLabels.startTimeline} options={asOptions(TIMELINES)}
            onChange={(e) => form.setValue('startTimeline', e.target.value)} {...bind('startTimeline')}
          />
        </div>
      </FormSection>

      <FormSection
        title="The team"
        description="List the roles if you know them. If you do not, say so and we will propose a structure."
      >
        <Checkbox
          id="wantsRecommendation"
          label="I would rather Taskive recommended the team structure"
          checked={wantsRecommendation}
          onChange={(e) => form.setValue('wantsRecommendation', e.target.checked)}
        />

        {!wantsRecommendation && (
          <div className="roles" role="group" aria-label="Roles needed">
            {roles.map((role, i) => (
              <div className="role-row" key={i}>
                <p className="role-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                <Select
                  id={`roles-${i}-capability`} label="Capability" options={asOptions(CAPABILITIES)}
                  placeholder="Select a capability" value={role.capability}
                  error={form.errorFor(`roles.${i}.capability`)}
                  onChange={(e) => updateRole(i, { capability: e.target.value })}
                />
                <Select
                  id={`roles-${i}-seniority`} label="Seniority" options={asOptions(SENIORITIES)}
                  value={role.seniority} error={form.errorFor(`roles.${i}.seniority`)}
                  onChange={(e) => updateRole(i, { seniority: e.target.value })}
                />
                <Select
                  id={`roles-${i}-count`} label="How many" options={asOptions(COUNTS)}
                  value={role.count} error={form.errorFor(`roles.${i}.count`)}
                  onChange={(e) => updateRole(i, { count: e.target.value })}
                />
                <button
                  type="button" className="role-remove"
                  onClick={() => setRoles(roles.filter((_, n) => n !== i))}
                  disabled={roles.length === 1}
                  aria-label={`Remove role ${i + 1}`}
                >
                  Remove
                </button>
              </div>
            ))}

            {form.errorFor('roles') && (
              <p className="field-message" role="alert">{form.errorFor('roles')}</p>
            )}

            <button
              type="button" className="btn btn-ghost btn-sm role-add"
              onClick={() => setRoles([...roles, { ...emptyRole }])}
              disabled={roles.length >= 10}
            >
              Add another role
            </button>
          </div>
        )}

        <Textarea
          id="notes" label={productTeamLabels.notes} optional rows={4}
          hint="Time zones, domain knowledge, compliance, anything that would change who we put forward."
          onChange={(e) => form.setValue('notes', e.target.value)} {...bind('notes')}
        />
      </FormSection>
    </EnquiryShell>
  );
}

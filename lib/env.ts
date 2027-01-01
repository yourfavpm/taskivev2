/**
 * Server-side configuration for the lead forms.
 *
 * The old behaviour was to skip the database write and the email silently when
 * these were missing, and still answer the visitor with "we'll be in touch".
 * Now a missing variable is a hard failure the route reports and logs.
 */
export type FormEnv = {
  resendApiKey: string;
  supabaseUrl: string;
  supabaseServiceKey: string;
  notifyTo: string;
  mailFrom: string;
};

export class ConfigError extends Error {}

export function readFormEnv(): FormEnv {
  const resendApiKey = process.env.RESEND_API_KEY ?? '';
  const supabaseUrl = process.env.SUPABASE_URL ?? '';
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

  const missing = [
    !resendApiKey && 'RESEND_API_KEY',
    !supabaseUrl && 'SUPABASE_URL',
    !supabaseServiceKey && 'SUPABASE_SERVICE_ROLE_KEY',
  ].filter(Boolean);

  if (missing.length > 0) {
    throw new ConfigError(`Missing required environment variables: ${missing.join(', ')}`);
  }

  return {
    resendApiKey,
    supabaseUrl,
    supabaseServiceKey,
    notifyTo: process.env.LEAD_NOTIFICATION_EMAIL || 'info@taskivetech.tech',
    mailFrom: process.env.LEAD_FROM_EMAIL || 'Taskive Tech <info@taskivetech.tech>',
  };
}

/**
 * Branded email bodies for the two lead forms.
 *
 * Every interpolated value passes through escapeHtml, so nothing a visitor
 * types can inject markup into the mail the team opens or into the copy that
 * gets sent back to them.
 */
import { escapeHtml as e } from "./forms";
import { site } from "./site";

export type EngagementLead = {
  fullName: string;
  email: string;
  companyName: string;
  companySize: string;
  projectType: string;
  timeline: string;
  budgetDisplay: string;
  description: string;
  submittedDate: string;
};

export type TeamLead = {
  fullName: string;
  email: string;
  companyName: string;
  rolesList: string;
  estimatedTeamSize: string;
  engagementLength: string;
  description: string;
  submittedDate: string;
};

export function engagementInternalEmail({
  fullName, email, companyName, companySize, projectType, timeline,
  budgetDisplay, description, submittedDate,
}: EngagementLead) {
  return `
          <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #DAD8CF;border-radius:6px;background:#FAFAF7;">
            <h2 style="color:#101216;margin-top:0;">New Engagement Request</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#101216;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#8A8F99;width:150px;">Name</td><td style="padding:8px 0;">${e(fullName)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Email</td><td style="padding:8px 0;">${e(email)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Company</td><td style="padding:8px 0;">${e(companyName)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Company size</td><td style="padding:8px 0;">${e(companySize)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Project type</td><td style="padding:8px 0;">${e(projectType)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Timeline</td><td style="padding:8px 0;">${e(timeline)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Budget range</td><td style="padding:8px 0;">${e(budgetDisplay)}</td></tr>
              <tr><td colspan="2" style="padding:12px 0 4px;color:#8A8F99;">What they're building</td></tr>
              <tr><td colspan="2" style="padding:4px 16px;line-height:1.6;color:#585E6B;background:#fff;border:1px solid #DAD8CF;border-radius:4px;">"${e(description)}"</td></tr>
            </table>
            <p style="margin:20px 0 0;font-size:12px;color:#8A8F99;">Submitted ${e(submittedDate)}</p>
          </div>
        `;
}

export function engagementReplyEmail({
  fullName, companyName, companySize, projectType, timeline,
  budgetDisplay, description, submittedDate,
}: Omit<EngagementLead, "email">) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>We've received your request â€” Taskive Technologies</title>
</head>
<body style="margin:0; padding:0; background-color:#F1F0EA; font-family:Arial, Helvetica, sans-serif;">

  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
    Thanks for reaching out to Taskive â€” a senior team member is reviewing your request now. Here's what happens next.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F1F0EA; padding:32px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; max-width:600px; width:100%; border-radius:6px; overflow:hidden;">

          <tr>
            <td style="background-color:#101216; padding:28px 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-family:Arial, Helvetica, sans-serif; font-size:20px; font-weight:bold; color:#FAFAF7;">
                    <span style="color:#FF5A36;">&#9679;</span>&nbsp;Taskive
                  </td>
                  <td align="right" style="font-family:Arial, Helvetica, sans-serif; font-size:11px; letter-spacing:1px; color:#9AA0B0; text-transform:uppercase;">
                    Software Consulting
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="height:3px; background-color:#1F3FE0; font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="padding:40px;">

              <p style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; font-weight:bold; letter-spacing:1px; color:#1F3FE0; text-transform:uppercase;">
                Request received
              </p>

              <h1 style="margin:0 0 20px 0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:1.25; color:#101216;">
                Thanks for reaching out, ${e(fullName)}.
              </h1>

              <p style="margin:0 0 20px 0; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:1.6; color:#585E6B;">
                We've received your request to start an engagement with Taskive Technologies on behalf of <strong style="color:#101216;">${e(companyName)}</strong>. A senior team member reads every submission personally.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0; border-top:1px solid #DAD8CF; border-bottom:1px solid #DAD8CF;">
                <tr>
                  <td style="padding:20px 0;">
                    <p style="margin:0 0 16px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; letter-spacing:.5px; color:#101216; text-transform:uppercase;">
                      What happens next
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#1F3FE0; padding-bottom:14px;">01</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B; padding-bottom:14px;">
                          <strong style="color:#101216;">We review, usually ${site.responsePromise}.</strong><br>
                          A senior team member reads your submission and makes a real judgment call on fit.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#1F3FE0; padding-bottom:14px;">02</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B; padding-bottom:14px;">
                          <strong style="color:#101216;">A short intro call.</strong><br>
                          30 minutes to understand scope, constraints, and whether it's a fit on both sides.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#1F3FE0;">03</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B;">
                          <strong style="color:#101216;">A real scoping proposal.</strong><br>
                          Timeline, team, and investment â€” specific to your project, not a template.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 28px 0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                If you have any existing docs, decks, or technical context, feel free to just reply directly to this email and attach them â€” it helps us come prepared to the intro call instead of spending it on discovery.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAFAF7; border:1px solid #DAD8CF; border-radius:6px; margin-bottom:28px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 16px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; letter-spacing:.5px; color:#101216; text-transform:uppercase;">
                      Here's what you told us
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial, Helvetica, sans-serif; font-size:13.5px; color:#101216;">
                      <tr>
                        <td width="140" valign="top" style="padding:6px 0; color:#8A8F99;">Company</td>
                        <td valign="top" style="padding:6px 0;">${e(companyName)}</td>
                      </tr>
                      <tr>
                        <td width="140" valign="top" style="padding:6px 0; color:#8A8F99;">Company size</td>
                        <td valign="top" style="padding:6px 0;">${e(companySize)}</td>
                      </tr>
                      <tr>
                        <td width="140" valign="top" style="padding:6px 0; color:#8A8F99;">Project type</td>
                        <td valign="top" style="padding:6px 0;">${e(projectType)}</td>
                      </tr>
                      <tr>
                        <td width="140" valign="top" style="padding:6px 0; color:#8A8F99;">Timeline</td>
                        <td valign="top" style="padding:6px 0;">${e(timeline)}</td>
                      </tr>
                      <tr>
                        <td width="140" valign="top" style="padding:6px 0; color:#8A8F99;">Budget range</td>
                        <td valign="top" style="padding:6px 0;">${e(budgetDisplay)}</td>
                      </tr>
                      <tr>
                        <td width="140" valign="top" style="padding:10px 0 0 0; color:#8A8F99;">What you're building</td>
                        <td valign="top" style="padding:10px 0 0 0;"></td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding:4px 0 0 0; line-height:1.6; color:#585E6B;">
                          "${e(description)}"
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 4px 0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                In the meantime, you're welcome to look at how we've approached similar work:
              </p>
              <p style="margin:0 0 28px 0;">
                <a href="${site.url}/work" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:bold; color:#1F3FE0; text-decoration:none;">View our case studies &rarr;</a>
              </p>

              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                Talk soon,<br>
                <strong style="color:#101216;">The Taskive Team</strong>
              </p>

            </td>
          </tr>

          <tr>
            <td style="padding:24px 40px; background-color:#FAFAF7; border-top:1px solid #DAD8CF;">
              <p style="margin:0 0 6px 0; font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#8A8F99;">
                Submitted ${e(submittedDate)} &middot; Taskive Technologies &middot; Software consulting for growing &amp; enterprise teams
              </p>
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#8A8F99;">
                Questions before we're in touch? Reply to this email or write to
                <a href="mailto:info@taskive.tech" style="color:#1F3FE0; text-decoration:none;">info@taskive.tech</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`;
}

export function teamInternalEmail({
  fullName, email, companyName, rolesList, estimatedTeamSize,
  engagementLength, description, submittedDate,
}: TeamLead) {
  return `
          <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #DAD8CF;border-radius:6px;background:#FAFAF7;">
            <h2 style="color:#101216;margin-top:0;">New Outsourced Team Request</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#101216;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#8A8F99;width:150px;">Name</td><td style="padding:8px 0;">${e(fullName)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Email</td><td style="padding:8px 0;">${e(email)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Company</td><td style="padding:8px 0;">${e(companyName)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Roles needed</td><td style="padding:8px 0;">${e(rolesList)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Team size</td><td style="padding:8px 0;">${e(estimatedTeamSize)}</td></tr>
              <tr><td style="padding:8px 0;color:#8A8F99;">Engagement length</td><td style="padding:8px 0;">${e(engagementLength)}</td></tr>
              <tr><td colspan="2" style="padding:12px 0 4px;color:#8A8F99;">What the team will work on</td></tr>
              <tr><td colspan="2" style="padding:4px 16px;line-height:1.6;color:#585E6B;background:#fff;border:1px solid #DAD8CF;border-radius:4px;">"${e(description)}"</td></tr>
            </table>
            <p style="margin:20px 0 0;font-size:12px;color:#8A8F99;">Submitted ${e(submittedDate)}</p>
          </div>
        `;
}

export function teamReplyEmail({
  fullName, companyName, rolesList, estimatedTeamSize,
  engagementLength, description, submittedDate,
}: Omit<TeamLead, "email">) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Let's shape your outsourced team â€” Taskive Technologies</title>
</head>
<body style="margin:0; padding:0; background-color:#F1F0EA; font-family:Arial, Helvetica, sans-serif;">

  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
    Thanks for telling us about your team needs â€” here's what happens next, and what you told us.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F1F0EA; padding:32px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; max-width:600px; width:100%; border-radius:6px; overflow:hidden;">

          <tr>
            <td style="background-color:#101216; padding:28px 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-family:Arial, Helvetica, sans-serif; font-size:20px; font-weight:bold; color:#FAFAF7;">
                    <span style="color:#FF5A36;">&#9679;</span>&nbsp;Taskive
                  </td>
                  <td align="right" style="font-family:Arial, Helvetica, sans-serif; font-size:11px; letter-spacing:1px; color:#9AA0B0; text-transform:uppercase;">
                    Outsourced Product Teams
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="height:3px; background-color:#FF5A36; font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="padding:40px;">

              <p style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; font-weight:bold; letter-spacing:1px; color:#1F3FE0; text-transform:uppercase;">
                Request received
              </p>

              <h1 style="margin:0 0 20px 0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:1.25; color:#101216;">
                Thanks, ${e(fullName)} â€” let's shape your team.
              </h1>

              <p style="margin:0 0 20px 0; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:1.6; color:#585E6B;">
                We've received your request to build an outsourced product development team for <strong style="color:#101216;">${e(companyName)}</strong>. We're looking at the roles, size, and timeline you shared so we can come back with an actual proposed team shape, not a generic sales call.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0; border-top:1px solid #DAD8CF; border-bottom:1px solid #DAD8CF;">
                <tr>
                  <td style="padding:20px 0;">
                    <p style="margin:0 0 16px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; letter-spacing:.5px; color:#101216; text-transform:uppercase;">
                      What happens next
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#FF5A36; padding-bottom:14px;">01</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B; padding-bottom:14px;">
                          <strong style="color:#101216;">We review, ${site.responsePromise}.</strong><br>
                          A senior team member matches your roles and scope against people we could realistically staff.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#FF5A36; padding-bottom:14px;">02</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B; padding-bottom:14px;">
                          <strong style="color:#101216;">We propose a team shape.</strong><br>
                          Roles, seniority mix, and estimated ramp time specific to what you described, sent back to you in writing.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#FF5A36; padding-bottom:14px;">03</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B; padding-bottom:14px;">
                          <strong style="color:#101216;">A short intro call.</strong><br>
                          30 minutes to confirm fit, working hours overlap, and how you'd like the team to plug into your tools.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; color:#FF5A36;">04</td>
                        <td valign="top" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.5; color:#585E6B;">
                          <strong style="color:#101216;">Kickoff.</strong><br>
                          Your dedicated team is onboarded into your existing repos, tools, and processes from day one.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td>
                    <p style="margin:0 0 12px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; letter-spacing:.5px; color:#101216; text-transform:uppercase;">
                      A quick reminder of how this works
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                      <tr><td style="padding:4px 0;">&#10003;&nbsp; A consistent, dedicated team assigned to you â€” not rotating contractors</td></tr>
                      <tr><td style="padding:4px 0;">&#10003;&nbsp; Senior-only talent, the same studio-led standard as every Taskive engagement</td></tr>
                      <tr><td style="padding:4px 0;">&#10003;&nbsp; Direct daily access via Slack/Teams â€” no account manager relaying messages</td></tr>
                      <tr><td style="padding:4px 0;">&#10003;&nbsp; Scales up or down as your roadmap changes, without a re-hiring cycle</td></tr>
                    </table>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAFAF7; border:1px solid #DAD8CF; border-radius:6px; margin-bottom:28px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 16px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; font-weight:bold; letter-spacing:.5px; color:#101216; text-transform:uppercase;">
                      Here's what you told us
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial, Helvetica, sans-serif; font-size:13.5px; color:#101216;">
                      <tr>
                        <td width="150" valign="top" style="padding:6px 0; color:#8A8F99;">Company</td>
                        <td valign="top" style="padding:6px 0;">${e(companyName)}</td>
                      </tr>
                      <tr>
                        <td width="150" valign="top" style="padding:6px 0; color:#8A8F99;">Roles requested</td>
                        <td valign="top" style="padding:6px 0;">${e(rolesList)}</td>
                      </tr>
                      <tr>
                        <td width="150" valign="top" style="padding:6px 0; color:#8A8F99;">Estimated team size</td>
                        <td valign="top" style="padding:6px 0;">${e(estimatedTeamSize)}</td>
                      </tr>
                      <tr>
                        <td width="150" valign="top" style="padding:6px 0; color:#8A8F99;">Engagement length</td>
                        <td valign="top" style="padding:6px 0;">${e(engagementLength)}</td>
                      </tr>
                      <tr>
                        <td width="150" valign="top" style="padding:10px 0 0 0; color:#8A8F99;">What they'll work on</td>
                        <td valign="top" style="padding:10px 0 0 0;"></td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding:4px 0 0 0; line-height:1.6; color:#585E6B;">
                          "${e(description)}"
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 28px 0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                If anything about the roles or scope changes on your end before we're in touch, just reply directly to this email â€” no need to resubmit the form.
              </p>

              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:1.6; color:#585E6B;">
                Talk soon,<br>
                <strong style="color:#101216;">The Taskive Team</strong>
              </p>

            </td>
          </tr>

          <tr>
            <td style="padding:24px 40px; background-color:#FAFAF7; border-top:1px solid #DAD8CF;">
              <p style="margin:0 0 6px 0; font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#8A8F99;">
                Submitted ${e(submittedDate)} &middot; Taskive Technologies &middot; Outsourced product development teams for growing &amp; enterprise companies
              </p>
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#8A8F99;">
                Questions before we're in touch? Reply to this email or write to
                <a href="mailto:info@taskive.tech" style="color:#1F3FE0; text-decoration:none;">info@taskive.tech</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`;
}

/* ==========================================================================
   TASK-075, generic enquiry templates.

   The two pairs above were written one per form, which meant a third form
   needed a fourth and fifth copy of the same markup. These take rows instead,
   so engagement, product team and contact all send the same branded email and
   a new enquiry type costs no new template.

   Every value still goes through escapeHtml at the point of interpolation.
   ========================================================================== */

export type EmailRow = { label: string; value: string };
export type EmailBlock = { label: string; body: string };

const INK = '#101216';
const MUTED = '#8A8F99';
const RULE = '#DAD8CF';
const PAPER = '#FAFAF7';
const ACCENT = '#5B6B10'; // chartreuse is unreadable on white, so the ink form of it
const EMAIL_LOGO = `${site.url}/brand/taskive-email-logo.png`;

function brandedEmailHeader(preheader: string): string {
  return `<tr><td style="padding:22px 30px;background:#101216;border-bottom:4px solid #B8E831;">
    <img src="${EMAIL_LOGO}" width="144" height="57" alt="Taskive" style="display:block;width:144px;height:57px;border:0;" />
    <p style="margin:14px 0 0;color:#c9cbd0;font:12px/1.5 Arial,Helvetica,sans-serif;">${e(preheader)}</p>
  </td></tr>`;
}

function rowsTable(rows: EmailRow[]): string {
  return rows
    .filter((r) => r.value && r.value.trim() !== '')
    .map(
      (r) =>
        `<tr><td style="padding:8px 0;color:${MUTED};width:170px;vertical-align:top;">${e(r.label)}</td>` +
        `<td style="padding:8px 0;color:${INK};">${e(r.value)}</td></tr>`
    )
    .join('');
}

function blocks(items: EmailBlock[]): string {
  return items
    .filter((b) => b.body && b.body.trim() !== '')
    .map(
      (b) =>
        `<tr><td colspan="2" style="padding:14px 0 4px;color:${MUTED};">${e(b.label)}</td></tr>` +
        `<tr><td colspan="2" style="padding:10px 14px;line-height:1.6;color:#585E6B;background:#fff;` +
        `border:1px solid ${RULE};border-radius:4px;white-space:pre-wrap;">${e(b.body)}</td></tr>`
    )
    .join('');
}

/** What the team receives. The reference leads, because it is the handle. */
export function enquiryInternalEmail(input: {
  heading: string;
  reference: string;
  rows: EmailRow[];
  blocks?: EmailBlock[];
  submittedDate: string;
}): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F0EA;padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
    <tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${PAPER};border:1px solid ${RULE};border-radius:8px;overflow:hidden;">
      ${brandedEmailHeader('A new enquiry has been submitted through taskive.tech')}
      <tr><td style="padding:26px 30px 28px;">
        <p style="margin:0 0 6px;font:12px 'Courier New',monospace;letter-spacing:.08em;color:${ACCENT};">${e(input.reference)}</p>
        <h1 style="color:${INK};margin:0 0 18px;font-size:22px;line-height:1.3;">${e(input.heading)}</h1>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-collapse:collapse;">${rowsTable(input.rows)}${blocks(input.blocks ?? [])}</table>
        <p style="margin:22px 0 0;font-size:12px;color:${MUTED};">Submitted ${e(input.submittedDate)}</p>
      </td></tr>
    </table></td></tr>
  </table>`;
}

/** What the visitor receives. Says what happens next and when. */
export function enquiryReplyEmail(input: {
  fullName: string;
  reference: string;
  intro: string;
  rows: EmailRow[];
  submittedDate: string;
}): string {
  const first = input.fullName.split(' ')[0] || input.fullName;
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F1F0EA;padding:32px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF;max-width:600px;width:100%;border-radius:6px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
        ${brandedEmailHeader('Thank you for getting in touch with Taskive')}
        <tr><td style="padding:14px 32px 0;">
          <h1 style="margin:0 0 14px;font-size:22px;line-height:1.3;color:${INK};">Thanks, ${e(first)}. We have your enquiry.</h1>
          <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#585E6B;">${e(input.intro)}</p>
          <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#585E6B;">
            Your reference is
            <strong style="font-family:'Courier New',monospace;color:${INK};">${e(input.reference)}</strong>.
            Quote it if you need to follow up.
          </p>
        </td></tr>
        <tr><td style="padding:0 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;border-top:1px solid ${RULE};border-bottom:1px solid ${RULE};font-size:14px;border-collapse:collapse;">
            <tr><td colspan="2" style="padding:14px 0 6px;color:${MUTED};font-size:12px;text-transform:uppercase;letter-spacing:.06em;">What you sent us</td></tr>
            ${rowsTable(input.rows)}
            <tr><td colspan="2" style="padding:6px 0 14px;"></td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:0 32px 30px;">
          <p style="margin:0;font-size:13px;line-height:1.6;color:${MUTED};">
            Sent ${e(input.submittedDate)}. If you did not make this enquiry, reply to this email and we will remove it.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
  `;
}

export function contractInvoiceEmail(input: {
  clientName: string;
  invoiceNumber: string;
  contractTitle: string;
  milestoneName: string;
  currency: string;
  amount: string;
  dueDate: string | null;
  paymentDetails: string[];
}): string {
  const firstName = input.clientName.trim().split(/\s+/)[0] || input.clientName;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F0EA;padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
    <tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fff;border:1px solid ${RULE};border-radius:8px;overflow:hidden;">
      ${brandedEmailHeader('An invoice from Taskive')}
      <tr><td style="padding:26px 30px 30px;">
        <p style="margin:0 0 8px;color:${ACCENT};font:12px 'Courier New',monospace;letter-spacing:.08em;">${e(input.invoiceNumber)}</p>
        <h1 style="margin:0 0 14px;color:${INK};font-size:23px;line-height:1.3;">Hello ${e(firstName)}, your invoice is ready.</h1>
        <p style="margin:0 0 20px;color:#585E6B;font-size:15px;line-height:1.65;">Attached is the invoice for the agreed contract milestone. The PDF includes the amount due and payment timing.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${RULE};border-bottom:1px solid ${RULE};font-size:14px;border-collapse:collapse;">
          <tr><td style="padding:10px 0;color:${MUTED};">Contract</td><td style="padding:10px 0;color:${INK};text-align:right;">${e(input.contractTitle)}</td></tr>
          <tr><td style="padding:10px 0;color:${MUTED};">Milestone</td><td style="padding:10px 0;color:${INK};text-align:right;">${e(input.milestoneName)}</td></tr>
          <tr><td style="padding:10px 0;color:${MUTED};">Amount due</td><td style="padding:10px 0;color:${INK};text-align:right;font-weight:bold;">${e(input.amount)}</td></tr>
          <tr><td style="padding:10px 0;color:${MUTED};">Due date</td><td style="padding:10px 0;color:${INK};text-align:right;">${e(input.dueDate || 'Per contract terms')}</td></tr>
        </table>
        <h2 style="margin:22px 0 8px;color:${INK};font-size:16px;">Payment details (${e(input.currency)})</h2>
        <div style="padding:14px 16px;background:#F7F7F3;border:1px solid ${RULE};color:${INK};font-size:13px;line-height:1.7;">${input.paymentDetails.map((line) => e(line)).join('<br>')}</div>
        <p style="margin:20px 0 0;color:${MUTED};font-size:13px;line-height:1.6;">If you have a question about this invoice, reply to this email and we will help.</p>
      </td></tr>
    </table></td></tr>
  </table>`;
}


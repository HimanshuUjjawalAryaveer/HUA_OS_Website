# HUA OS contact form setup

The `/contact` page now has a working server-side form. Each valid visitor submission is sent to the maintainer inbox through Resend. The visitor's email address is placed in `Reply-To`, so you can reply to that person from your email client.

## 1. Create a Resend account and API key

1. Go to https://resend.com/signup and sign up using the email inbox where you want to receive HUA OS queries.
2. Open https://resend.com/api-keys.
3. Create an API key with **Sending access** (not Full access).
4. Copy the key. It starts with `re_`. Treat it like a password.

## 2. Add Vercel environment variables

In the Vercel dashboard, open the HUA OS project → **Settings → Environment Variables**. Add these variables and select **Production**. Also select Preview/Development only if you want the form enabled in those environments.

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | The private API key from Resend (`re_...`) |
| `CONTACT_TO_EMAIL` | The same email address you used to create your Resend account |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` |

Do not add the `NEXT_PUBLIC_` prefix to any of these values. Never put the Resend key in source code or commit it to GitHub.

## 3. Redeploy

After saving the variables, go to Vercel → **Deployments** and redeploy the latest production deployment, or push a new commit. Environment variable changes only apply to new deployments.

## 4. Test the form

1. Open your deployed site's `/contact` page.
2. Submit a test message using an email address you can access.
3. Check the inbox associated with your Resend account, including Spam/Junk.
4. Reply to the notification; the visitor's submitted address is configured as `Reply-To`.

## Important Resend testing restriction

Resend's shared `onboarding@resend.dev` sender is for testing and can send only to the email address associated with your Resend account. This is suitable for the initial setup without buying a domain. To deliver messages to a different maintainer inbox, first add and verify a domain you control in Resend, then change `CONTACT_FROM_EMAIL` to an address on that verified domain. A free hosting hostname such as `*.vercel.app` is not a domain you control for email authentication.

## Local development

Copy the same three settings into `.env.local` (which must remain untracked by Git). Restart `npm run dev` after changing environment variables.

## Abuse protection and limitations

The route validates all fields, limits message length, includes a hidden honeypot field, and applies a best-effort per-IP throttle within each running server instance. In-memory throttling is not globally shared across serverless instances; if the form attracts abuse or significant traffic, add a shared rate limiter or edge firewall rule. The route does not store submissions in a database; Resend delivers them to the configured inbox.

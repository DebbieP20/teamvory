import "server-only";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { siteConfig } from "@/lib/site-config";
import { appUrl } from "@/lib/urls";

const DAY = 24 * 60 * 60 * 1000;
const longDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/New_York",
});

export type NewBusiness = { businessName: string; ownerName: string; ownerEmail: string; signedUpAt: Date };

/**
 * The email TeamVory's own inbox gets when a business signs up. Billing isn't built yet
 * (launch checklist, B5), so this is how the owner of TeamVory knows when a trial ends.
 */
export function signupAlert(b: NewBusiness, baseUrl: string) {
  const { trialDays } = siteConfig.pricing;
  const trialEnds = new Date(b.signedUpAt.getTime() + trialDays * DAY);
  return {
    subject: `New business on TeamVory: ${b.businessName}`,
    text: [
      `${b.businessName} just signed up for TeamVory.`,
      "",
      `Owner: ${b.ownerName} <${b.ownerEmail}>`,
      `Signed up: ${longDate.format(b.signedUpAt)}`,
      `Free trial ends: ${longDate.format(trialEnds)} (${trialDays} days)`,
      "",
      "Nothing is charged automatically. Before the trial ends, contact the owner to agree how they'll pay.",
      "Reply to this email to write to them.",
      "",
      baseUrl,
    ].join("\n"),
  };
}

/** Sends the alert. Never throws: a failed alert must not stop a sign-up. */
export async function sendSignupAlert(businessId: string): Promise<void> {
  const inbox = process.env.CONTACT_INBOX_EMAIL;
  if (!inbox) return;
  try {
    const business = await db.business.findUniqueOrThrow({
      where: { id: businessId },
      select: {
        name: true,
        createdAt: true,
        memberships: { where: { role: "OWNER" }, take: 1, select: { user: { select: { name: true, email: true } } } },
      },
    });
    const owner = business.memberships[0]?.user;
    if (!owner) return;
    const alert = signupAlert(
      { businessName: business.name, ownerName: owner.name, ownerEmail: owner.email, signedUpAt: business.createdAt },
      appUrl(),
    );
    await sendEmail({ to: inbox, replyTo: owner.email, ...alert });
  } catch (e) {
    console.error("Sign-up alert failed", e);
  }
}

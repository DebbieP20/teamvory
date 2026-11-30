import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ db: {} }));
vi.mock("@/lib/email", () => ({ sendEmail: vi.fn() }));
import { signupAlert } from "./signup-alert";

describe("signupAlert", () => {
  it("names the business and owner, and says when the 14-day trial ends", () => {
    const alert = signupAlert(
      { businessName: "Harbor Lane Café", ownerName: "Dana Owner", ownerEmail: "dana@example.com", signedUpAt: new Date("2027-03-01T15:00:00Z") },
      "https://teamvory.vercel.app",
    );
    expect(alert.subject).toBe("New business on TeamVory: Harbor Lane Café");
    expect(alert.text).toContain("Owner: Dana Owner <dana@example.com>");
    expect(alert.text).toContain("Signed up: Mon, Mar 1, 2027");
    expect(alert.text).toContain("Free trial ends: Mon, Mar 15, 2027 (14 days)");
  });
});

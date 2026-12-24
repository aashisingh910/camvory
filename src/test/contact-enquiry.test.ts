import { describe, expect, it } from "vitest";

import { contactEnquirySchema } from "@/lib/contact-enquiry";

describe("contact enquiry validation", () => {
  it("trims a valid enquiry before preparing it for WhatsApp", () => {
    const result = contactEnquirySchema.safeParse({
      name: "  Asha Singh  ",
      email: "asha@example.com",
      organization: "  CAMVORY Retail  ",
      space: "Retail store",
      message: "  We want to understand visitor peaks.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Asha Singh");
      expect(result.data.organization).toBe("CAMVORY Retail");
    }
  });

  it("rejects malformed or oversized contact details", () => {
    const malformed = contactEnquirySchema.safeParse({
      name: "A",
      email: "not-an-email",
      organization: "",
      space: "",
      message: "Short",
    });
    const oversized = contactEnquirySchema.safeParse({
      name: "A".repeat(101),
      email: "asha@example.com",
      organization: "",
      space: "Retail store",
      message: "We want to understand visitor peaks.",
    });

    const unsupportedSpace = contactEnquirySchema.safeParse({ name: "Asha Singh", email: "asha@example.com", organization: "", space: "<script>", message: "We want to understand visitor peaks." });

    expect(malformed.success).toBe(false);
    expect(oversized.success).toBe(false);
    expect(unsupportedSpace.success).toBe(false);
  });
});
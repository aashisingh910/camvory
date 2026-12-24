import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email must be 255 characters or fewer."),
  organization: z.string().trim().max(120, "Organization must be 120 characters or fewer.").optional().default(""),
  space: z.enum(["Retail store", "Fashion store", "Jewellery showroom", "Furniture showroom", "Shopping mall", "Supermarket", "Exhibition", "Temple or public venue", "Other"], { error: "Choose the type of space you operate." }),
  phone: z.string().trim().max(20, "Phone must be 20 characters or fewer.").regex(/^[0-9+()\-\s]*$/, "Phone can only contain digits, spaces, + and -.").optional().default(""),
  locations: z.enum(["", "1 location", "2–5 locations", "6–20 locations", "20+ locations"]).optional().default(""),
  message: z.string().trim().min(10, "Please add a little more detail (at least 10 characters).").max(1200, "Message must be 1,200 characters or fewer."),
});
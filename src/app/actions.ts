"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactForm(values: z.infer<typeof contactSchema>) {
  const validatedFields = contactSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid form data. Please check your inputs.",
    };
  }
  
  // In a real application, you would integrate an email service here.
  // For example, using Nodemailer, Resend, or SendGrid.
  // The target email is shashankgowdar2406@gmail.com
  console.log("--- New Contact Form Submission ---");
  console.log("Name:", validatedFields.data.name);
  console.log("Email:", validatedFields.data.email);
  console.log("Message:", validatedFields.data.message);
  console.log("---------------------------------");
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Always return success for this demo
  return { 
    success: true,
    message: "Your message has been sent successfully!",
  };
}

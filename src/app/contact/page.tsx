import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact the MessageLab team for questions, feedback, support, or business inquiries.", alternates: { canonical: `${siteConfig.url}/contact` }, robots: { index: true, follow: true } };

export default function ContactPage() {
  return (
    <InfoPageLayout
      title="Contact Us"
      contentKey="contact_page"
      defaultContent={`
        <p>We'd love to hear from you! Whether you have a question, feedback, or need support, our team is here to help.</p>

        <h2>Get in Touch</h2>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:info.mahin.ltd@gmail.com">info.mahin.ltd@gmail.com</a></li>
          <li><strong>WhatsApp:</strong> <a href="https://wa.me/8801836171236" target="_blank" rel="noopener noreferrer">01836171236</a></li>
          <li><strong>Support Call:</strong> <a href="tel:+8809658951973">+8809658951973</a></li>
          <li><strong>Facebook:</strong> <a href="https://www.facebook.com/tanvir8268" target="_blank" rel="noopener noreferrer">facebook.com/tanvir8268</a></li>
          <li><strong>GitHub:</strong> <a href="https://github.com/mahinltd" target="_blank" rel="noopener noreferrer">github.com/mahinltd</a></li>
        </ul>

        <h2>Response Time</h2>
        <p>We typically respond to all inquiries within 24 business hours. For urgent issues, please reach out via WhatsApp or our support call number.</p>
      `}
    />
  );
}
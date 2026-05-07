import React from "react";
import { Metadata } from "next";
import ContactPage from "@/components/features/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | MoreFusion Support",
  description: "Have questions or feedback? Get in touch with the MoreFusion team.",
};

export default function Contact() {
  return <ContactPage />;
}

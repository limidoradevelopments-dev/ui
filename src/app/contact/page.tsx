import ContactForm from "@/components/contact-form";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl animate-fade-in-up">
        <div className="mb-12 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a project in mind, a question, or just want to say hi? I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-headline text-2xl font-bold">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href="mailto:hello@motionfolio.com" className="text-muted-foreground transition-colors hover:text-primary">
                    hello@motionfolio.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-muted-foreground">+1 (234) 567-890</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="mb-6 font-headline text-2xl font-bold">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

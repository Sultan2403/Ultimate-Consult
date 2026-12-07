import { useState } from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Alert from "../../UI/Alert";
import Button from "../../UI/Button";
import Field from "../../UI/Field";
import Reveal from "../../UI/Reveal";
import MeridianArcs from "../../Visuals/MeridianArcs";
import { validateContactForm } from "../../../Helpers/Validation/contactFormValidation";
import useCustomer from "../../../Hooks/useCustomer";
import { CONTACT } from "../../../Content/site";

const initialFormState = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  businessName: "",
  message: "",
};

const MESSAGE_MIN = 50; // keep in step with contactFormValidation.js

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "Call or WhatsApp",
    value: CONTACT.phoneDisplay,
    href: CONTACT.whatsappHref,
    external: true,
  },
  { icon: Mail, label: "Email", value: CONTACT.email, href: CONTACT.emailHref },
];

export default function Contact_Us() {
  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});

  const { data, error, loading, postCustomerData } = useCustomer();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(formData);
    setFormErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    postCustomerData(formData);
  };

  // Clear the form once per successful submission (render-time reset, no effect needed).
  const [clearedFor, setClearedFor] = useState(null);
  if (data && data !== clearedFor) {
    setClearedFor(data);
    setFormData(initialFormState);
  }

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: handleInputChange,
    error: formErrors[name],
  });

  const messageLength = formData.message.trim().length;

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <Reveal
        y={24}
        className="mx-auto grid max-w-content overflow-hidden rounded-card border border-uc-border-base lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        {/* Panel: deep navy in both themes. */}
        <div className="relative isolate flex flex-col overflow-hidden bg-uc-surface-inverse p-8 sm:p-10 lg:p-12">
          <MeridianArcs className="absolute -bottom-40 -right-40 -z-10 h-[30rem] w-[30rem] text-uc-text-on-inverse/[0.08]" />
          <p className="flex items-center gap-3 text-label-caps uppercase text-uc-accent-on-inverse">
            <span className="h-px w-6 bg-uc-accent-on-inverse" aria-hidden="true" />
            Book a consultation
          </p>
          <h2 id="contact-title" className="mt-4 text-balance font-display text-display-lg text-uc-text-on-inverse">
            Tell us about your business.
          </h2>
          <p className="mt-4 text-body-lg text-uc-text-on-inverse-muted">
            Share a few details about where your finances stand. We'll get back to you to arrange a consultation.
          </p>

          <ul className="mt-10 space-y-1 border-t border-uc-border-on-inverse pt-6 lg:mt-auto">
            {CHANNELS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group -mx-3 flex items-center gap-4 rounded-ui px-3 py-3 transition-colors hover:bg-uc-text-on-inverse/5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-ui border border-uc-border-on-inverse text-uc-accent-on-inverse">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-label-caps uppercase text-uc-text-on-inverse-muted">{label}</span>
                    <span className="block break-all font-medium text-uc-text-on-inverse group-hover:underline">{value}</span>
                  </span>
                  {external && <span className="sr-only">(opens WhatsApp in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-uc-surface-layer-1 p-6 sm:p-10 lg:p-12">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <AnimatePresence initial={false}>
              {error && (
                <motion.div key="error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Alert tone="error">{error}</Alert>
                </motion.div>
              )}
              {data?.message && (
                <motion.div key="success" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Alert tone="success">{data.message}</Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First name" autoComplete="given-name" {...field("firstName")} />
              <Field label="Last name" autoComplete="family-name" {...field("lastName")} />
              <Field
                label="Phone number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+234 800 000 0000"
                hint="Include your country code"
                {...field("phoneNumber")}
              />
              <Field label="Email address" type="email" autoComplete="email" placeholder="you@business.com" {...field("email")} />
            </div>

            <Field label="Business name" autoComplete="organization" placeholder="Company Ltd" {...field("businessName")} />

            <Field
              label="How can we help?"
              multiline
              rows={5}
              placeholder="What does your business do, and what's going on with your books, tax or cash flow?"
              hint={`${messageLength < MESSAGE_MIN ? `At least ${MESSAGE_MIN} characters · ` : ""}${messageLength} written`}
              {...field("message")}
            />

            <Button type="submit" size="lg" fullWidth loading={loading} loadingText="Sending…" className="mt-1">
              Send inquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

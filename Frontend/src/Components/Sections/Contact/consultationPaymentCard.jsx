// Dormant: the paid-consultation flow is switched off (see ConsultationPaymentPage.jsx).
// Note that useCustomer does not expose initializePayment yet; add it before reviving this.
import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";
import Alert from "../../UI/Alert";
import Button from "../../UI/Button";
import Field from "../../UI/Field";
import useCustomer from "../../../Hooks/useCustomer";

export default function ConsultationPaymentCard() {
  const { initializePayment, loading, data, error } = useCustomer();
  const [email, setEmail] = useState("");

  const handleStartPayment = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    initializePayment(email.trim());
  };

  useEffect(() => {
    if (data?.success) window.location.href = data?.authorization_url;
  }, [data]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6 sm:p-8">
      <div>
        <h2 className="font-display text-display-md text-uc-text-primary">Pay to continue</h2>
        <p className="mt-2 text-body-md text-uc-text-secondary">
          Complete payment first, then you will be redirected to submit your consultation details.
        </p>
      </div>

      {error && <Alert>{error?.response?.data?.message || "Unable to start payment. Please try again."}</Alert>}

      <form className="flex flex-col gap-4" onSubmit={handleStartPayment}>
        <Field label="Email address" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <Button type="submit" size="lg" fullWidth loading={loading} loadingText="Redirecting…">
          Pay ₦50,000
          <CreditCard className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </div>
  );
}

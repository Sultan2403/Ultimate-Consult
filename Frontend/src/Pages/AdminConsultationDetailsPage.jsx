import { useEffect, useMemo } from "react";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import AdminShell from "../Components/Admin/AdminShell";
import Alert from "../Components/UI/Alert";
import Button from "../Components/UI/Button";
import Spinner from "../Components/UI/Spinner";
import StatusPill from "../Components/UI/StatusPill";
import useAdmin from "../Hooks/useAdmin";
import { cn } from "../Helpers/Utils/cn";

const STATUSES = ["Pending", "Completed", "Cancelled"];

const ACTIVE_STATUS = {
  Pending: "bg-uc-warning/10 text-uc-warning border-uc-warning/40",
  Completed: "bg-uc-success/10 text-uc-success border-uc-success/40",
  Cancelled: "bg-uc-text-muted/10 text-uc-text-primary border-uc-border-strong",
};

function formatDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Detail({ label, children }) {
  return (
    <div className="border-b border-uc-border-base py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="text-label-caps uppercase text-uc-text-muted sm:pt-0.5">{label}</dt>
      <dd className="mt-1 text-body-md text-uc-text-primary sm:mt-0">{children}</dd>
    </div>
  );
}

export default function AdminConsultationDetailsPage() {
  const { consultationId } = useParams();
  const { data, loading, error, updateConsultationStatus, getOneConsultation } = useAdmin();

  const consultation = useMemo(() => data?.customer || null, [data]);

  useEffect(() => {
    // useAdmin rethrows after storing the error; the error is shown from state.
    getOneConsultation(consultationId).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload only when the id changes
  }, [consultationId]);

  const currentStatus = consultation?.consultationStatus || "Pending";

  const handleStatusChange = (status) => {
    if (status === consultation.consultationStatus) return;
    updateConsultationStatus({ consultationId, consultationStatus: status }).catch(() => {});
  };

  return (
    <AdminShell>
      <Link
        to="/admin/consultations"
        className="inline-flex items-center gap-1.5 rounded-ui text-body-sm font-semibold text-uc-text-secondary hover:text-uc-text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All consultations
      </Link>

      {error && <Alert className="mt-6">{error}</Alert>}

      {loading && !consultation && (
        <div className="mt-6 grid min-h-64 place-items-center rounded-card border border-uc-border-base bg-uc-surface-layer-1">
          <Spinner label="Loading consultation" />
        </div>
      )}

      {!loading && !error && !consultation && (
        <div className="mt-6 rounded-card border border-uc-border-base bg-uc-surface-layer-1 px-6 py-12 text-center text-body-md text-uc-text-secondary">
          Consultation not found
        </div>
      )}

      {consultation && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <article className="rounded-card border border-uc-border-base bg-uc-surface-layer-1">
            <header className="border-b border-uc-border-base p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusPill status={currentStatus} />
                <span className="font-mono text-figure-sm text-uc-text-muted tnum">#{consultation.id?.slice(-6)}</span>
              </div>
              <h1 className="mt-4 font-display text-display-md text-uc-text-primary">
                {`${consultation.firstName || ""} ${consultation.lastName || ""}`.trim() || "Unknown user"}
              </h1>
              <p className="mt-1 text-body-lg text-uc-text-secondary">{consultation.businessName || "No business provided"}</p>
            </header>

            <div className="p-6 sm:p-8">
              <h2 className="text-label-caps uppercase text-uc-text-muted">Message</h2>
              <p className="mt-3 max-w-prose whitespace-pre-wrap text-body-lg text-uc-text-primary">
                {consultation.message || "No message provided"}
              </p>

              <dl className="mt-8 border-t border-uc-border-base">
                <Detail label="Email">
                  <span className="break-all">{consultation.email || "Not provided"}</span>
                </Detail>
                <Detail label="Phone">
                  <span className="font-mono tnum">{consultation.phoneNumber || "Not provided"}</span>
                </Detail>
                <Detail label="Received">
                  <span className="font-mono text-figure-md tnum">{formatDate(consultation.createdAt)}</span>
                </Detail>
                <Detail label="Last updated">
                  <span className="font-mono text-figure-md tnum">{formatDate(consultation.updatedAt)}</span>
                </Detail>
              </dl>
            </div>
          </article>

          <aside className="flex flex-col gap-6">
            <section aria-labelledby="status-title" className="rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6">
              <h2 id="status-title" className="text-headline-sm text-uc-text-primary">Status</h2>
              <p className="mt-1 text-body-sm text-uc-text-muted">Choose a status to update this request.</p>
              <div role="group" aria-label="Consultation status" className="mt-4 flex flex-col gap-2">
                {STATUSES.map((status) => {
                  const isActive = currentStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => handleStatusChange(status)}
                      aria-pressed={isActive}
                      disabled={loading}
                      className={cn(
                        "flex h-10 items-center justify-between rounded-ui border px-3.5 text-body-sm font-semibold transition-colors disabled:opacity-60",
                        isActive
                          ? ACTIVE_STATUS[status]
                          : "border-uc-border-base text-uc-text-secondary hover:border-uc-border-interactive hover:bg-uc-surface-layer-2 hover:text-uc-text-primary",
                      )}
                    >
                      {status}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </section>

            <section aria-labelledby="reach-title" className="rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6">
              <h2 id="reach-title" className="text-headline-sm text-uc-text-primary">Get in touch</h2>
              <div className="mt-4 flex flex-col gap-2">
                {consultation.email && (
                  <Button href={`mailto:${consultation.email}`} variant="secondary" fullWidth className="justify-start">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send email
                  </Button>
                )}
                {consultation.phoneNumber && (
                  <>
                    <Button href={`tel:${consultation.phoneNumber}`} variant="secondary" fullWidth className="justify-start">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </Button>
                    <Button
                      href={`https://wa.me/${consultation.phoneNumber.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      fullWidth
                      className="justify-start"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </Button>
                  </>
                )}
                {!consultation.email && !consultation.phoneNumber && (
                  <p className="text-body-sm text-uc-text-muted">No contact details provided.</p>
                )}
              </div>
            </section>
          </aside>
        </div>
      )}
    </AdminShell>
  );
}

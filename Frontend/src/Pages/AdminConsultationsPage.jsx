import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Inbox, Search } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import AdminShell from "../Components/Admin/AdminShell";
import Alert from "../Components/UI/Alert";
import Field from "../Components/UI/Field";
import Spinner from "../Components/UI/Spinner";
import StatusPill from "../Components/UI/StatusPill";
import useAdmin from "../Hooks/useAdmin";

const STATUSES = ["Pending", "Completed", "Cancelled"];

const fullName = (c) => `${c.firstName || ""} ${c.lastName || ""}`.trim() || "Unknown user";

function formatDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

export default function AdminConsultationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, loading, error, getConsultations } = useAdmin();

  useEffect(() => {
    // useAdmin rethrows after storing the error; the error is shown from state.
    getConsultations().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load once on mount
  }, []);

  const consultations = useMemo(() => data?.customers || [], [data]);

  const counts = useMemo(() => {
    const tally = { Pending: 0, Completed: 0, Cancelled: 0 };
    consultations.forEach((c) => {
      const status = c.consultationStatus || "Pending";
      if (status in tally) tally[status] += 1;
    });
    return tally;
  }, [consultations]);

  const filtered = useMemo(() => {
    if (!searchTerm) return consultations;
    const q = searchTerm.toLowerCase();
    return consultations.filter(
      (c) =>
        fullName(c).toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.businessName?.toLowerCase().includes(q) ||
        c.message?.toLowerCase().includes(q),
    );
  }, [consultations, searchTerm]);

  return (
    <AdminShell>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-label-caps uppercase text-uc-accent-text">Admin</p>
          <h1 className="mt-2 font-display text-display-md text-uc-text-primary">Consultations</h1>
        </div>
        <Field
          label="Search consultations"
          hideLabel
          type="search"
          icon={Search}
          placeholder="Search name, email, business…"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="sm:w-80"
        />
      </div>

      {/* Summary row, set like the totals line of a ledger. */}
      <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-card border border-uc-border-base bg-uc-surface-layer-1 sm:grid-cols-4">
        {[["Total", consultations.length], ...STATUSES.map((s) => [s, counts[s]])].map(([label, value], index) => (
          <div
            key={label}
            className={
              "flex flex-col-reverse gap-1 border-uc-border-base px-5 py-4 " +
              (index % 2 ? "border-l " : "") +
              (index > 1 ? "border-t sm:border-t-0 " : "") +
              (index === 2 ? "sm:border-l" : "")
            }
          >
            <dt className="text-body-sm text-uc-text-secondary">{label}</dt>
            <dd className="font-mono text-figure-lg text-uc-text-primary tnum">{loading ? "–" : value}</dd>
          </div>
        ))}
      </dl>

      {error && <Alert className="mt-6">{error}</Alert>}

      <div className="mt-6 overflow-hidden rounded-card border border-uc-border-base bg-uc-surface-layer-1">
        {loading ? (
          <div className="grid min-h-56 place-items-center">
            <Spinner label="Loading consultations" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="ledger-ruled grid min-h-56 place-items-center px-6 text-center">
            <div className="rounded-ui bg-uc-surface-layer-1 px-4 py-3">
              <Inbox className="mx-auto h-6 w-6 text-uc-text-muted" aria-hidden="true" />
              <p className="mt-2 text-body-md font-medium text-uc-text-primary">No consultations found</p>
              {searchTerm && <p className="text-body-sm text-uc-text-muted">Try a different search.</p>}
            </div>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="hidden border-b border-uc-border-base bg-uc-surface-layer-2/60 md:table-header-group">
              <tr className="text-label-caps uppercase text-uc-text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Client
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Message
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Received
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="w-10 px-5 py-3">
                  <span className="sr-only">Open</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-uc-border-base">
              {filtered.map((c, index) => (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index, 12) * 0.035, duration: 0.3 }}
                  className="group relative block transition-colors hover:bg-uc-surface-layer-2 md:table-row"
                >
                  <td className="block px-5 pt-4 md:table-cell md:py-4 md:align-top">
                    {/* The name link covers the whole row (after:inset-0), so any click opens the record. */}
                    <Link
                      to={`/admin/consultations/${c.id}`}
                      className="font-medium text-uc-text-primary after:absolute after:inset-0 group-hover:underline"
                    >
                      {fullName(c)}
                    </Link>
                    <p className="text-body-sm text-uc-text-secondary">{c.businessName || "No business provided"}</p>
                    <p className="break-all text-body-sm text-uc-text-muted">{c.email}</p>
                  </td>
                  <td className="block px-5 pt-2 md:table-cell md:max-w-sm md:py-4 md:align-top">
                    <p className="line-clamp-2 text-body-sm text-uc-text-secondary">{c.message || "No message provided"}</p>
                  </td>
                  <td className="inline-block px-5 pb-4 pt-3 md:table-cell md:whitespace-nowrap md:py-4 md:align-top">
                    <span className="font-mono text-figure-sm text-uc-text-secondary tnum">{formatDate(c.createdAt)}</span>
                  </td>
                  <td className="inline-block pb-4 pt-3 md:table-cell md:px-5 md:py-4 md:align-top">
                    <StatusPill status={c.consultationStatus || "Pending"} />
                  </td>
                  <td className="hidden px-5 py-4 text-uc-text-muted md:table-cell md:align-top">
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}

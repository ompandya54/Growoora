// Pipeline stages for contact-form inquiries in /admin.
export const INQUIRY_STATUSES = [
  { id: "new", label: "New", dot: "bg-[#8FE63B]", chip: "bg-[#8FE63B]/20 text-[#2c6b0a]" },
  { id: "contacted", label: "Contacted", dot: "bg-sky-500", chip: "bg-sky-100 text-sky-800" },
  { id: "proposal", label: "Proposal sent", dot: "bg-amber-500", chip: "bg-amber-100 text-amber-800" },
  { id: "won", label: "Won", dot: "bg-[#20A85A]", chip: "bg-emerald-100 text-emerald-800" },
  { id: "lost", label: "Lost", dot: "bg-[#555754]", chip: "bg-[#E9E9E2] text-[#555754]" },
  { id: "spam", label: "Spam", dot: "bg-red-500", chip: "bg-red-100 text-red-700" },
];

export function statusMeta(id) {
  return INQUIRY_STATUSES.find((s) => s.id === id) || INQUIRY_STATUSES[0];
}

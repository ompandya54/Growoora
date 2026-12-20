"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/adminAuth";
import { addInquiryNote, deleteInquiry, setInquiryStatus } from "@/lib/inquiries";

// Every mutation re-checks the session: server actions are public endpoints.

export async function updateStatus(formData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  await setInquiryStatus(id, String(formData.get("status")));
  revalidatePath("/admin");
  revalidatePath(`/admin/inquiries/${id}`);
}

export async function addNote(formData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  await addInquiryNote(id, formData.get("note"));
  revalidatePath(`/admin/inquiries/${id}`);
}

export async function removeInquiry(formData) {
  await requireAdmin();
  await deleteInquiry(String(formData.get("id")));
  revalidatePath("/admin");
  redirect("/admin");
}

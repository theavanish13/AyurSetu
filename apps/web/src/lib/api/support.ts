import { apiPost } from "@ayursetu/utils";
import { webApiClient } from "./client";

export type EnquiryTopic = "REGULATORY" | "MARKETPLACE" | "DISTRIBUTOR" | "OTHER";

export interface EnquiryPayload {
  topic: EnquiryTopic;
  fullName: string;
  mobile: string;
  email: string;
  companyName?: string;
  serviceSlug?: string;
  preferredCallbackDate?: string;
  message: string;
  attachments?: Array<{ fileName: string; mimeType: string; fileSizeBytes: number }>;
}

export function submitEnquiry(payload: EnquiryPayload) {
  return apiPost<{ success: boolean; referenceNumber: string; team: string; message: string }>(
    webApiClient,
    "/support/enquiries",
    payload,
  );
}

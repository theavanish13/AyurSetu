"use client";

import React, { useId, useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";
import { DOCUMENT_REQUIREMENTS, DOCUMENT_LABELS, type OnboardingDocType } from "@/lib/manufacturers-data";
import { sha256OfFile, type OnboardingDocumentPayload } from "@/lib/api/manufacturers";

export interface StagedDocument extends OnboardingDocumentPayload {
  key: string;
}

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];

interface DocumentUploaderProps {
  documents: StagedDocument[];
  onChange: (documents: StagedDocument[]) => void;
  /** Hide the requirement checklist (e.g. when responding to corrections). */
  compact?: boolean;
}

function formatSize(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function DocumentUploader({ documents, onChange, compact }: DocumentUploaderProps) {
  const inputId = useId();
  const [docType, setDocType] = useState<OnboardingDocType>(() => {
    const firstMissing = DOCUMENT_REQUIREMENTS.find((r) => r.required && !documents.some((d) => d.documentType === r.type));
    return firstMissing?.type || "PAN_CARD";
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const addFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    const rejected: string[] = [];
    const staged: StagedDocument[] = [];

    for (const file of Array.from(fileList)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        rejected.push(`${file.name}: only PDF, JPG or PNG files are accepted.`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        rejected.push(`${file.name}: larger than 10 MB.`);
        continue;
      }
      staged.push({
        key: `${docType}-${file.name}-${file.size}-${file.lastModified}`,
        documentType: docType,
        fileName: file.name,
        mimeType: file.type,
        fileSizeBytes: file.size,
        sha256Checksum: await sha256OfFile(file),
      });
    }

    const merged = [...documents];
    for (const s of staged) {
      if (!merged.some((d) => d.key === s.key)) merged.push(s);
    }
    onChange(merged);
    setErrors(rejected);
    setBusy(false);

    // Advance the selector to the next missing required document.
    const nextMissing = DOCUMENT_REQUIREMENTS.find((r) => r.required && !merged.some((d) => d.documentType === r.type));
    if (nextMissing) setDocType(nextMissing.type);
  };

  return (
    <div>
      <div className="form" style={{ marginBottom: "14px" }}>
        <div className="field full">
          <label htmlFor={`${inputId}-type`}>This upload is a</label>
          <select id={`${inputId}-type`} value={docType} onChange={(e) => setDocType(e.target.value as OnboardingDocType)}>
            {DOCUMENT_REQUIREMENTS.map((r) => (
              <option key={r.type} value={r.type}>
                {r.label} ({r.requirement})
              </option>
            ))}
          </select>
        </div>
      </div>

      <label
        className="drop-zone"
        htmlFor={inputId}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
      >
        <Icon name="upload" />
        <b>{busy ? "Preparing files…" : `Upload ${DOCUMENT_LABELS[docType].toLowerCase()}`}</b>
        <span>Drag files here or browse · PDF, JPG or PNG up to 10 MB</span>
        <input
          type="file"
          id={inputId}
          multiple
          hidden
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      {errors.length > 0 && (
        <div className="notice" style={{ marginTop: "12px" }} role="alert">
          <Icon name="info" />
          <span>{errors.join(" ")}</span>
        </div>
      )}

      {documents.length > 0 && (
        <div className="files">
          {documents.map((d) => (
            <div key={d.key} className="file">
              <Icon name="doc" />
              <span>
                <b>{DOCUMENT_LABELS[d.documentType]}</b> · {d.fileName}
              </span>
              <small className="muted">{formatSize(d.fileSizeBytes)}</small>
              <button
                type="button"
                aria-label={`Remove ${d.fileName}`}
                onClick={() => onChange(documents.filter((x) => x.key !== d.key))}
              >
                <Icon name="x" />
              </button>
            </div>
          ))}
        </div>
      )}

      {!compact && (
        <div className="tbl-wrap" style={{ marginTop: "18px" }}>
          <table className="tbl" style={{ minWidth: 0 }}>
            <thead>
              <tr>
                <th>Document</th>
                <th>Requirement</th>
                <th>Staged</th>
              </tr>
            </thead>
            <tbody>
              {DOCUMENT_REQUIREMENTS.filter((r) => r.type !== "OTHER").map((r) => {
                const count = documents.filter((d) => d.documentType === r.type).length;
                return (
                  <tr key={r.type}>
                    <td>{r.label}</td>
                    <td>
                      <span className={`chip ${r.required ? "amber" : "grey"}`}>{r.requirement}</span>
                    </td>
                    <td>{count > 0 ? <span className="chip"><Icon name="tick" /> {count} file{count > 1 ? "s" : ""}</span> : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

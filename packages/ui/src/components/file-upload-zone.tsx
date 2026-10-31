"use client";

import * as React from "react";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  X,
  Lock,
} from "lucide-react";
import { cn } from "@ayursetu/utils";

export interface UploadedFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  progress: number;
  status: "idle" | "uploading" | "success" | "error";
  errorMessage?: string;
  url?: string;
}

export interface FileUploadZoneProps extends React.HTMLAttributes<HTMLDivElement> {
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  onFilesSelected?: (files: File[]) => void;
  onUpload?: (file: File) => Promise<{ url: string; key?: string }>;
  onFileRemoved?: (fileId: string) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export const FileUploadZone = React.forwardRef<HTMLDivElement, FileUploadZoneProps>(
  (
    {
      accept = ".pdf,.png,.jpg,.jpeg,.webp",
      maxSizeMb = 10,
      multiple = false,
      onFilesSelected,
      onUpload,
      onFileRemoved,
      label = "Upload Regulatory Documents & Certificates",
      description = "Drag & drop PDF, PNG, or JPEG (Schedule T GMP, COA, Form 25-D License, or Prescriptions)",
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const fileInputRef = React.useRef<HTMLInputElement | null>(null);
    const [isDragOver, setIsDragOver] = React.useState(false);
    const [fileList, setFileList] = React.useState<UploadedFileItem[]>([]);
    const [globalError, setGlobalError] = React.useState<string | null>(null);

    const maxSizeBytes = maxSizeMb * 1024 * 1024;

    const handleFiles = async (rawFiles: FileList | File[]) => {
      if (disabled) return;
      setGlobalError(null);

      const incoming = Array.from(rawFiles);
      const validFiles: File[] = [];

      for (const file of incoming) {
        if (file.size > maxSizeBytes) {
          setGlobalError(
            `File "${file.name}" exceeds the maximum allowed size of ${maxSizeMb} MB.`,
          );
          return;
        }
        validFiles.push(file);
      }

      if (onFilesSelected) {
        onFilesSelected(validFiles);
      }

      const newItems: UploadedFileItem[] = validFiles.map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        file,
        name: file.name,
        size: file.size,
        progress: onUpload ? 10 : 100,
        status: onUpload ? "uploading" : "success",
      }));

      setFileList((prev) => (multiple ? [...prev, ...newItems] : newItems));

      // Handle async upload if handler provided
      if (onUpload) {
        for (const item of newItems) {
          try {
            // Simulated upload progression step
            setFileList((prev) =>
              prev.map((f) => (f.id === item.id ? { ...f, progress: 45 } : f)),
            );

            const result = await onUpload(item.file);

            setFileList((prev) =>
              prev.map((f) =>
                f.id === item.id
                  ? { ...f, progress: 100, status: "success", url: result.url }
                  : f,
              ),
            );
          } catch (err: unknown) {
            const errorMsg =
              err instanceof Error ? err.message : "Presigned S3 upload failed";
            setFileList((prev) =>
              prev.map((f) =>
                f.id === item.id
                  ? { ...f, status: "error", errorMessage: errorMsg }
                  : f,
              ),
            );
          }
        }
      }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    };

    const handleRemove = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setFileList((prev) => prev.filter((item) => item.id !== id));
      if (onFileRemoved) {
        onFileRemoved(id);
      }
    };

    return (
      <div ref={ref} className={cn("space-y-3", className)} {...props}>
        {/* Dropzone Container */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => {
            if (!disabled && fileInputRef.current) {
              fileInputRef.current.click();
            }
          }}
          className={cn(
            "relative flex flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#c9d6c6] bg-[#faf6ef]/70 p-6 text-center transition-all cursor-pointer hover:border-[#297148] hover:bg-[#eff5e9]/50",
            isDragOver && "border-[#297148] bg-[#eff5e9] scale-[1.005]",
            disabled && "cursor-not-allowed opacity-60 bg-gray-50",
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleFiles(e.target.files);
              }
            }}
          />

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dae8c3]/60 text-[#0d3d29] mb-3 shadow-xs">
            <UploadCloud className="h-6 w-6 stroke-[2]" />
          </div>

          <h3 className="text-sm font-semibold text-[#0d3d29]">{label}</h3>
          <p className="mt-1 text-xs text-[#5a6a60] max-w-md">{description}</p>

          <div className="mt-3 flex items-center gap-2 text-[11px] text-[#5a6a60]">
            <span className="font-medium text-[#0d3d29] underline decoration-[#297148]">
              Browse computer
            </span>
            <span>•</span>
            <span>Max {maxSizeMb} MB</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#297148]">
              <Lock className="h-3 w-3" />
              S3 AES-256 Encrypted
            </span>
          </div>
        </div>

        {/* Global Error Banner */}
        {globalError && (
          <div className="flex items-center gap-2 p-2.5 rounded-[8px] bg-[#fef2f2] border border-[#f87171] text-xs text-[#7f1d1d] animate-in fade-in-50">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#b91c1c]" />
            <span>{globalError}</span>
          </div>
        )}

        {/* Uploaded File List */}
        {fileList.length > 0 && (
          <div className="space-y-2">
            {fileList.map((item) => {
              const isPdf = item.name.toLowerCase().endsWith(".pdf");

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-[8px] border border-[#e2e9df] bg-white text-xs shadow-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#eff5e9] text-[#0d3d29] shrink-0">
                      {isPdf ? (
                        <FileText className="h-4 w-4 text-[#a33a2b]" />
                      ) : (
                        <ImageIcon className="h-4 w-4 text-[#297148]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#0f2a1e] truncate">
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 text-[10.5px] text-[#5a6a60]">
                        <span>{formatFileSize(item.size)}</span>
                        {item.status === "uploading" && (
                          <span className="text-[#a86b00]">
                            • Uploading {item.progress}%
                          </span>
                        )}
                        {item.status === "success" && (
                          <span className="text-[#2f7d3e] flex items-center gap-0.5">
                            • Verified S3
                          </span>
                        )}
                        {item.status === "error" && (
                          <span className="text-[#b91c1c]">
                            • {item.errorMessage || "Upload failed"}
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      {item.status === "uploading" && (
                        <div className="w-full bg-[#e2e9df] rounded-full h-1 mt-1.5 overflow-hidden">
                          <div
                            className="bg-[#297148] h-1 rounded-full transition-all duration-300"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions & Status */}
                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === "success" && (
                      <CheckCircle2 className="h-4 w-4 text-[#2f7d3e]" />
                    )}
                    {item.status === "error" && (
                      <AlertCircle className="h-4 w-4 text-[#b91c1c]" />
                    )}

                    <button
                      type="button"
                      onClick={(e) => handleRemove(item.id, e)}
                      className="rounded-full p-1 text-[#5a6a60] hover:text-[#b91c1c] hover:bg-[#fbe8e4] transition-colors focus:outline-none"
                      aria-label="Remove uploaded file"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  },
);
FileUploadZone.displayName = "FileUploadZone";


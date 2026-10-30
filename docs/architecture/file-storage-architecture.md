# AyurSetu Architecture – File Storage & Media Processing Blueprint

**Document ID:** `AYU-ARCH-FILE-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-011`  
**Standard:** Enterprise S3-Compatible Object Storage & Digital Vault Architecture (AWS S3 / Cloudflare R2 / ClamAV / Sharp)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (Split-Screen Document Viewer & Seller Vault)  

---

## 1. Executive Summary & Storage Scope

AyurSetu manages two fundamentally distinct classes of binary media:
1. **Public E-Commerce Assets:** High-resolution product formulation photography, botanical herb imagery, category icons, and brand marks requiring global CDN distribution with sub-50ms latency.
2. **Confidential Statutory Records:** Sensitive legal regulatory documents, including **Form 25D** manufacturing licenses, **Schedule T GMP** audit certifications, **NABL Certificate of Analysis (COA)** lab batch reports, and GSTIN/PAN identification filings.

To ensure strict compliance with India's **Drugs & Cosmetics Act (Rule 158B)** and the **Digital Personal Data Protection Act (DPDPA 2023)**, the backend strictly forbids in-memory server buffering of file payloads. Instead, all transfers utilize **Presigned S3 URLs** with server-side encryption (SSE-S3), content-length bounding, and automated antivirus quarantine.

---

## 2. Bucket Topology, IAM Governance & Storage Segregation

```mermaid
graph TD
    subgraph Clients["Frontend Clients (Web & Admin)"]
        BrowserPublic["Public Shopper / Vaidya"]
        AuditorAdmin["Compliance Officer / Auditor"]
        SellerMfr["Manufacturer / Brand Owner"]
    end

    subgraph StorageGateways["Storage & Delivery Gateways"]
        CDN["Cloudflare CDN / CloudFront Edge<br/>(Cache-Control: public, max-age=31536000)"]
        APISign["NestJS DocumentsModule<br/>(Issues Short-Lived Pre-Signed URLs)"]
    end

    subgraph ObjectBuckets["Object Storage Buckets (ap-south-1 / Mumbai)"]
        PublicBucket["1. ayursetu-public-assets (S3 / R2)<br/>- Public Read Access via CDN<br/>- Product Images, Icons, Guides<br/>- WebP / AVIF Formats"]
        PrivateVault["2. ayursetu-private-statutory-vault (S3)<br/>- Block ALL Public Access<br/>- SSE-KMS Encrypted<br/>- Form 25D, GMP, NABL COAs, KYC"]
        QuarantineBucket["3. ayursetu-quarantine-buffer<br/>- Temporary Ingestion Area<br/>- Isolated Until ClamAV Clean Scan"]
    end

    BrowserPublic -->|Reads Cached Media| CDN
    CDN --> PublicBucket

    SellerMfr -->|1. Requests Upload URL| APISign
    APISign -->|2. Generates Presigned PUT| QuarantineBucket
    SellerMfr -->|3. Direct PUT Upload| QuarantineBucket

    AuditorAdmin -->|1. Requests Document View| APISign
    APISign -->|2. Generates Presigned GET (15m)| PrivateVault
    AuditorAdmin -->|3. Streams Stream to Viewer Canvas| PrivateVault
```

### 2.1 Bucket Configuration Matrix:

| Bucket Identifier | Access Level | Encryption | Retention & Lifecycle | Allowed MIME Types | Max Size |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **`ayursetu-public-assets`** | Public Read via CDN | SSE-S3 | Retain permanently; CDN cached | `image/jpeg`, `image/png`, `image/webp`, `image/svg+xml` | 5 MB |
| **`ayursetu-private-statutory-vault`** | Fully Private (Pre-signed only) | SSE-KMS (`aws/s3`) | 5 Years (Rule 158B mandatory archive) $\rightarrow$ S3 Glacier | `application/pdf`, `image/jpeg`, `image/png` | 15 MB |
| **`ayursetu-quarantine-buffer`** | Zero External Read | SSE-S3 | Auto-purge after 24 hours if unscanned | All inbound uploads | 15 MB |

---

## 3. Presigned PUT Direct Browser Upload Pipeline

To maintain zero memory footprint on NestJS API pods, uploads never transit the Node.js process:

```mermaid
sequenceDiagram
    autonumber
    actor Seller as Seller / Manufacturer
    participant API as NestJS DocumentsController
    participant S3 as AWS S3 / Cloudflare R2
    participant Queue as BullMQ (doc-processing)

    Seller->>API: POST /documents/upload-intent { fileName, fileSize, mimeType, documentType }
    Note over API: Validates file size <= 15MB, validates MIME whitelist
    API->>S3: getSignedUrlPromise('putObject', { Bucket: 'quarantine', Key, ContentLength, ContentType })
    S3-->>API: Returns Presigned PUT URL (Valid for 15 minutes)
    API-->>Seller: Returns { uploadUrl, fileKey, expiresAt }
    
    Seller->>S3: PUT [uploadUrl] with binary payload (Browser Direct)
    S3-->>Seller: 200 OK (ETag header returned)
    
    Seller->>API: POST /documents/confirm-upload { fileKey, eTag, documentType }
    API->>Queue: Enqueue Job: doc-processing (ClamAV Scan, OCR, Watermark)
    API-->>Seller: 202 Accepted: Document under statutory antivirus & OCR verification.
```

---

## 4. Presigned GET Dynamic Expiration & Watermarking for Audits

When a Compliance Officer or Senior Vaidya opens the **Split-Screen Verification Desk** to inspect a Form 25D license or GMP certificate, the backend verifies authorization before minting a pre-signed URL:

```mermaid
flowchart TD
    OfficerRequest["Auditor Requests Document: GET /documents/:docId/view"] --> AuthCheck{"Is User Authorized?<br/>(Org Owner OR COMPLIANCE_OFFICER)"}
    AuthCheck -- No --> Deny403["403 Forbidden: Unauthorized Document Access"]
    AuthCheck -- Yes --> CheckStatus{"Is Document Status CLEAN & VERIFIED?"}
    
    CheckStatus -- In Quarantine --> Deny400["400 Bad Request: Document in Antivirus Scan"]
    CheckStatus -- Clean --> GenSignedURL["Generate Presigned S3 GET URL:<br/>- Expiration: 900 seconds (15 minutes)<br/>- ResponseContentDisposition: inline; filename='form25d.pdf'"]
    
    GenSignedURL --> LogAudit["Log Access Event in AuditModule:<br/>{ officerId, docId, ipAddress, timestamp }"]
    LogAudit --> ReturnURL["Return { viewUrl, expiresAt }"]
```

---

## 5. Asynchronous File Processing Pipeline (Antivirus, OCR & Watermarking)

Uploaded documents pass through a strict statutory processing pipeline inside the `DocumentProcessingWorker`:

```mermaid
graph TD
    S3Upload["Direct Upload Confirmed in Quarantine Bucket"] --> Worker["BullMQ DocumentProcessingWorker"]
    Worker --> ClamAV{"1. ClamAV Stream Virus Scan"}
    
    ClamAV -- Infected --> QuarantineAction["Delete File from S3 & Alert Compliance Officer"]
    ClamAV -- Clean --> FileType{"2. File Type Router"}
    
    FileType -- Image (Product JPG/PNG) --> Sharp["Sharp Image Processor:<br/>- Resize to 1200px, 800px, 400px<br/>- Convert to WebP & AVIF<br/>- Move to ayursetu-public-assets"]
    
    FileType -- PDF (Form 25D / COA) --> Watermark["PDF-Lib Watermarker:<br/>- Stamp Diagonal Watermark:<br/>'Confidential AyurSetu Audit Copy - [OrgId]'<br/>- Move to ayursetu-private-statutory-vault"]
    
    Watermark --> OCR["Tesseract / AWS Textract OCR Engine:<br/>- Extract License Number<br/>- Extract Expiry Date<br/>- Extract Manufacturer Address"]
    
    OCR --> UpdateDB["Prisma: UPDATE documents SET status = 'READY', ocr_data = $1"]
    UpdateDB --> EmitEvent["EventEmitter2: emit('document.verified', { docId, ocrData })"]
```

---

## 6. Document Retention, Archiving & DPDPA Cryptographic Erasure

### 6.1 Statutory Retention Rules (Rule 158B & Schedule T):
* All manufacturing licenses, loan licenses, and batch COA reports must be retained for a minimum of **5 years** from the date of issuance.
* S3 Lifecycle policies transition documents older than 365 days to **S3 Glacier Flexible Retrieval**, reducing storage costs by over 80% while preserving statutory retrieval capability.

### 6.2 DPDPA 2023 Right to Erasure (Cryptographic Erasure):
Under India's Digital Personal Data Protection Act, when an individual customer or Vaidya requests account deletion:
* Personal identification files (KYC Aadhaar, personal address proofs) are purged using **Cryptographic Erasure (Crypto-Shredding)**: the dedicated encryption key associated with that user's partition in AWS KMS is destroyed, rendering any archived backup ciphertext permanently unrecoverable.
* Statutory transactional invoices and manufacturer licenses are retained as required by tax and pharmaceutical law, with personal contact details pseudonymized.

---

## 7. Summary of Architectural Compliance

This document satisfies all requirements of Task `AYU-ARCH-011`:
1. Multi-bucket topology segregating public CDN assets from private encrypted statutory files.
2. Direct-to-S3 presigned PUT URL upload pipeline with zero server memory overhead.
3. 15-minute presigned GET access URLs with cryptographic audit logging.
4. Asynchronous ClamAV antivirus scanning, PDF audit watermarking, and Sharp WebP thumbnailing.
5. Statutory 5-year retention compliance with S3 Glacier lifecycle and DPDPA crypto-shredding procedures.


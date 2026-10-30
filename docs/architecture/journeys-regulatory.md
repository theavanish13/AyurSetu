# AyurSetu Architecture – Regulatory Consultancy Journeys

**Document ID:** `AYU-JRN-004`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (10 Case statuses, Consultant R. Menon, Fee math)

---

## 1. 10-Stage Case State Machine & Swimlane Flow

The regulatory consultancy journey coordinates the client, assigned consultant, and administrative oversight:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client / Brand Owner
    participant Web as Web Client (apps/web)
    participant API as Regulatory API (apps/api)
    actor Consultant as Regulatory Consultant (R. Menon)
    participant SLA as State Licensing Authority

    Client->>Web: Selects Service (e.g. Manufacturing Licence Assistance)
    Client->>Web: Runs Fee Estimator & Classification Checker
    Client->>Web: Fills Questionnaire & Uploads Business Records
    Web->>API: POST /api/v1/regulatory/applications
    API-->>Client: Generates Reference AS-REG-2026-0312 (Status: New Enquiry)
    
    Note over API,Consultant: Stage 2: Classification Review
    API->>Consultant: Assigns Case to R. Menon
    Consultant->>API: Confirms Formulation Pathway (ASU Drug)
    API->>Client: Status: Documents Pending (Category checklist issued)
    
    Note over Client,Consultant: Stage 4 & 5: Assessment & Quotation
    Client->>Web: Uploads Facility Layout, Formulation & Staff Records
    Consultant->>API: Audits Files -> Generates Quotation (₹24,999 + 18% GST)
    API-->>Client: Status: Quotation Sent
    Client->>Web: Reviews Quote & Clicks "Accept Quotation & Authorise"
    API-->>Client: Status: Payment Pending
    Client->>Web: Pays Milestone Fee via Gateway
    API-->>Client: Status: In Progress
    
    Note over Consultant,SLA: Stage 8: Preparation & Official Submission
    Consultant->>Consultant: Prepares Form 24D dossier & SOP gap plan
    Consultant->>SLA: Submits Application through Official Statutory Channel
    Consultant->>API: Records Government Ack No & Filing Date
    API-->>Client: Status: Submitted
    
    Note over SLA,Client: Stage 9: Query Requisition & Resolution
    SLA-->>Consultant: Issues Official Query (e.g. "Reword label claim on front panel")
    Consultant->>API: Flags Label Artwork v3 -> Status: Query Received
    API-->>Client: Alert: "Authority asked for revised label artwork by 21 Oct"
    Client->>Web: Uploads Label v4 with amended text
    Consultant->>SLA: Lodges Query Response Dossier
    
    Note over SLA,Client: Stage 10: Grant & Completion
    SLA-->>Consultant: Issues Form 25D Manufacturing Licence
    Consultant->>API: Uploads Granted Licence to Client Vault -> Status: Completed
    API-->>Client: Case Completed! "Your facility is licensed"
```

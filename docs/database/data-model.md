# AyurSetu Database Architecture

## Foundational Entities (Phase 1)

- **User**: Unified identity across consumer, consultant, manufacturer, and administrator roles.
- **Organization**: Represents licensed manufacturing units, brand enterprises, distributors, and testing labs.
- **AuditLog**: Tamper-proof recording of administrative actions, status updates, and compliance verifications.
- **SystemHealth**: High-level heartbeat and monitoring register.

## Planned Domain Entities (Phase 2)

- **RegulatoryService & RegulatoryCase**: Track statutory applications, state licensing authority submissions, and assigned consultant interactions.
- **CaseDocument**: Encrypted and verified document storage with versioning (e.g. Schedule T blueprints, stability reports).
- **Product & ProductBatch**: Formulations, ingredients, AYUSH license mappings, COA (Certificate of Analysis) attachments.
- **Order, OrderItem, Quotation, RFQ**: B2B bulk ordering with MOQ tiers and B2C retail checkout.
- **EscrowPayment**: Milestone payments held in escrow until goods or regulatory deliverables pass verification.

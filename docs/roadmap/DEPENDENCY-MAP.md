# AyurSetu Architecture & Phase Dependency Map

This document details the cross-phase and cross-task dependency relationships across the platform.

---

## 1. Phase-Level Dependency Graph

```mermaid
graph TD
    P1[Phase 01: Requirements] --> P2[Phase 02: Roles & Journeys]
    P1 --> P3[Phase 03: System Architecture]
    P2 --> P3
    P3 --> P4[Phase 04: Database Design]
    P3 --> P5[Phase 05: Backend & API Architecture]
    P3 --> P6[Phase 06: Frontend Architecture]
    P4 --> P7[Phase 07: Auth & Organizations]
    P5 --> P7
    P6 --> P7
    P7 --> P8[Phase 08: RBAC & Verification]
    P7 --> P10[Phase 10: Document Management]
    P8 --> P9[Phase 09: Regulatory Consultancy]
    P10 --> P9
    P8 --> P11[Phase 11: Product Catalogue]
    P10 --> P11
    P11 --> P12[Phase 12: Public Marketplace]
    P11 --> P13[Phase 13: B2B Wholesale & RFQ]
    P12 --> P14[Phase 14: Orders & Payments]
    P13 --> P14
    P7 --> P15[Phase 15: Admin Operations]
    P9 --> P15
    P11 --> P15
    P14 --> P15
    P14 --> P16[Phase 16: Testing & Hardening]
    P15 --> P16
    P16 --> P17[Phase 17: Deployment Preparation]

    classDef spec fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef foundation fill:#ede7f6,stroke:#512da8,stroke-width:2px;
    classDef domain fill:#e8f5e9,stroke:#388e3c,stroke-width:2px;
    classDef release fill:#fff3e0,stroke:#f57c00,stroke-width:2px;

    class P1,P2,P3 spec;
    class P4,P5,P6,P7,P8,P10 foundation;
    class P9,P11,P12,P13,P14,P15 domain;
    class P16,P17 release;
```

---

## 2. Parallel Workstream Tracks

AyurSetu utilizes 4 parallel engineering tracks once Milestone 1 (Foundation) is complete:

1. **Track A (Regulatory & Advisory):**
   * Focuses on Phase 09 (Regulatory Consultancy Platform).
   * Dependent on Phase 08 (Verification) and Phase 10 (Document Management).
   * Runs in parallel with Track B.

2. **Track B (Marketplace & Commerce):**
   * Focuses on Phase 11 (Catalogue), Phase 12 (Marketplace), Phase 13 (B2B RFQ), and Phase 14 (Orders).
   * Dependent on Phase 08 (Verification) and Phase 10 (Documents for COA/Licenses).
   * Runs in parallel with Track A.

3. **Track C (Admin Desks & Governance):**
   * Focuses on Phase 15 (Admin Operations & Desks).
   * Built incrementally as Track A and Track B endpoints are deployed.

4. **Track D (Quality & DevOps Hardening):**
   * Focuses on Phase 16 (Continuous Testing) and Phase 17 (Deployment Preparation).
   * Verifies regressions, security, performance, and build pipelines.

---

## 3. Critical Path Analysis

The critical path for initial commercial functionality is:
```
Phase 01 -> Phase 03 -> Phase 04 -> Phase 05/06 -> Phase 07 -> Phase 08 -> Phase 11 -> Phase 12 -> Phase 14
```
Any slippage along this chain impacts the public marketplace timeline.
Phase 09 (Regulatory) branches off after Phase 08 and can proceed independently.

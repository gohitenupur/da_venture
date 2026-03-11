# DA Ventures Technical Documentation

## Overview
This document serves as the absolute technical source of truth for the DA Ventures MERN Stack Website. All architectural shifts, data schemas, and backend workflows must be documented here.

## 1. Single Source of Truth (SSOT) & Policy Sync
- **Code Alignment**: Any code change driven by a policy shift must trigger an update to `POLICY.md` in the same generation step (Atomic Sync).
- **RCA & Debugging**: All bugs require a Root Cause Analysis (RCA) checking both documentation and policy before applying "band-aid" fixes. A bug fix must include a unit test and updated Mock Data.

## 2. Engineering Architecture and Excellence
- **Separation of Concerns**: 
  - **Frontend**: Business logic resides ONLY in dedicated custom hooks or utility helpers. UI components are strictly presentational ("lean"). 
  - **Backend**: Logic is separated into views (controllers/routers) and endpoints.
- **Error Handling**: Robust `try-catch` blocks must encapsulate all asynchronous operations. Never leave `TODO` notes for error states. Immediate user-facing feedback (toasts/modals) is mandatory.
- **Mock Data**: The system maintains a comprehensive set of mock data mirroring `POLICY.md`, used to safely test UI without impacting production schemas.

## 3. Data Flow & Security
- **RLS-First Mentality**: Database constraints and routes mimic Row Level Security (RLS). Access to sensitive data must be strictly restricted based on roles.
- **Audit Trails**: Changes to sensitive records require logging or inclusion in an audit trail.

## 4. Policy References
For HR, Maintenance matching, user permission models, and detailed business rules, always consult [POLICY.md](./POLICY.md).

---

## Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0.0 | 2026-03-05 | Antigravity AI | Initial creation of DA Ventures Technical Documentation. |

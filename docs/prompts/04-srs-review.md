# Prompt 04 — SRS Review (A3)

Act as a skeptical senior QA analyst. Review `docs/01-srs.md` against `docs/evidence/feature-inventory.md`, screenshots, and `docs/evidence/openapi.json`.
Find at least 10 concrete issues. For each provide: finding ID, exact SRS ID/section, evidence, severity, recommended correction, and whether it is a defect, ambiguity, unsupported assumption, or missing requirement.
Never invent API paths, status codes, UI messages, or behaviour. Mark uncertainty [VERIFY].
Do not edit the SRS. Return a review table for human decisions. The human must choose Accepted/Changed/Rejected and give a reason in `docs/00-ai-review-log.md`.

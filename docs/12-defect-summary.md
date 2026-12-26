# B9 — Defect Summary

Status: Draft. Manual observations below are candidates; create GitHub Issues and attach evidence before calling them confirmed defects.

| Defect ID / Issue | SRS ID | Title | Severity | Reproduction | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|---|---|---|
| Candidate-01 | FR-AUTH-* | Login returned invalid credentials on initial attempts, later succeeded | Major - provisional | Sign out; sign in with same test account; repeat under stable network | Valid credentials authenticate consistently | Initially rejected; later accepted | Capture network/trace; existing screenshots if any | Needs reproduction |
| Candidate-02 | FR-ACC-* | Profile update returned Unauthorized | Major - provisional | Sign in; open profile; submit profile update | Authenticated update follows documented contract | Unauthorized response | Capture sanitized response/trace | Needs API verification |
| Candidate-03 | FR-ACC-* | Password change returned Unauthorized | Major - provisional | Sign in; open password change; submit | Authenticated password update follows documented contract | Unauthorized response | Capture sanitized response/trace | Needs API verification |
| Candidate-04 | FR-AUTH-* | Duplicate registration appeared accepted | Major - provisional | Register same email repeatedly | Behaviour matches documented duplicate-email contract | UI accepted repeated registration attempts | Capture response and OpenAPI contract | Needs verification |
| Candidate-05 | FR-AUTH-* | Bangladesh postal-code lookup populated mismatched address data | Major - provisional | Country Bangladesh; postal code 1216 or 1205; house no. 31/1 | Address corresponds to entered country/postal code | US-like street/city/state values appeared | `registration-address-bd-1216.png`, `registration-address-bd-1205.png` | Observed; verify repeatability |

Do not claim 5 confirmed defects until each is reproducible and has a GitHub Issue, exact steps, SRS mapping and evidence.

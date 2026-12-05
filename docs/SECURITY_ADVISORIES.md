# Security advisories · PRAXIS A4

Invitation-only workspace; **hosted AI generation paused** for portfolio/audit passes.

Open Dependabot alerts at triage time: **75** across **19** packages.

## Triage policy

| Class | Meaning |
| --- | --- |
| **must-fix** | Safe/semver bumps on web runtime surfaces when tests/typecheck still pass |
| **accept** | Heavy ML / optional offline stacks (litellm, docling, torch, transformers, cognee) — accepted risk while AI is paused; no blanket major upgrades in this pass |
| **won’t-fix** | Reserved for alerts that do not apply to this deployment posture |

Do not treat Dependabot green as “product ready.” Prefer targeted bumps over major upgrades that break typecheck.

## By package

### `litellm` (pip) — **accept** · 24 alert(s)

- `high` GHSA-g5ff-637f-6q2m: LiteLLM: internal_user_viewer arbitrary local file read via `vertex_ai_credentials` → patched in `1.95.0`
- `medium` GHSA-hhww-mrg2-969h: LiteLLM vulnerable to reflected XSS in /sso/debug/callback → patched in `1.85.0`
- `medium` GHSA-3cv6-jpf6-8222: LiteLLM: Authenticated SSRF and provider-credential exfiltration via unvalidated request-body routing parameters → patched in `1.88.6`
- `medium` GHSA-hx8v-g79f-8w5f: LiteLLM Proxy has server-side request forgery via the `user_config` request parameter → patched in `1.83.9`
- `low` GHSA-m2v5-74w2-qhcj: BerriAI litellm: UI User Enumeration leads to System-Wide Information Disclosure → no patched version listed
- `low` GHSA-c693-x898-5g4h: BerriAI litellm has SSRF via Unvalidated spec_path URL in MCP OpenAPI Spec Loader → no patched version listed
- `low` GHSA-p897-vf7j-f5h8: BerriAI litellm has Security Feature Bypass in BannedKeywords and AzureContentSafety Guardrails via call_type Mismatch on Async Endpoints → no patched version listed
- `low` GHSA-w2mh-qq9q-453x: BerriAI litellm: SSO Login Does Not Invalidate Previous UI Session Tokens → no patched version listed
- `medium` GHSA-j37q-q7p9-vpwm: LiteLLM: SSO Debug Flow Has Improper Authentication → no patched version listed
- `medium` GHSA-4jcj-7x88-m979: LiteLLM: MCP Proxy Has Improper Authentication → patched in `1.84.0`
- `low` GHSA-qmf3-4767-5fg3: LiteLLM: M2M JWT Handler Has Improper Authorization → no patched version listed
- `low` GHSA-mf52-j94g-746m: LiteLLM: PROXY_ADMIN database API Key Generator Has Insufficient Session Expiration → no patched version listed
- `critical` GHSA-6wvf-77m9-58rm: LiteLLM vulnerable to server-side template injection in the /prompts/test endpoint → patched in `1.83.7`
- `low` GHSA-72m8-9m7m-h278: LiteLLM: Custom Code Guardrails production endpoints bypass code safety checks → patched in `1.82.0`
- `high` GHSA-7488-6r32-c95q: LiteLLM: MCP Authentication Bypass via OAuth2 Passthrough Fallback → patched in `1.84.0`
- `low` GHSA-4g5m-c9r5-49xf: LiteLLM: Local file read via request-supplied OIDC file references → patched in `1.83.10`
- `medium` GHSA-5jmr-gcrj-2c9q: LiteLLM: Arbitrary file write via path traversal in Skills archive extraction → patched in `1.83.7`
- `high` GHSA-wpfp-gwwc-vwq6: LiteLLM allows a user to modify their own user_role via the /user/update endpoint → patched in `1.83.10`
- `high` GHSA-qrc4-49gv-mv9m: LiteLLM allows an authenticated internal_user to create API keys with access to routes that their role does not permit → patched in `1.83.14`
- `critical` GHSA-4xpc-pv4p-pm3w: LiteLLM: Authentication Bypass via Host Header Injection → patched in `1.84.0`
- `high` GHSA-v4p8-mg3p-g94g: LiteLLM: Authenticated command execution via MCP stdio test endpoints → patched in `1.83.7`
- `high` GHSA-69x8-hrgq-fjj8: LiteLLM: Password hash exposure and pass-the-hash authentication bypass → patched in `1.83.0`
- `critical` GHSA-jjhc-v7c2-5hh6: LiteLLM: Authentication bypass via OIDC userinfo cache key collision → patched in `1.83.0`
- `high` GHSA-53mr-6c8q-9789: LiteLLM: Privilege escalation via unrestricted proxy configuration endpoint → patched in `1.83.0`

### `docling` (pip) — **accept** · 10 alert(s)

- `medium` GHSA-p944-4xh2-x776: Docling: Crafted DoclingDocument JSON embeds local image files into converted output → patched in `2.131.0`
- `medium` GHSA-cgc7-9qp3-86m3: Docling: Unbounded table rowspan/colspan in HTML, JATS, ODS and BoxNote backends causes CPU/memory exhaustion → patched in `2.131.0`
- `medium` GHSA-9jxx-vjrv-h2rq: Docling imports plugin entry points before the allow_external_plugins check → patched in `2.131.0`
- `medium` GHSA-3cr3-8m4c-fpxw: Docling: METS-GBS archive member limit enforced after full member enumeration (memory exhaustion during format detection) → patched in `2.131.0`
- `high` GHSA-q29v-xc37-wh5m: Docling: Unsafe URI and Path Handling in HTML Backend → patched in `2.94.0`
- `high` GHSA-m88r-rg27-5xfg: Docling: Unsafe XML Entity Expansion in USPTO Patent Backend → patched in `2.74.0`
- `medium` GHSA-r3xg-rg9j-67fv: Docling: Unsafe Archive Extraction and XML Parsing in METS-GBS Backend → patched in `2.91.0`
- `high` GHSA-cjqg-rq2h-2fvj: Docling: Unsafe Zip Extraction in EasyOCR Model Download → patched in `2.91.0`
- `high` GHSA-9f4q-q82q-4359: Docling's METS GBS backend is vulnerable to XML Entity Expansion (XXE) attacks → no patched version listed
- `high` GHSA-cr42-rg2m-mq4q: Docling's JATS XML backend is vulnerable to XML Entity Expansion (XXE) attacks → no patched version listed

### `websocket-driver` (npm) — **must-fix** · 8 alert(s)

- `high` GHSA-mxfr-rg9v-vp3c: websocket-driver: Server crash triggered by client sending message data in the same TCP chunk as request headers → patched in `0.8.3`
- `high` GHSA-pgmr-8h6h-x8vv: websocket-driver: Memory exhaustion triggered by client continuing to send message data after the server sent a Close frame → patched in `0.8.3`
- `high` GHSA-j7r2-xppq-m353: websocket-driver: Memory exhaustion triggered by small fragment frames holding long-lived references to TCP reads → patched in `0.8.2`
- `high` GHSA-7487-9gcw-9w8w: websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames → patched in `0.8.1`
- `high` GHSA-v674-7268-hvqh: websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed → patched in `0.8.1`
- `high` GHSA-c4gv-fww2-jp3r: websocket-driver: Denial of service triggered by malformed Sec-WebSocket-Key1 header → patched in `0.8.0`
- `critical` GHSA-v36f-rjg3-3v46: websocket-driver: Message corruption and denial of service triggered by crafted client message → patched in `0.8.0`
- `high` GHSA-9g4r-f5gq-qjrr: websocket-driver: Denial of service triggered by client sending a single pong frame → patched in `0.8.0`

### `hono` (npm) — **must-fix** · 5 alert(s)

- `medium` GHSA-46wx-v44x-9hh2: Hono: `csrf()` does not check requests sent by hyperlink auditing (`text/ping`) → patched in `4.13.16`
- `medium` GHSA-4h7h-rv7c-7m2v: Hono: `validator('form')` skips validation for `multipart/form-data` requests with extra parameters → patched in `4.13.16`
- `medium` GHSA-4m76-xfj5-7975: Hono: `mount()` and `app.mount()` can forward a path that bypasses middleware scoped inside the mount prefix → patched in `4.13.16`
- `medium` GHSA-h7mg-cq63-vhpq: Hono: RegExpRouter skips wildcard middleware for some route sets and for paths with an encoded line terminator → patched in `4.13.16`
- `low` GHSA-3gg2-335m-rxc6: Hono: `css` helper does not escape a closing tag split between the template and an interpolated value, allowing HTML injection → patched in `4.13.16`

### `transformers` (pip) — **accept** · 5 alert(s)

- `high` GHSA-x9r9-c232-4q39: Hugging Face Transformers downloads custom generation code before trust consent → no patched version listed
- `high` GHSA-xrqw-3rrv-vx5w: Transformers save_pretrained path traversal allows arbitrary file writes through chat template names → patched in `5.10.0`
- `high` GHSA-fgcw-684q-jj6r: huggingface/transformers: Arbitrary Code Execution During Model Initialization in the LightGlue Model Loading Path → patched in `5.5.0`
- `high` GHSA-29pf-2h5f-8g72: HuggingFace transformers vulnerable to remote code execution → patched in `5.3.0`
- `medium` GHSA-69w3-r845-3855: HuggingFace Transformers allows for arbitrary code execution in the `Trainer` class → patched in `5.0.0rc3`

### `cross-spawn` (npm) — **must-fix** · 3 alert(s)

- `high` GHSA-w3gc-668g-rf8f: cross-spawn: Command injection on Windows when the command is not a plain program name or path → patched in `7.1.1`
- `high` GHSA-m6qr-m48x-3xhh: cross-spawn: Argument injection on Windows via backslashes before a double quote → patched in `7.1.0`
- `critical` GHSA-ghv9-86vm-4v8m: cross-spawn: Command injection on Windows when spawning batch files → patched in `7.1.0`

### `glob` (npm) — **must-fix** · 3 alert(s)

- `medium` GHSA-c6wh-w8c3-cv3g: Glob: Absolute `ignore` pattern silently bypassed when `root`/`cwd` path contains braces → patched in `14.0.6`
- `medium` GHSA-qxr8-q827-836c: Glob : `ignore` patterns lack the braceExpandMax limit applied to `pattern` → patched in `14.0.6`
- `medium` GHSA-3g3m-2fjr-6pw4: Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal → patched in `13.0.7`

### `torch` (pip) — **accept** · 3 alert(s)

- `high` GHSA-63cw-57p8-fm3p: PyTorch Vulnerable to Remote Code Execution via Untrusted Checkpoint Files → patched in `2.10.0`
- `low` GHSA-rrmf-rvhw-rf47: PyTorch is vulnerable to memory corruption through its torch.jit.script function → patched in `2.13.0`
- `low` GHSA-qfhq-4f3w-5fph: PyTorch is vulnerable to memory corruption through its torch.lstm_cell function → patched in `2.10.0`

### `dompurify` (npm) — **must-fix** · 2 alert(s)

- `high` GHSA-hrxw-jjj6-2g2j: DOMPurify SAFE_FOR_TEMPLATES bypass: nested <form> makes a template expression reassemble when sanitized output is reparsed → patched in `3.5.0`
- `medium` GHSA-qm7q-q8h9-jg8q: DOMPurify: SAFE_FOR_TEMPLATES bypass: template expressions reassemble when sanitized output is reparsed (nested <form> and orphaned end tags) → patched in `3.4.18`

### `fast-xml-parser` (npm) — **must-fix** · 2 alert(s)

- `medium` GHSA-7cfw-w2rf-f3jc: fast-xml-parser: Quadratic-time (ReDoS-class) denial of service in XMLValidator attribute scanner, default options → patched in `5.12.1`
- `low` GHSA-474x-hrwr-fgx4: fast-xml-parser: Quadratic CPU consumption scanning unterminated stop-node tags → patched in `5.12.0`

### `minimatch` (npm) — **must-fix** · 2 alert(s)

- `medium` GHSA-c859-jr93-m5j4: minimatch: minimatch.escape() output matches more or less than the literal input → patched in `11.0.8`
- `medium` GHSA-g3hv-75wg-m249: minimatch has potential denial of service via globparts amplification → patched in `11.0.1`

### `@ai-sdk/provider-utils` (npm) — **must-fix** · 1 alert(s)

- `low` GHSA-866g-f22w-33x8: @ai-sdk/provider-utils has an Uncontrolled Resource Consumption issue → patched in `3.0.28`

### `@hono/node-server` (npm) — **must-fix** · 1 alert(s)

- `medium` GHSA-jpvv-r467-5p4w: @hono/node-server: Backslash in the request path is parsed as a path separator, bypassing path-based access control at a reverse proxy → patched in `2.1.6`

### `@opentelemetry/core` (npm) — **must-fix** · 1 alert(s)

- `medium` GHSA-8988-4f7v-96qf: OpenTelemetry Core: Unbounded memory allocation in W3C Baggage propagation → patched in `2.8.0`

### `cognee` (pip) — **accept** · 1 alert(s)

- `critical` GHSA-49f7-whx5-4256: Cognee allows non-superusers to overwrite global LLM configuration → patched in `1.5.0`

### `postcss-selector-parser` (npm) — **must-fix** · 1 alert(s)

- `medium` GHSA-rj75-hqrm-r3gf: PostCSS: Quadratic complexity in flat selector parsing allows CPU exhaustion → patched in `6.1.5`

### `qs` (npm) — **must-fix** · 1 alert(s)

- `medium` GHSA-6pq8-jhm2-2vcw: qs : qs.stringify with arrayFormat 'comma' throws an uncaught TypeError on array elements carrying a non-callable own toString (DoS) → patched in `6.16.1`

### `ws` (npm) — **must-fix** · 1 alert(s)

- `high` GHSA-37g9-w4hg-h9qr: ws: Memory exhaustion DoS via unbounded automatic pong responses → patched in `8.23.0`

### `zod` (npm) — **must-fix** · 1 alert(s)

- `high` GHSA-mrhx-c7xc-m3w5: Zod can exhaust memory while validating oversized constrained collections → patched in `4.6.6`


# AI verification scope

The public application is an academic interface prototype, not a validated diagnostic system.

- The four screening page components currently call `fetch('')`; no trained model weights, runnable inference API, datasets or evaluation artifacts for the four diseases are present in the repository. Consequently accuracy, sensitivity, specificity and clinical suitability cannot be verified.
- The chatbot routes prompts using `clinicalTriage.js` keyword rules, not a trained classifier. Existing rules are unchanged.
- `services/localAiInference.js` is a separate gateway client with OpenAI-compatible and Ollama response formats. Tests exercise success, failover and deterministic fallback using mocked responses. They do not call an actual model, test medical correctness, or establish clinical safety.
- A hardcoded browser-side authorization value was removed. If a local provider needs credentials, configure a trusted server-side proxy to inject them; never expose provider keys in JavaScript, Vite build variables or Git. Rotate/revoke any previously exposed real credential. Older Git commits are intentionally retained.
- Only use synthetic data. Do not upload identifiable medical data or rely on this app for medical decisions. The fixed illustrative values in the monitoring harness are not model accuracy estimates.

Run `npm ci` then `npm test`. The CI workflow also performs linting, builds and Python monitoring tests. To validate actual models, supply model artifacts, inference contracts, a representative authorized/de-identified validation set and evaluation metrics; that is outside the current repository.

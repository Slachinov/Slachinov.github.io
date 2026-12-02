
import providers from "/Gemini/providers.js";

// Send query to registered LLM provider
async function askLLM(providerName, { model, key, messages }) {
const p = providers.get(providerName);

if (!p) {
throw new Error(
`Provider "${providerName}" is not registered. Available: ${Array.from(providers.keys()).join(", ")}`
);
}

const args = { model, key, messages };

const res = await fetch(p.url(args), {
method: "POST",
headers: p.headers(args),
body: JSON.stringify(p.body(args))
});

if (!res.ok) {
const errorText = await res.text();
throw new Error(`[${providerName}] Error ${res.status}: ${errorText}`);
}

const data = await res.json();
return p.parse(data);
}

export default askLLM;

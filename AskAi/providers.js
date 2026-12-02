
const providers = new Map();

function registerProvider(name, config) {
if (!config.url || !config.headers || !config.body || !config.parse) {
throw new Error(`Invalid provider: ${name}`);
}

providers.set(name, config);
}

function getProviders() {
return [...providers.keys()];
}

// OpenRouter
registerProvider("openrouter", {
url: ({ model }) => "https://openrouter.ai/api/v1/chat/completions",
headers: ({ key }) => ({
"Content-Type": "application/json",
"Authorization": `Bearer ${key}`
}),
body: ({ model, messages }) => ({ model, messages }),
parse: data => data.choices?.[0]?.message?.content
});

// Gemini
registerProvider("gemini", {
url: ({ model }) => `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
headers: ({ key }) => ({
"Content-Type": "application/json",
"x-goog-api-key": key
}),
body: ({ messages }) => ({
contents: messages.map(m => ({
role: m.role === "assistant" ? "model" : "user",
parts: [{ text: m.content }]
}))
}),
parse: data => data.candidates?.[0]?.content?.parts?.[0]?.text
});

export { registerProvider, getProviders };
export default providers;

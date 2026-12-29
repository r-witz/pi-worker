import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const rules = readFileSync(new URL("../rules.md", import.meta.url), "utf8").trim();

export default function (pi: ExtensionAPI) {
	pi.on("before_agent_start", (event) => {
		const options = event.systemPromptOptions;
		if (!options.appendSystemPrompt?.includes(rules)) options.appendSystemPrompt = [options.appendSystemPrompt, rules].filter(Boolean).join("\n\n");
	});
}

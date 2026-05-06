import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

const REMINDER = "You must think in English. Use English for reasoning.";

export default function (pi: ExtensionAPI) {
	pi.on("before_agent_start", async () => {
		return {
			message: {
				customType: "must-think-in-english",
				content: REMINDER,
				display: false,
			},
		};
	});
}

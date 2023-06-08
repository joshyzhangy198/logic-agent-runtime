import { describe, expect, it } from "vitest";
import { type AgentIdentity, resolveAgentIdentity } from "../../shared/agentIdentity.js";
import type { SerializedCompanionMessage } from "../types.js";
import { resolveNarrationSourceIdentity } from "./CompanionTranscript.js";

describe("resolveNarrationSourceIdentity", () => {
	it("uses sourceSessionId metadata when the current identity map contains it", () => {
		const identity: AgentIdentity = { name: "Nora", characterId: "ninja-frog", paletteId: "sage" };
		const message = makeNarration({
			metadata: { sourceSessionId: "session-nora" },
		});

		expect(resolveNarrationSourceIdentity(message, new Map([["session-nora", identity]]))).toEqual(
			identity,
		);
	});

	it("falls back to deterministic identity from sourceSessionId when the map misses", () => {
		const message = makeNarration({
			metadata: { sourceSessionId: "archived-session" },
		});

		expect(resolveNarrationSourceIdentity(message, new Map())).toEqual(
			resolveAgentIdentity("archived-session"),
		);
	});

	it("backfills older source labels from known identities when metadata is absent", () => {
		const identity: AgentIdentity = { name: "Kai", characterId: "pink-man", paletteId: "moonbeam" };

		expect(
			resolveNarrationSourceIdentity(
				makeNarration({ text: "From Kai: tests passed." }),
				new Map([["session-kai", identity]]),
			),
		).toEqual(identity);
		expect(
			resolveNarrationSourceIdentity(
				makeNarration({ text: "Kai · ui-revamp: tests passed." }),
				new Map([["session-kai", identity]]),
			),
		).toEqual(identity);
	});

	it("returns undefined for unrelated narration and non-narration messages", () => {
		expect(
			resolveNarrationSourceIdentity(makeNarration({ text: "Global Mix update" }), new Map()),
		).toBeUndefined();
		expect(
			resolveNarrationSourceIdentity({ ...makeNarration(), kind: "answer" }, new Map()),
		).toBeUndefined();
	});
});

function makeNarration(
	overrides: Partial<SerializedCompanionMessage> = {},
): SerializedCompanionMessage {
	return {
		id: "message-1",
		sessionId: "__agentfm_global_mix__",
		role: "assistant",
		kind: "narration",
		text: "From Nora: tests passed.",
		createdAt: "2026-04-01T12:00:00.000Z",
		spoken: true,
		...overrides,
	};
}

# pi-must-think-in-english

A tiny [pi](https://github.com/badlogic/pi-mono) extension that nudges the model to reason in English.

System-prompt instructions about reasoning language tend to get forgotten over long sessions. This extension instead injects a fresh reminder message before every agent turn, so the instruction is always near the end of the context window where the model is most likely to follow it.

## Install

Drop the folder into one of pi's auto-discovered extension locations:

```
~/.pi/agent/extensions/pi-must-think-in-english/
.pi/extensions/pi-must-think-in-english/
```

Or reference it from `settings.json`:

```json
{
  "extensions": ["/path/to/pi-must-think-in-english"]
}
```

## How it works

Subscribes to `before_agent_start` and returns an injected `message` with the instruction. The message is persisted to the session and sent to the LLM but hidden from the TUI (`display: false`).

## Customize

Edit the `REMINDER` constant in `index.ts` to use a different language or phrasing.

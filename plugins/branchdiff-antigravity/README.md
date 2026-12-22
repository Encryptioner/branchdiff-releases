# branchdiff for Antigravity

Adds [branchdiff](https://encryptioner.github.io/branchdiff-releases/) to your AI tool as a connector. Ask "What needs me on branchdiff?" and get the answer from your code reviews, test rounds, ticket boards and AI teams on this computer. It also works in an app without a terminal.

It needs branchdiff on your computer:

```bash
npm install -g @encryptioner/branchdiff
```

Then add the plugin:

```text
git clone --depth 1 https://github.com/Encryptioner/branchdiff-releases
agy plugin install ./branchdiff-releases/plugins/branchdiff-antigravity
```

## Three things to ask

- "What needs me on branchdiff?" shows every board and team, what waits for you, and the page to open.
- "What is open in my review of the shop?" reads the comments of the comparison you have open.
- "Add a ticket to the shop board: fix the footer" adds it, after asking you first.

Looking, changing and removing are separate tools, so your AI tool can look freely and ask before the rest. What only you may decide, like approving a plan or sending code, is refused here and stays on the page.

## Without this plugin

`branchdiff connector add` adds the same to Claude Code, the Claude desktop app, Codex, Antigravity, opencode and Gemini CLI. Use one of the two, not both.

## Privacy

The connector runs only on your computer. It makes no network call for looking at boards and teams, opens nothing, and sends nothing to branchdiff's author. Your AI tool sees what you ask it to look at, and its own terms apply to that. Writing review comments checks your branchdiff plan, as the command does. More: [privacy policy](https://github.com/Encryptioner/branchdiff-releases/blob/master/PRIVACY.md).

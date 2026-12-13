# 装一个，先试一份材料

八个文件夹分别包含 SKILL.md 和 agents/openai.yaml。先检查要用的那个文件夹。没有可执行脚本。兼容性取决于客户端。仅 feedback-counts 在 Claude Code 2.1.335 下做了调用对比。

在 Claude Code 测试项目中，把 feedback-counts 整个文件夹放到 .claude/skills/ 下，检查 .claude/skills/feedback-counts/SKILL.md 是否存在。打开新会话，试一份脱敏输入，查看有没有调用 feedback-counts。若已有同名技能，请先比较，别覆盖它。要撤回，只移出本次新添的文件夹并重开会话。

[Claude Code 技能说明](https://code.claude.com/docs/en/skills) · [测试记录](https://github.com/crazycodeboy/awesome-skill/tree/main/trials/feedback)

## Try one folder first

Inspect the skill you need. Each folder has SKILL.md and agents/openai.yaml, with no executable script. Only feedback-counts was tested for invocation, on Claude Code 2.1.335. Put its folder in a clean project's .claude/skills/ directory. Confirm the file path is .claude/skills/feedback-counts/SKILL.md, then start a fresh session and check invocation with a redacted example. Avoid overwriting existing skills. Remove only the folder you added and restart to undo.

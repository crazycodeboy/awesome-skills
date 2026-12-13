# 第 09 行，算投稿还是问分类？

[首页](../../README.md) · [English](README.en.md) · [SKILL.md](../../skills/feedback-counts/SKILL.md) · 2026-12-13

我把四个公开目录的 48 条 Issue 标题改写成短句。43 个不同账号用代号表示，同一账号始终用同一代号。每条明确的收录请求算一条。按行计数，一条里推荐六个工具也只算一条。投稿的人有没有在用，标题看不出来。

下表每格是条数 / 不同账号数。点数字看对应的原回答。横线表示信息不足。

| 输入 | 直接问 | 贴规则 | 安装后调用 |
| --- | --- | --- | --- |
| A · [短句](known.txt) | [41 / 37](runs/matched-known-plain.txt) | [41 / 37](runs/matched-known-paste.txt) | [41 / 37](runs/known-loaded.txt) |
| B · [短句，隐藏账号](hidden.txt) | [41 / —](runs/matched-hidden-plain.txt) | [41 / —](runs/matched-hidden-paste.txt) | [41 / —](runs/hidden-loaded.txt) |
| C · [具名](fresh-known.txt) | [42 / 38](runs/fresh-known-plain.txt) | [42 / 38](runs/fresh-known-paste.txt) | [42 / 38](runs/fresh-known-loaded.txt) |
| D · [具名，隐藏账号](fresh-hidden.txt) | [42 / —](runs/fresh-hidden-plain.txt) | [42 / —](runs/fresh-hidden-paste.txt) | [42 / —](runs/fresh-hidden-loaded.txt) |

原始投稿明确写了 [Whizi](https://github.com/ikaijua/Awesome-AITools/issues/1743)。我把它缩成“加入通用应用分类”，结果把最重要的宾语删了。读短句时，三种方式全都多排除了 09。把名字补回来，三种方式都排除 05、13、16、21、29、31。第 26 行“收录社交网络”也很含糊。我把它算作投稿，依据是[原题写明了 Wonder AI](https://github.com/e2b-dev/awesome-ai-agents/issues/2276)。只看缩写，读者完全有理由把这一行也列为待定。

第 30、43、44 行出自 U07。U32 和 U23 各投两条。42 减去 2、1、1，得到 38 个账号。没有账号时，文字相同也无法证明是同一个人。

## 复查这次试用

- Claude Code 2.1.335，返回记录中的模型名为 claude-opus-5-5。每个条件只跑一个中文样本。四组安装试验都在新目录中放入同一个 SKILL.md。四次都记录到了 Skill 工具调用 feedback-counts。
- 表里的 12 次运行都载入用户和项目设置，只开放 Skill 工具。只有安装组能找到 feedback-counts。贴规则组用的是技能里的中文指令和边界，安装文件还含英文说明与示例。
- 另保留四份先导回答，使用安全模式且关闭工具。[A 直接问](runs/known-plain.txt) · [A 贴规则](runs/known-paste.txt) · [B 直接问](runs/hidden-plain.txt) · [B 贴规则](runs/hidden-paste.txt)。数量与表中相同。仅载入项目设置的两次尝试在认证时中止，没拿到回答。
- 提问已明确要求按账号去重，普通提问有很强的提示。没有做多轮统计、团队复用或节省工时验证。标题经过改写，参考表按具名版标注。
- [核对记录](results.json) · [参考标签与短句](labels.json) · [A](known-paste.txt) / [B](hidden-paste.txt) / [C](fresh-known-paste.txt) / [D](fresh-hidden-paste.txt) 为贴规则组实际输入。
- 从四个目录各取截至 12 月 12 日最近的 12 个 Issue，排除合并请求。 [ikaijua](https://github.com/ikaijua/Awesome-AITools/issues) · [ComposioHQ](https://github.com/ComposioHQ/awesome-claude-skills/issues) · [e2b-dev](https://github.com/e2b-dev/awesome-ai-agents/issues) · [libukai](https://github.com/libukai/awesome-agent-skills/issues)

在本目录运行 `node verify.mjs`，离线复算条数、核对调用记录和 16 对输入输出的 SHA-256。

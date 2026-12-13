# 改进这份手册 · Contributing

先说明你要做的事，再给出一组很小的虚构输入、一条能检查的结果和一个容易踩的坑。更正失效链接只需指出位置和新的官方来源。请披露与推荐项目的关系，勿提交推广或追踪链接。

Start with a job to be done. Supply a small fictional input, a checkable outcome and a plausible mistake. A link fix only needs the old location and an authoritative replacement. Disclose affiliations and omit promotional or tracking links.

## 编辑与检查 · Editing and checks

首页与试验文章手工维护。原始输入、回答和输出样品保持不变。复测另开目录，说明工具、日期、版本、适用范围和失败记录。区分作者编写的参考例与工具真正交回的结果。

- Edit README.md and README.en.md together. Keep original evidence immutable and put new trials in a separate directory.
- Use catalog.json for bilingual exercises, Chinese first. Preserve stable IDs and existing links. Update src/field.html when a test changes.
- Run node src/build.mjs with Node.js 22 or later to rebuild both example guides, task indexes and offline HTML. Test both languages without networking and refresh the two assets/preview screenshots.
- Use official sources and disclose any vendor affiliation. Only submit non-sensitive material you may share. Linked projects keep their own licenses.

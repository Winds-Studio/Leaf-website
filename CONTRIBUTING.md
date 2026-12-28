# Contributing to Leaf Docs

To report a problem, check [existing issues](https://github.com/Winds-Studio/Leaf-website/issues)
first. If you open a new issue, include the page URL and describe what's wrong.

## Writing documentation

Edit the Markdown or MDX files in [`content/docs/<locale>/`](content/docs/). For syntax and
components, see the [Markdown tutorial](https://www.markdowntutorial.com/) and the
[Fumadocs documentation](https://fumadocs.dev/docs).

Use [Diátaxis](https://diataxis.fr/) to decide where a page belongs and what to cover:

- **Tutorials** walk beginners through a hands-on lesson.
- **How-to guides** show readers how to complete a specific task.
- **Reference** pages list facts readers need to look up, such as configuration defaults.
- **Explanation** pages describe how something works and why.

Follow the technical writing conventions of the language you're writing in.

When you edit a page, check that its frontmatter `description` still summarizes the content.
Update it if needed.

### Capitalization

Use sentence case for English page titles and section headings (`##`), e.g. “Updating a Leaf server”.

### Linking to sections

Use [Fumadocs custom IDs](https://fumadocs.dev/docs/headless/mdx/headings#custom-heading-id)
for headings referenced from other pages, e.g. `## Contact [#contact]`.
Keep IDs unchanged when renaming or translating headings.

## Translating documentation

- Before adding a language, make sure you can maintain the translation as the English docs change.
- Use the terminology from the [Minecraft Wiki](https://minecraft.wiki/) in your language.
- External links may point to equivalent resources in your language. They don't have to match
  the English URLs.
- For untranslated configuration pages, link to the English pages instead of copying their contents.

### 中文 Markdown 书写指南

- 排版参照 [《中文文案排版指北》](https://github.com/sparanoid/chinese-copywriting-guidelines/blob/master/README.zh-Hans.md)。使用中文标点，中文与英文、数字或行内代码之间留一个空格。
- 单个配置选项统一称为“配置项”。配置项名称和值用行内代码标记。
- 描述生效条件时，将 `If true` 写作“如果设为 `true`”，将 `If < 0` 写作“如果设为负数”。

## Updating configuration docs

When a configuration option is added or its description changes, update only the languages
you maintain.

For a new Minecraft version, start with the previous version's descriptions. Document new
options and revise existing descriptions only where the implementation has changed.

## Submitting a pull request

Keep each pull request focused on one topic. Before opening one, run:

```sh
bun run format:check
bun run check
```

# Zotero OpenReview Translator

[English](README.md) | [简体中文](README.zh-CN.md)

一个非官方的 [Zotero Web Translator](https://www.zotero.org/support/dev/translators)，用于从 `openreview` 站点读取论文元数据。

Zotero Connector 访问 OpenReview 时，目前通常会使用通用的网页嵌入元数据或 PDF 识别。不同页面和论文状态下，导入结果可能出现文献类型错误，或者缺少期刊、会议、年份和 ISSN 等字段。这个 translator 会优先读取 OpenReview 提供的 BibTeX，再交给 Zotero 自带的 BibTeX importer 处理。随后，它会补充 OpenReview URL 和 PDF 附件。

## 功能

- 识别 `https://openreview.net/forum?id=...` 格式的 OpenReview 论文页面
- 优先使用 OpenReview 自带的 BibTeX，调用 Zotero 官方 BibTeX importer，不自行维护另一套 BibTeX 解析器
- 保留期刊论文、会议论文、作者姓名重音符号、ISSN、DOI 和 BibTeX note
- 页面没有 BibTeX 时，改用 OpenReview 的 `citation_*` 元数据

## 安装

### 手动安装

1. 下载 `OpenReview.js`。
2. 在 Zotero 中打开**设置 → 高级 → 文件和文件夹 → 打开数据目录**。
3. 将 `OpenReview.js` 复制到 Zotero 数据目录下的 `translators` 文件夹。
4. 重启 Zotero。
5. 打开浏览器中的 Zotero Connector 设置。
6. 选择 **Advanced → Reset Translators**。
7. 重新加载 OpenReview forum 页面。

把鼠标停在 Zotero Connector 按钮上，应显示：

```text
Save to Zotero (OpenReview)
```

### 开发环境安装

1. 打开 Zotero。
2. 选择**工具 → 开发者 → Translator Editor**。
3. 将包含 `OpenReview.js` 的目录设为 translator 开发目录。
4. 打开 **OpenReview**，点击 **Save to Zotero**。
5. 在 Zotero Connector 中选择 **Advanced → Reset Translators**。
6. 重新加载 OpenReview forum 页面。

详细说明可参考 Zotero 的 [translator 文档](https://www.zotero.org/support/dev/translators)和 [Translator Editor 文档](https://www.zotero.org/support/dev/translators/scaffold)。


## 工作原理

translator 按以下顺序处理页面：

1. 判断当前页面是否为支持的 OpenReview forum 页面。
2. 读取页面中编码保存的 BibTeX。
3. 将 BibTeX 交给 Zotero 自带的 BibTeX importer。
4. 统一 OpenReview URL，并添加 PDF 附件。
5. 如果页面没有 BibTeX，则根据 OpenReview 的 `citation_*` 元数据创建条目。

translator 只读取当前 OpenReview 页面已经公开给浏览器的数据，不会把 Zotero 文库内容、账号信息或浏览历史发送给第三方服务。


## 排查问题

### Connector 仍显示 `Embedded Metadata`

- 确认 `OpenReview.js` 位于当前 Zotero 数据目录中。
- 重启 Zotero。
- 在 Zotero Connector 中执行 **Advanced → Reset Translators**。
- 等 OpenReview 页面加载完成后再刷新一次。

### Connector 只保存 PDF 或网页

请打开 `forum?id=...` 页面，而不是 `pdf?id=...` 页面，然后重新点击 Connector 按钮。


## 已知限制

- 目前只支持单篇论文的 `openreview.net/forum?id=...` 页面，不支持 venue 列表和搜索结果批量导入。
- 不识别 `openreview.net/pdf?id=...` 直达页面。
- 私有或匿名记录只能保存当前浏览器会话可见的元数据。
- 如果 OpenReview 调整页面结构或 BibTeX 的提供方式，translator 可能需要同步更新。

## 后续计划

- 使用当前正式版 Zotero8 和 Zotero Connector 完成端到端测试
- 准备向官方 [`zotero/translators`](https://github.com/zotero/translators) 仓库提交 translator

## 参与贡献

报告问题时，请提供：

- 完整的 OpenReview forum URL
- Zotero Connector 显示的 translator 名称
- Zotero 实际保存的元数据
- OpenReview BibTeX 中对应的正确元数据
- 保存失败时的 Zotero Connector Debug ID

请勿在 issue 中提交未公开的评审内容、匿名评审阶段隐藏的作者身份、账号凭据或其他非公开信息。

## 声明

这是一个独立的社区项目，与 Zotero 和 OpenReview 没有隶属关系，也未获得两者的官方背书。

## 许可证

本项目采用 [MIT License](LICENSE)。

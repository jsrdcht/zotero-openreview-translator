# Zotero OpenReview 与 CVF Translators

[English](README.md) | [简体中文](README.zh-CN.md)

一组非官方的 [Zotero Web Translators](https://www.zotero.org/support/dev/translators)，用于从 OpenReview 和 Computer Vision Foundation Open Access 站点读取论文元数据。

仓库中包含两个相互独立的 translator：

- `OpenReview.js`：支持 `openreview.net`
- `CVF Open Access.js`：支持 `openaccess.thecvf.com`

## 最新更新：支持 CVF Open Access

自 2026-08-11 起，项目支持 CVF 单篇论文主页和 PDF 直达页。

## 功能

### OpenReview

- 识别 `https://openreview.net/forum?id=...` 论文主页和 `https://openreview.net/pdf?id=...` PDF 直达页
- 优先读取 OpenReview 的 BibTeX，并交给 Zotero 官方 BibTeX importer
- 保留期刊论文、会议论文、作者姓名重音符号、ISSN、DOI 和 BibTeX note
- 页面没有 BibTeX 时，回退到 OpenReview 的 `citation_*` 元数据

### CVF Open Access

- 识别 CVF 单篇论文 HTML 页面和论文 PDF 直达页
- 从页面 `.bibref` 中读取 BibTeX，并导入为会议论文
- 保留完整论文集名称、月份、页码范围及 LaTeX 编码的作者姓名
- 从论文主页补充摘要，并添加官方 PDF 附件
- 页面没有 BibTeX 时，回退到 Highwire `citation_*` 元数据
- 将条目 URL 统一为 HTTPS 论文主页

## 安装

### 手动安装

1. 下载 `OpenReview.js`、`CVF Open Access.js`，或同时下载两者。
2. 在 Zotero 中打开**设置 → 高级 → 文件和文件夹 → 打开数据目录**。
3. 将需要的 `.js` 文件复制到 Zotero 数据目录下的 `translators` 文件夹。
4. 重启 Zotero。
5. 打开浏览器中的 Zotero Connector 设置。
6. 选择 **Advanced → Reset Translators**。
7. 重新加载受支持的论文主页或 PDF 页面。

把鼠标停在 Zotero Connector 按钮上，根据当前站点应显示：

```text
Save to Zotero (OpenReview)
```

或：

```text
Save to Zotero (CVF Open Access)
```

快速检查地址：

- OpenReview 主页：`https://openreview.net/forum?id=P6r9OxZ1vm`
- OpenReview PDF：`https://openreview.net/pdf?id=P6r9OxZ1vm`
- CVF 主页：`https://openaccess.thecvf.com/content/CVPR2026F/html/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.html`
- CVF PDF：`https://openaccess.thecvf.com/content/CVPR2026F/papers/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.pdf`

## 工作原理

两个 translator 都遵循以下主要流程：

1. 判断当前 URL 是否为受支持的论文主页或 PDF 直达页。
2. 如果当前页面是 PDF，则推导并请求对应的元数据主页。
3. 读取站点嵌入的 BibTeX。
4. 将 BibTeX 交给 Zotero 自带的 BibTeX importer。
5. 使用页面元数据补充 BibTeX 中缺失的字段。
6. 规范化条目 URL，并添加官方 PDF 附件。
7. 如果 BibTeX 不可用，则根据页面嵌入元数据创建条目。

translator 只读取对应站点公开的论文元数据。在 PDF 页面运行时，它会在当前浏览器会话中请求匹配的元数据页面；不会把 Zotero 文库内容、账号信息或浏览历史发送给第三方服务。

## 排查问题

### Connector 仍显示 `Embedded Metadata`

- 确认对应的 `.js` 文件位于当前 Zotero 数据目录中。
- 重启 Zotero。
- 在 Zotero Connector 中执行 **Advanced → Reset Translators**。
- 等页面加载完成后，再刷新一次。

### Connector 只保存 PDF 或网页

- 确认 Connector 按钮显示 `OpenReview` 或 `CVF Open Access`，而不是通用 translator。
- 更新文件后重启 Zotero，并重新执行 Reset Translators。
- 如果 OpenReview 要求浏览器验证，请先打开对应的 `forum?id=...` 页面，再回到 PDF 页面重试。

## 已知限制

- 只支持单篇论文主页和论文 PDF，不支持会议索引、搜索结果和批量导入。
- CVF supplemental PDF 会被主动排除，不会作为独立论文导入。

## 后续计划

- 准备向官方 [`zotero/translators`](https://github.com/zotero/translators) 仓库提交 translators

## 参与贡献

报告问题时，请提供：

- 完整的论文主页或 PDF URL
- Zotero Connector 显示的 translator 名称
- Zotero 实际保存的元数据
- 站点 BibTeX 中对应的预期元数据
- 保存失败时的 Zotero Connector Debug ID

请勿在 issue 中提交未公开的评审内容、匿名评审阶段隐藏的作者身份、账号凭据或其他非公开信息。

## 声明

这是一个独立社区项目，与 Zotero、OpenReview、Computer Vision Foundation 及所支持的会议没有隶属关系，也未获得其官方背书。

## 许可证

本项目采用 [MIT License](LICENSE)。

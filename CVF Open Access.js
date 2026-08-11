{
	"translatorID": "de090f66-69fa-49db-820e-49f8aecb4e29",
	"label": "CVF Open Access",
	"creator": "Codex and Chentuo",
	"target": "^https?://openaccess\\.thecvf\\.com/content(?:/|_)[^?#]*/(?:html/[^/?#]+_paper\\.html|papers/[^/?#]+_paper\\.pdf)(?:[?#].*)?$",
	"minVersion": "5.0",
	"maxVersion": "",
	"priority": 100,
	"inRepository": false,
	"translatorType": 4,
	"browserSupport": "gcsibv",
	"lastUpdated": "2026-08-11 11:07:50"
}

/*
	SPDX-License-Identifier: MIT
	Copyright (c) 2026 Chentuo
*/

const bibTeXTranslatorID = '9cb70025-a888-4a29-a210-93ec52da40d4';

function detectWeb(doc, url) {
	if (isPDFURL(url)) return 'conferencePaper';
	if (!isHTMLURL(url) || !hasMetadata(doc)) return false;
	return 'conferencePaper';
}

async function doWeb(doc, url) {
	let htmlURL = getHTMLURL(url);
	if (!htmlURL) return;

	if (isPDFURL(url)) {
		doc = await requestDocument(htmlURL);
		if (!hasMetadata(doc)) {
			throw new Error(`CVF Open Access: metadata unavailable at ${htmlURL}`);
		}
	}

	await scrape(doc, htmlURL);
}

async function scrape(doc, url = doc.location.href) {
	let bibtex = getBibTeX(doc);
	if (bibtex) {
		await importBibTeX(doc, url, bibtex);
	}
	else {
		scrapeMetadata(doc, url);
	}
}

function getBibTeX(doc) {
	let bibtex = text(doc, '.bibref');
	return /^\s*@[a-z]+\s*[({]/i.test(bibtex) ? bibtex : null;
}

function hasMetadata(doc) {
	return !!(getBibTeX(doc) || meta(doc, 'citation_title'));
}

async function importBibTeX(doc, url, bibtex) {
	let translator = Zotero.loadTranslator('import');
	translator.setTranslator(bibTeXTranslatorID);
	translator.setString(bibtex);
	translator.setHandler('itemDone', (_obj, item) => {
		delete item.itemID;
		finishItem(item, doc, url);
	});
	await translator.translate();
}

function scrapeMetadata(doc, url) {
	let item = new Zotero.Item('conferencePaper');
	item.title = meta(doc, 'citation_title');
	item.date = meta(doc, 'citation_publication_date');

	for (let author of metas(doc, 'citation_author')) {
		item.creators.push(ZU.cleanAuthor(author, 'author', author.includes(',')));
	}

	let conference = meta(doc, 'citation_conference_title');
	item.proceedingsTitle = conference;
	item.conferenceName = conference;
	item.pages = getPages(doc);

	finishItem(item, doc, url);
}

function finishItem(item, doc, url) {
	let htmlURL = getHTMLURL(url);
	let conference = meta(doc, 'citation_conference_title');
	let proceedingsTitle = item.publicationTitle
		|| item.proceedingsTitle
		|| conference;

	item.url = htmlURL;
	item.libraryCatalog = 'CVF Open Access';
	if (!item.abstractNote) item.abstractNote = text(doc, '#abstract');
	if (!item.date) item.date = meta(doc, 'citation_publication_date');
	if (!item.publicationTitle && !item.proceedingsTitle) {
		item.proceedingsTitle = conference;
	}
	item.conferenceName = proceedingsTitle;
	if (!item.pages) item.pages = getPages(doc);

	item.attachments.push({
		title: 'Full Text PDF',
		url: getPDFURL(doc, htmlURL),
		mimeType: 'application/pdf',
		proxy: false
	});
	item.complete();
}

function getPages(doc) {
	let firstPage = meta(doc, 'citation_firstpage');
	let lastPage = meta(doc, 'citation_lastpage');
	if (!firstPage) return lastPage || '';
	return lastPage && lastPage != firstPage
		? `${firstPage}-${lastPage}`
		: firstPage;
}

function isHTMLURL(url) {
	return /^https?:\/\/openaccess\.thecvf\.com\/content(?:\/|_)[^?#]*\/html\/[^/?#]+_paper\.html(?:[?#].*)?$/i.test(url);
}

function isPDFURL(url) {
	return /^https?:\/\/openaccess\.thecvf\.com\/content(?:\/|_)[^?#]*\/papers\/[^/?#]+_paper\.pdf(?:[?#].*)?$/i.test(url);
}

function getHTMLURL(url) {
	let cleanURL = normalizeURL(url.replace(/[?#].*$/, ''));
	if (isHTMLURL(cleanURL)) return cleanURL;
	if (!isPDFURL(cleanURL)) return null;
	return cleanURL.replace('/papers/', '/html/').replace(/\.pdf$/i, '.html');
}

function getPDFURL(doc, htmlURL) {
	let pdfURL = normalizeURL(meta(doc, 'citation_pdf_url'));
	if (isPDFURL(pdfURL)) return pdfURL;
	return htmlURL.replace('/html/', '/papers/').replace(/\.html$/i, '.pdf');
}

function normalizeURL(url) {
	return (url || '').replace(/^http:\/\//i, 'https://');
}

function meta(doc, name) {
	return attr(doc, `meta[name="${name}"]`, 'content');
}

function metas(doc, name) {
	return Array.from(doc.querySelectorAll(`meta[name="${name}"]`))
		.map(element => element.getAttribute('content'))
		.filter(Boolean);
}

/** BEGIN TEST CASES **/
var testCases = [
	{
		"type": "web",
		"url": "https://openaccess.thecvf.com/content/CVPR2026F/html/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.html",
		"items": [
			{
				"itemType": "conferencePaper",
				"creators": [
					{
						"firstName": "Nikita",
						"lastName": "Kisel",
						"creatorType": "author"
					},
					{
						"firstName": "Illia",
						"lastName": "Volkov",
						"creatorType": "author"
					},
					{
						"firstName": "Klara",
						"lastName": "Janouskova",
						"creatorType": "author"
					},
					{
						"firstName": "Jiri",
						"lastName": "Matas",
						"creatorType": "author"
					}
				],
				"notes": [],
				"tags": [],
				"seeAlso": [],
				"attachments": [
					{
						"title": "Full Text PDF",
						"mimeType": "application/pdf",
						"proxy": false
					}
				],
				"title": "Multimodal Large Language Models as Image Classifiers",
				"pages": "1711-1720",
				"date": "2026-06",
				"url": "https://openaccess.thecvf.com/content/CVPR2026F/html/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.html",
				"libraryCatalog": "CVF Open Access",
				"abstractNote": "Multimodal Large Language Model (MLLM) classification performance depends critically on evaluation protocol and ground truth quality. Studies comparing MLLMs with supervised and Vision-Language Models (VLMs) report conflicting conclusions, and we show these conflicts stem from protocols that either inflate or underestimate performance. Across the most common evaluation protocols, we identify and fix key issues: model outputs that fall outside the provided class list and are discarded, inflated results from weak multiple-choice distractors, and open-world settings that underperform only due to poor output mapping. We additionally quantify the impact of commonly overlooked design choices, including batch size, image ordering, and text encoder selection, showing they substantially affect accuracy. Evaluating on ReGT, our multilabel reannotation of 625 ImageNet-1k classes, reveals that MLLMs benefit most from corrected labels (up to +10.8%), substantially narrowing the perceived gap with supervised models. Much of the reported MLLM underperformance on classification is thus an artifact of noisy ground truth and flawed evaluation protocol rather than genuine model deficiency. Models less reliant on supervised training signals prove most sensitive to annotation quality. Finally, we show that MLLMs can assist human annotators: in a controlled case study, annotators confirmed or integrated MLLM predictions in approximately 50% of difficult cases, demonstrating their potential for large-scale dataset curation. This work is part of the Aiming for Perfect ImageNet-1k project; see klarajanouskova.github.io/ImageNet.",
				"conferenceName": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings",
				"proceedingsTitle": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings"
			}
		]
	},
	{
		"type": "web",
		"url": "https://openaccess.thecvf.com/content/CVPR2026F/papers/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.pdf",
		"items": [
			{
				"itemType": "conferencePaper",
				"creators": [
					{
						"firstName": "Nikita",
						"lastName": "Kisel",
						"creatorType": "author"
					},
					{
						"firstName": "Illia",
						"lastName": "Volkov",
						"creatorType": "author"
					},
					{
						"firstName": "Klara",
						"lastName": "Janouskova",
						"creatorType": "author"
					},
					{
						"firstName": "Jiri",
						"lastName": "Matas",
						"creatorType": "author"
					}
				],
				"notes": [],
				"tags": [],
				"seeAlso": [],
				"attachments": [
					{
						"title": "Full Text PDF",
						"mimeType": "application/pdf",
						"proxy": false
					}
				],
				"title": "Multimodal Large Language Models as Image Classifiers",
				"pages": "1711-1720",
				"date": "2026-06",
				"url": "https://openaccess.thecvf.com/content/CVPR2026F/html/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.html",
				"libraryCatalog": "CVF Open Access",
				"abstractNote": "Multimodal Large Language Model (MLLM) classification performance depends critically on evaluation protocol and ground truth quality. Studies comparing MLLMs with supervised and Vision-Language Models (VLMs) report conflicting conclusions, and we show these conflicts stem from protocols that either inflate or underestimate performance. Across the most common evaluation protocols, we identify and fix key issues: model outputs that fall outside the provided class list and are discarded, inflated results from weak multiple-choice distractors, and open-world settings that underperform only due to poor output mapping. We additionally quantify the impact of commonly overlooked design choices, including batch size, image ordering, and text encoder selection, showing they substantially affect accuracy. Evaluating on ReGT, our multilabel reannotation of 625 ImageNet-1k classes, reveals that MLLMs benefit most from corrected labels (up to +10.8%), substantially narrowing the perceived gap with supervised models. Much of the reported MLLM underperformance on classification is thus an artifact of noisy ground truth and flawed evaluation protocol rather than genuine model deficiency. Models less reliant on supervised training signals prove most sensitive to annotation quality. Finally, we show that MLLMs can assist human annotators: in a controlled case study, annotators confirmed or integrated MLLM predictions in approximately 50% of difficult cases, demonstrating their potential for large-scale dataset curation. This work is part of the Aiming for Perfect ImageNet-1k project; see klarajanouskova.github.io/ImageNet.",
				"conferenceName": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings",
				"proceedingsTitle": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings"
			}
		]
	},
	{
		"type": "web",
		"url": "https://openaccess.thecvf.com/content/CVPR2024W/PV/html/Misra_Uncovering_the_Hidden_Cost_of_Model_Compression_CVPRW_2024_paper.html",
		"items": [
			{
				"itemType": "conferencePaper",
				"creators": [
					{
						"firstName": "Diganta",
						"lastName": "Misra",
						"creatorType": "author"
					},
					{
						"firstName": "Muawiz",
						"lastName": "Chaudhary",
						"creatorType": "author"
					},
					{
						"firstName": "Agam",
						"lastName": "Goyal",
						"creatorType": "author"
					},
					{
						"firstName": "Bharat",
						"lastName": "Runwal",
						"creatorType": "author"
					},
					{
						"firstName": "Pin Yu",
						"lastName": "Chen",
						"creatorType": "author"
					}
				],
				"notes": [],
				"tags": [],
				"seeAlso": [],
				"attachments": [
					{
						"title": "Full Text PDF",
						"mimeType": "application/pdf",
						"proxy": false
					}
				],
				"title": "Uncovering the Hidden Cost of Model Compression",
				"pages": "1611-1621",
				"date": "2024-06",
				"url": "https://openaccess.thecvf.com/content/CVPR2024W/PV/html/Misra_Uncovering_the_Hidden_Cost_of_Model_Compression_CVPRW_2024_paper.html",
				"libraryCatalog": "CVF Open Access",
				"abstractNote": "In an age dominated by resource-intensive foundation models the ability to efficiently adapt to downstream tasks is crucial. Visual Prompting (VP) drawing inspiration from the prompting techniques employed in Large Language Models (LLMs) has emerged as a pivotal method for transfer learning in the realm of computer vision. As the importance of efficiency continues to rise research into model compression has become indispensable in alleviating the computational burdens associated with training and deploying over-parameterized neural networks. A primary objective in model compression is to develop sparse and/or quantized models capable of matching or even surpassing the performance of their over-parameterized full-precision counterparts. Although previous studies have explored the effects of model compression on transfer learning its impact on visual prompting-based transfer remains unclear. This study aims to bridge this gap shedding light on the fact that model compression detrimentally impacts the performance of visual prompting-based transfer particularly evident in scenarios with low data volume. Furthermore our findings underscore the adverse influence of sparsity on the calibration of downstream visual-prompted models. However intriguingly we also illustrate that such negative effects on calibration are not present when models are compressed via quantization. This empirical investigation underscores the need for a nuanced understanding beyond mere accuracy in sparse and quantized settings thereby paving the way for further exploration in Visual Prompting techniques tailored for sparse and quantized models.",
				"conferenceName": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Workshops",
				"proceedingsTitle": "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Workshops"
			}
		]
	},
	{
		"type": "web",
		"url": "https://openaccess.thecvf.com/content_cvpr_2017/html/Xia_Joint_Multi-Person_Pose_CVPR_2017_paper.html",
		"items": [
			{
				"itemType": "conferencePaper",
				"creators": [
					{
						"firstName": "Fangting",
						"lastName": "Xia",
						"creatorType": "author"
					},
					{
						"firstName": "Peng",
						"lastName": "Wang",
						"creatorType": "author"
					},
					{
						"firstName": "Xianjie",
						"lastName": "Chen",
						"creatorType": "author"
					},
					{
						"firstName": "Alan L.",
						"lastName": "Yuille",
						"creatorType": "author"
					}
				],
				"notes": [],
				"tags": [],
				"seeAlso": [],
				"attachments": [
					{
						"title": "Full Text PDF",
						"mimeType": "application/pdf",
						"proxy": false
					}
				],
				"title": "Joint Multi-Person Pose Estimation and Semantic Part Segmentation",
				"date": "2017-07",
				"url": "https://openaccess.thecvf.com/content_cvpr_2017/html/Xia_Joint_Multi-Person_Pose_CVPR_2017_paper.html",
				"libraryCatalog": "CVF Open Access",
				"abstractNote": "Human pose estimation and semantic part segmentation are two complementary tasks in computer vision. In this paper, we propose to solve the two tasks jointly for natural multi-person images, in which the estimated pose provides object-level shape prior to regularize part segments while the part-level segments constrain the variation of pose locations. Specifically, we first train two fully convolutional neural networks (FCNs), namely Pose FCN and Part FCN, to provide initial estimation of pose joint potential and semantic part potential. Then, to refine pose joint location, the two types of potentials are fused with a fully-connected conditional random field (FCRF), where a novel segment-joint smoothness term is used to encourage semantic and spatial consistency between parts and joints. To refine part segments, the refined pose and the original part potential are integrated through a Part FCN, where the skeleton feature from pose serves as additional regularization cues for part segments. Finally, to reduce the complexity of the FCRF, we induce human detection boxes and infer the graph inside each box, making the inference forty times faster.   Since there's no dataset that contains both part segments and pose labels, we extend the PASCAL VOC part dataset with human pose joints and perform extensive experiments to compare our method against several most recent strategies. We show that our algorithm surpasses competing methods by 10.6% in pose estimation with much faster speed and by 1.5% in semantic part segmentation.",
				"conferenceName": "Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)",
				"pages": "6769-6778",
				"proceedingsTitle": "Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)"
			}
		]
	}
]
/** END TEST CASES **/

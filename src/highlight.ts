import {isGlobal} from '@bhsd/browser';
import {getMwConfig, getParserConfig} from '@bhsd/codemirror-mediawiki/mwConfig';
import handleHash from './hash.js';
import registerWiki from './wiki.js';
import {getRegex, getPath, jsonTags, latexTags, basic} from './util.js';
import STYLE from '../index.css';
import type {hooks} from 'prismjs';

declare const $VERSION: string;

declare interface LineHighlight {
	highlightLines(pre: HTMLElement): () => void;
}

/**
 * 获取插件路径，必须在Prism加载前调用
 * @param ext 插件扩展名
 */
const getPlugins = (ext: string): string[] =>
	Prism.pluginPaths?.filter(p => p.endsWith(ext)).map(p => `plugins/${p}`) ?? [];

/**
 * 获取脚本
 * @param src 脚本地址
 */
const getScript = (src: string): JQuery.jqXHR => $.ajax(src, {dataType: 'script', cache: true});

const jsonTagRegex = new RegExp(String.raw`</(?:${[...jsonTags].join('|')})\s*>`, 'iu'),
	latexTagRegex = new RegExp(String.raw`</(?:${[...latexTags].join('|')})\s*>`, 'iu'),
	lilypondTagRegex = /<\/score\s*>/iu,
	core = [
		...basic,
		'plugins/toolbar/prism-toolbar.min.js',
		'plugins/show-language/prism-show-language.min.js',
		'plugins/copy-to-clipboard/prism-copy-to-clipboard.min.js',
		'plugins/line-highlight/prism-line-highlight.min.js',
	],
	langs: Record<string, string[]> = {
		css: [
			'components/prism-css.min.js',
			'components/prism-css-extras.min.js',
			'plugins/inline-color/prism-inline-color.min.js',
		],
		javascript: [
			'components/prism-clike.min.js',
			'components/prism-javascript.min.js',
			'components/prism-js-extras.min.js',
			'components/prism-javadoclike.min.js',
			'components/prism-typescript.min.js',
			'components/prism-jsdoc.min.js',
		],
		html: ['components/prism-markup.min.js'],
		json: ['components/prism-json.min.js'],
		latex: ['components/prism-latex.min.js'],
		lilypond: [
			'components/prism-scheme.min.js',
			'components/prism-lilypond.min.js',
		],
		wiki: [],
	},
	regex = getRegex(langs);
let registered = false;

export default async ($block: JQuery, cdn: string): Promise<void> => {
	if ($block.length === 0) {
		return;
	}

	// 加载Prism
	const loaded = 'util' in Prism,
		theme = Prism.theme?.toLowerCase() ?? 'default',
		newLangs = [
			...new Set($block.map((_, {className, textContent}) => {
				const lang = regex.exec(className)?.[1]?.toLowerCase();
				if (lang === 'wiki') {
					return [
						lang,
						...jsonTagRegex.test(textContent) ? ['json'] : [],
						...latexTagRegex.test(textContent) ? ['latex'] : [],
						...lilypondTagRegex.test(textContent) ? ['lilypond'] : [],
					];
				}
				return lang === 'html' ? [lang, 'css', 'javascript'] : lang;
			})),
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
		].filter(l => l && !Prism.languages?.[l]),
		cssPlugins = getPlugins('.css'),
		path = `${cdn}/${
			getPath([
				...loaded ? [] : core,
				...newLangs.flatMap(l => langs[l]!),
				...loaded ? [] : getPlugins('.js'),
			])
		}`;
	if (!path.endsWith('/')) {
		try {
			await getScript(path);
		} catch (e) {
			void mw.notify('无法下载Prism，代码高亮失败！', {type: 'error'});
			throw e;
		}
	}
	if (!loaded) {
		Object.assign(Prism, {version: $VERSION});
		mw.loader.load(
			`${cdn}/${getPath([
				`themes/prism${theme === 'default' ? '' : `-${theme}`}.min.css`,
				'plugins/line-numbers/prism-line-numbers.min.css',
				'plugins/inline-color/prism-inline-color.min.css',
				'plugins/toolbar/prism-toolbar.min.css',
				'plugins/autolinker/prism-autolinker.min.css',
				'plugins/line-highlight/prism-line-highlight.min.css',
				...cssPlugins,
			])}`,
			'text/css',
		);
		mw.loader.addStyleTag(STYLE);
		const src = `${cdn}/${getPath(['plugins/autoloader/prism-autoloader.min.js'])}`;
		Object.assign(Prism.util, {
			currentScript(): Pick<HTMLScriptElement, 'src' | 'getAttribute'> {
				return {
					src,
					getAttribute(): null {
						return null;
					},
				};
			},
		});
		await getScript(src);
		handleHash();
	}

	// Wiki语法高亮
	if (newLangs.includes('wiki')) {
		if (!isGlobal('Parser')) {
			await getScript(`${cdn}/npm/wikiparser-node/bundle/bundle.min.js`);
		}
		Parser.config = getParserConfig(Parser.getConfig(), await getMwConfig({}));
		registerWiki(Prism, Parser, theme);
	}

	// 注册Prism钩子
	if (!registered) {
		registered = true;
		Prism.hooks.add('complete', ({element}) => {
			if (element && element.textContent !== $(element).data('raw')) {
				console.error('Prism代码高亮失败！', element);
			}
		});

		// Prism插件冲突修复
		Prism.hooks.all['complete'] = Prism.hooks.all['complete']!
			.filter(hook => !String(hook).includes('Prism.plugins.lineHighlight'));
		const getLineHighlightHook = (hasLineNumbers?: boolean): hooks.HookCallback => ({element}) => {
			const pre = element!.parentElement;
			if (
				pre?.tagName === 'PRE'
				&& pre.hasAttribute('data-line')
				&& (hasLineNumbers || !pre.classList.contains('line-numbers'))
			) {
				const mutateDom = (Prism.plugins['lineHighlight'] as LineHighlight).highlightLines(pre);
				mutateDom();
			}
		};
		Prism.hooks.add('complete', getLineHighlightHook());
		Prism.hooks.add('line-numbers', getLineHighlightHook(true));
	}

	// 执行代码高亮
	$block.filter('pre').wrapInner('<code>').children('code')
		.add($block.filter('code'))
		.each((_, code) => {
			$(code).data('raw', code.textContent);
			Prism.highlightElement(code);
		});
};

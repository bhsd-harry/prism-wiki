import assert from 'assert';
import WikiParser from 'wikiparser-node';
import WikiLint from 'wikilint';
import {esc} from '@bhsd/test-util/parser';
import registerWiki from '../../dist/wiki.js';
import type * as PrismJS from 'prismjs';

class Token implements Omit<PrismJS.Token, 'alias' | 'length' | 'greedy'> {
	declare type: string;
	declare content: PrismJS.TokenStream;

	/** @implements */
	constructor(type: string, content: PrismJS.TokenStream) {
		this.type = type;
		this.content = content;
	}

	/** @implements */
	static stringify(token: PrismJS.TokenStream): string {
		if (typeof token === 'string') {
			return esc(token);
		} else if (Array.isArray(token)) {
			return token.map(s => this.stringify(s)).join('');
		}
		return `<${token.type}>${this.stringify(token.content)}</>`;
	}
}

export const getParse = (wikilint?: boolean): (wikitext: string) => string => {
	const Prism = {
		languages: {} as Record<string, unknown>,
		tokenize(text: string, _: unknown): PrismJS.TokenStream {
			return text;
		},
		Token,
		hooks: {
			add(): void {
				//
			},
		},
	} as unknown as typeof PrismJS;
	registerWiki(Prism, wikilint ? WikiLint : WikiParser);
	const parse = (wikitext: string): string => {
		const result = Token.stringify(Prism.tokenize(wikitext, Prism.languages['wiki']!));
		assert.strictEqual(
			result.replaceAll(/<[^<>]+>/gu, ''),
			esc(wikitext.replaceAll(/[\0\x7F]|\r$/gmu, '')),
		);
		return result;
	};
	Object.assign(parse, {parserName: wikilint ? 'WikiLint' : 'WikiParser-Node'});
	return parse;
};

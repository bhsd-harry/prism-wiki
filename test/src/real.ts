import {execute} from '@bhsd/test-util';
import {getParse} from './parser.js';

const wikiparser = getParse(),
	wikilint = getParse(true);
void execute(wikitext => {
	wikiparser(wikitext);
	wikilint(wikitext);
});

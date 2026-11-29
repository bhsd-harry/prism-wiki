import {readFileSync} from 'fs';
import {profile, green} from '@bhsd/nodejs';
import {getParse} from './parser.js';

const content = readFileSync('test/page.wiki', 'utf8'),
	[,, count] = process.argv;

const unit = (wikilint?: boolean): void => {
	const pkg = wikilint ? 'WikiLint' : 'WikiParser-Node';
	console.log(green(`Using ${pkg}`));
	const parse = getParse(wikilint);
	console.time(pkg);
	for (let i = 0; i < (Number(count) || 10); i++) {
		parse(content);
	}
	console.timeEnd(pkg);
};

(async () => {
	await profile(
		() => {
			unit();
			unit(true);
		},
		'test',
	);
})();

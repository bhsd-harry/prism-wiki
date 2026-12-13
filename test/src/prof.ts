import {readFileSync} from 'fs';
import {profile, green} from '@bhsd/nodejs';
import {getParse} from './parser.js';

const content = readFileSync('test/page.wiki', 'utf8'),
	count = Number(process.argv[2]) || 10;

const unit = (wikilint?: boolean): void => {
	const pkg = wikilint ? 'WikiLint' : 'WikiParser-Node';
	console.log(green(`Using ${pkg}`));
	const parse = getParse(wikilint);
	console.time(pkg);
	for (let i = 0; i < count; i++) {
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
		count,
	);
})();

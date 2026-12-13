import config, {browser, reDoS, getOxlintConfig} from '@bhsd/code-standard';

const oxlintConfig = getOxlintConfig([
	...config,
	...reDoS,
	browser,
]);

export default oxlintConfig;

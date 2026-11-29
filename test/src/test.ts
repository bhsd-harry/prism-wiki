import {mochaTest} from '@bhsd/test-util/parser';
import {getParse} from './parser.js';
import tests from '../parserTests.json' with {type: 'json'};

mochaTest(tests, getParse());
mochaTest(tests, getParse(true));

import test from '@ava/test';

import {cleanOutput, cwd, fixture} from '../helpers/exec.js';

test('suppresses runtime errors when no tests match', async t => {
	const result = await t.throwsAsync(fixture(['--match', 'unmatched title', 'test.js'], {
		cwd: cwd('runtime-error'),
	}));

	const output = cleanOutput(result.stdout);
	t.true(output.includes('Couldn’t find any matching tests'));
	t.false(output.includes('runtime error from unmatched test file'));
	t.false(output.includes('Uncaught exception'));
});

test('keeps runtime errors when tests match', async t => {
	const result = await t.throwsAsync(fixture(['--match', 'selected*', 'test.js'], {
		cwd: cwd('runtime-error'),
	}));

	const output = cleanOutput(result.stdout);
	t.true(output.includes('runtime error from unmatched test file'));
	t.true(output.includes('Uncaught exception'));
});

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import test from '@ava/test';

import {fixture} from '../helpers/exec.js';

test('cleanup hooks run before and after tests', async t => {
	const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'ava-cleanup-hooks-'));
	const orderFile = path.join(temporaryDirectory, 'order.json');

	const result = await t.throwsAsync(fixture(['cleanup.js'], {
		env: {
			ORDER_FILE: orderFile,
		},
	}));

	t.is(result.stats.failed.length, 1);
	t.deepEqual(JSON.parse(await fs.readFile(orderFile, 'utf8')), [
		'cleanup',
		'cleanupEach:beforeEach hook for passes',
		'test:passes',
		'cleanupEach:afterEach.always hook for passes',
		'cleanupEach:beforeEach hook for fails',
		'test:fails',
		'cleanupEach:afterEach.always hook for fails',
		'cleanup',
	]);
});

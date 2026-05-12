import fs from 'node:fs/promises';
import path from 'node:path';

import test from '@ava/test';

import {cwd, fixture} from '../helpers/exec.js';

const fixtureDir = cwd();
const sourceOrder = [
	'serial one',
	'serial two',
	'alpha',
	'bravo',
	'charlie',
	'delta',
	'echo',
	'foxtrot',
];

async function run(args) {
	const result = await fixture(args, {cwd: fixtureDir});
	const orderFile = path.join(fixtureDir, 'order.txt');
	const orderText = await fs.readFile(orderFile, 'utf8');
	await fs.rm(orderFile, {force: true});
	const order = orderText.trim().split('\n');
	return {order, result};
}

test.serial('tests run in declaration order by default', async t => {
	const {order} = await run(['order.js']);

	t.deepEqual(order, sourceOrder);
});

test.serial('--shuffle randomizes non-serial tests reproducibly with --seed', async t => {
	const first = await run(['--shuffle', '--seed=123', 'order.js']);
	const second = await run(['--shuffle', '--seed=123', 'order.js']);
	const third = await run(['--shuffle', '--seed=456', 'order.js']);

	t.deepEqual(first.order, second.order);
	t.deepEqual(first.order.slice(0, 2), ['serial one', 'serial two']);
	t.notDeepEqual(first.order.slice(2), sourceOrder.slice(2));
	t.notDeepEqual(first.order, third.order);
	t.true(first.result.stdout.includes('Random seed: 123'));
});

test.serial('--seed enables shuffling without --shuffle', async t => {
	const {order} = await run(['--seed=789', 'order.js']);

	t.deepEqual(order.slice(0, 2), ['serial one', 'serial two']);
	t.notDeepEqual(order.slice(2), sourceOrder.slice(2));
});

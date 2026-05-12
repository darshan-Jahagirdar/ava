import fs from 'node:fs';
import path from 'node:path';

const {default: test} = await import(process.env.TEST_AVA_IMPORT_FROM);

const orderFile = path.join(process.cwd(), 'order.txt');
fs.rmSync(orderFile, {force: true});

const record = title => t => {
	fs.appendFileSync(orderFile, `${title}\n`);
	t.pass();
};

test.serial('serial one', record('serial one'));
test.serial('serial two', record('serial two'));

test('alpha', record('alpha'));
test('bravo', record('bravo'));
test('charlie', record('charlie'));
test('delta', record('delta'));
test('echo', record('echo'));
test('foxtrot', record('foxtrot'));

import test from 'ava';

setImmediate(() => {
	throw new Error('runtime error from unmatched test file');
});

test('selected title', t => {
	t.pass();
});

import fs from 'node:fs';

import test from 'ava';

const events = [];
const record = event => {
	events.push(event);
};

test.cleanup(() => {
	record('cleanup');
});

test.cleanupEach(t => {
	record(`cleanupEach:${t.title}`);
});

test.serial('passes', t => {
	record('test:passes');
	t.pass();
});

test.serial('fails', t => {
	record('test:fails');
	t.fail();
});

test.after.always(() => {
	fs.writeFileSync(process.env.ORDER_FILE, JSON.stringify(events));
});

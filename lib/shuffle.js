const UINT32_SIZE = 4_294_967_296;

function nextState(state, value) {
	const next = (Math.imul(state, 1_664_525) + value + 1_013_904_223) % UINT32_SIZE;
	return next < 0 ? next + UINT32_SIZE : next;
}

export function deriveSeed(seed, string) {
	let state = seed % UINT32_SIZE;
	for (const character of string) {
		state = nextState(state, character.codePointAt(0));
	}

	return state;
}

export function seededRandom(seed) {
	let state = seed % UINT32_SIZE;
	return () => {
		state = nextState(state, 0);
		return state / UINT32_SIZE;
	};
}

export function shuffled(array, seed) {
	const result = [...array];
	const random = seededRandom(seed);

	for (let index = result.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(random() * (index + 1));
		[result[index], result[swapIndex]] = [result[swapIndex], result[index]];
	}

	return result;
}

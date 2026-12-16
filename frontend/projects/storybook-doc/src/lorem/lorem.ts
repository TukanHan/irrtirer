const LOREM_WORDS = (
    'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ' +
    'ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat ' +
    'duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur ' +
    'excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'
).split(' ');

/** A random lorem ipsum fragment of `minWords` to `maxWords` words. */
export function lorem(minWords: number, maxWords: number): string {
    const wordCount = randomInteger(minWords, maxWords);
    const start = randomInteger(0, LOREM_WORDS.length - wordCount);
    const phrase = LOREM_WORDS.slice(start, start + wordCount).join(' ');
    return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function randomInteger(min: number, max: number): number {
    return min + Math.floor(Math.random() * (max - min + 1));
}

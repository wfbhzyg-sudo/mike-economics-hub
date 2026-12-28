import {buildDecks} from './interactive-decks.mjs';
console.log(await buildDecks({check: process.argv.includes('--check')}));

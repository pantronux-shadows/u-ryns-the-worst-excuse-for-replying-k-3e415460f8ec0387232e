const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "I asked my dad how to answer all three paragraphs. He suggested k, then warned me not to lead you on.", 'utf8');

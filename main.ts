import fs from 'node:fs';

const LINE = "November 7, 2027: We turn the clocks back and accidentally unscrew the sun. NASA has a spare. The box says 'indoor use only.'";
fs.mkdirSync('/output', {recursive:true});
fs.writeFileSync('/output/entry.txt', LINE, 'utf8');

const si = require('./node_modules/react-icons/si/index.js');
const keys = Object.keys(si).filter(x => x.toLowerCase().includes('tailwind'));
const keys2 = Object.keys(si).filter(x => x.toLowerCase().includes('css'));
console.log('tailwind:', keys.join(','));
console.log('css:', keys2.slice(0,10).join(','));

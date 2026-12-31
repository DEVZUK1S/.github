// A quick hello from Devzukis. Run it with: node hello.mjs
const projects = [
  {
    name: 'IKZ Sales',
    status: 'Live',
    what: 'Every Azuki, Elementals and BEANZ sale as it happens.',
    url: 'https://sales.devzukis.com',
  },
];

const name = process.argv[2] ?? 'world';

console.log(`\nHello, ${name}! We're Devzukis.`);
console.log('Community developers making things for Azuki, Elementals and BEANZ holders.\n');

for (const { name, status, what, url } of projects) {
  console.log(`${name} (${status})\n  ${what}\n  ${url}\n`);
}

console.log('Want to build the next one with us? https://x.com/mazm0l\n');

import { readFile } from 'node:fs/promises';

const version = process.argv[2];
const manifest = JSON.parse(await readFile('package.json', 'utf8'));

if (
  !/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(version) ||
  version !== manifest.version
) {
  throw new Error(
    'The requested version must match the stable package version.',
  );
}

const changelog = await readFile('CHANGELOG.md', 'utf8');
const heading = /^## (?:\[([^\]]+)\]|(\S+))(?:[ \t]+-.*)?[ \t]*$/;
const release = changelog
  .split(/^## /m)
  .slice(1)
  .map((section) => ({
    heading: heading.exec(`## ${section.split('\n')[0]}`),
    notes: section.slice(section.indexOf('\n') + 1).trim(),
  }))
  .find(
    (section) => (section.heading?.[1] ?? section.heading?.[2]) === version,
  );

if (!release?.notes) {
  throw new Error(`No changelog entries found for ${version}.`);
}

console.log(release.notes);

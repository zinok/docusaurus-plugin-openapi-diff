import ts from 'typescript';
import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  writeFile,
} from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const client = new URL('client/', dist);
const source = new URL('src/', root);

const manifest = JSON.parse(
  await readFile(new URL('package.json', root), 'utf8'),
);
await writeFile(
  new URL('package.json', dist),
  JSON.stringify(
    {
      name: manifest.name,
      version: manifest.version,
      main: './index.js',
      types: './client/index.d.ts',
      exports: {
        '.': { types: './client/index.d.ts', default: './index.js' },
        './comparison': {
          types: './client/services/comparison/index.d.ts',
          default: './services/comparison/index.js',
        },
      },
      dependencies: manifest.dependencies,
      peerDependencies: manifest.peerDependencies,
      engines: manifest.engines,
    },
    null,
    2,
  ) + '\n',
);

await copyFile(new URL('README.md', root), new URL('README.md', dist));
const files = await readdir(source, { recursive: true });
for (const file of files) {
  if (file.endsWith('.css')) {
    const target = new URL(file, client);
    await mkdir(new URL('.', target), { recursive: true });
    await copyFile(new URL(file, source), target);
  } else if (
    /^(?:(?:index|options|site-url)\.ts|(?:lib|services\/comparison)\/.*\.ts)$/.test(
      file,
    ) &&
    !/\.(?:test|spec|d)\.ts$/.test(file)
  ) {
    const input = await readFile(new URL(file, source), 'utf8');
    const { outputText } = ts.transpileModule(input, {
      fileName: file,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    });
    const target = new URL(file.replace(/\.ts$/, '.js'), dist);
    await mkdir(new URL('.', target), { recursive: true });
    await writeFile(target, outputText);
  }
}

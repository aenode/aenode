import { ProjectGeneratorSchema } from './schema.js';

/**
 * Common package.json options
 *
 * @param options {@link ProjectGeneratorSchema}
 * @returns List of common package.json options including name, description etc.
 */
function __common(options: ProjectGeneratorSchema): string[] {
  return [
    `  "name": "${options.projectName}",`,
    `  "displayName": "${options.displayName}",`,
    `  "description": "${options.description}",`,
    `  "version": "0.0.1",`,
    `  "license": "See license",`,
    `  "author": ${options.author},`,
    `  "funding": ${options.funding},`,
    `  "icon": ${options.icon},`,
    `  "contributors": ${options.contributors},`,
    `  "keywords": ${options.keywords},`,
    `  "homepage": "${options.homepage}",`,
    `  "packageManager": ${options.packageManager},`,
    `  "type": "module",`,
    `  "main": "./dist/index.js",`,
    `  "module": "./dist/index.js",`,
    `  "types": "./dist/index.d.ts",`,
    `  "exports": {`,
    `    "./package.json": "./package.json",`,
    `    ".": {`,
    `      "${options.sourceProjectName}": "./src/index.ts",`,
    `      "bun": "./src/index.ts",`,
    `      "types": "./dist/index.d.ts",`,
    `      "import": "./dist/index.js",`,
    `      "default": "./dist/index.js"`,
    `    },`,
    `  },`,
  ];
}

export function packageJsonForLibraryProject(options: ProjectGeneratorSchema): string {
  return [
    `{`,
    ...__common(options),
    `  "files": [`,
    `    "dist",`,
    `    "!**/*.tsbuildinfo"`,
    `  ],`,
    `  "dependencies": {`,
    `    "tslib": "^2.3.0"`,
    `  },`,
    `  "nx": {`,
    `    "tags": [`,
    `      "libs:libs"`,
    `    ]`,
    `  }`,
    `}`,
  ].join('\n');
}

export function packageJsonForCliProject(options: ProjectGeneratorSchema): string {
  return [
    `{`,
    ...__common(options),
    `  "bin": {`,
    `    "<%- projectNames.kebab %>": "./bin/<%- projectNames.kebab %>.mjs"`,
    `  },`,
    `  "files": [`,
    `    "bin",`,
    `    "dist",`,
    `    "!**/*.tsbuildinfo"`,
    `  ],`,
    `  "dependencies": {`,
    `    "commander": "^15.1.0",`,
    `    "tslib": "^2.3.0"`,
    `  }`,
    `  "nx": {`,
    `    "tags": [`,
    `      "tools:cli"`,
    `    ]`,
    `  }`,
    `}`,
  ].join('\n');
}

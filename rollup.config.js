import resolve from '@rollup/plugin-node-resolve';
import pkg from './package.json';
import typescript from '@rollup/plugin-typescript';
import {babel} from '@rollup/plugin-babel';
import sourcemaps from 'rollup-plugin-sourcemaps';
import analyze from 'rollup-plugin-analyzer';
import terser from '@rollup/plugin-terser';
import del from 'rollup-plugin-delete';
import eslint from '@rollup/plugin-eslint';
import serve from 'rollup-plugin-serve';
import * as acorn from 'acorn';
import * as fs from 'fs';

const banner = `/*! 
* ${pkg.name} v${pkg.version}
* ${pkg.repository.url}
* ${pkg.homepage}
* 
* Copyright 2025 Amazon.com, Inc. or its affiliates. All Rights Reserved.
* SPDX-License-Identifier: ${pkg.license}
*/`;

const mode = process.env.mode;

const commonPlugins = [
    typescript({
        noForceEmit: true,
        compilerOptions: {
            declaration: false,
            noEmit: true,
        },
    }),
    resolve({
        browser: true,
        preferBuiltins: false,
    }),
    babel({
        babelHelpers: 'bundled',
        presets: ['@babel/preset-env', '@babel/preset-typescript'],
        plugins: [
            [
                '@babel/plugin-transform-runtime',
                {
                    regenerator: true,
                    helpers: false,
                },
            ],
        ],
        // uuid v11+ ships ES2020 syntax (`??`, `?.`) in its browser build. Transpile it
        // together with the SDK sources so the bundled output keeps its current syntax level.
        // Match uuid by a path regex rather than a cwd-relative glob: node-resolve passes the
        // real path, so a glob misses symlinked, nested or pnpm node_modules layouts.
        extensions: ['.ts', '.js'],
        include: ['src/**', /node_modules[\\/]uuid[\\/]/],
    }),
];

// Fail the build if a bundle contains syntax newer than ES2019 (e.g. `??` or `?.` from a dependency
// that was not transpiled). Parsing, rather than searching the text, ignores strings, regexes and comments.
const assertNoEs2020Syntax = () => ({
    name: 'assert-no-es2020-syntax',
    generateBundle(outputOptions, bundle) {
        const sourceType = outputOptions.format === 'es' ? 'module' : 'script';
        for (const [fileName, output] of Object.entries(bundle)) {
            if (output.type !== 'chunk') {
                continue;
            }
            try {
                acorn.parse(output.code, {ecmaVersion: 2019, sourceType});
            } catch (e) {
                this.error(`${fileName} contains syntax newer than ES2019: ${e.message}`);
            }
        }
    },
});

// Rollup pipes plugin output sequentially so order matter
const productionPlugins = [
    eslint({
        throwOnError: true,
    }),
    ...commonPlugins,
    analyze({
        summaryOnly: true,
    }),
    terser(),
    sourcemaps(),
    assertNoEs2020Syntax(),
];

export default [
    {
        input: 'src/index.ts',
        output: [
            {
                name: 'QuickSightEmbedding',
                file: pkg.browser,
                sourcemap: true,
                format: 'umd',
                banner,
            },
            {
                file: pkg.main,
                format: 'cjs',
                sourcemap: true,
                banner,
            },
            {
                file: pkg.module,
                format: 'es',
                sourcemap: true,
                banner,
            },
        ],
        plugins:
            mode === 'production'
                ? [del({targets: ['dist/*', 'types/*']}), ...productionPlugins]
                : [
                      del({targets: ['dist/*', 'types/*']}),
                      ...commonPlugins,
                      serve({
                          contentBase: 'dist',
                          host: '0.0.0.0',
                          port: 8080,
                          headers: {
                              'Access-Control-Allow-Origin': '*',
                          },
                          https: {
                              key: fs.readFileSync('./ssl/server.key'),
                              cert: fs.readFileSync('./ssl/server.cert'),
                          },
                      }),
                  ],
    },
];

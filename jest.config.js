/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
const {pathsToModuleNameMapper} = require('ts-jest');
const {compilerOptions} = require('./tsconfig.json');

module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    roots: [
        '<rootDir>/tst/',
    ],
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                babelConfig: true,
            },
        ],
        // uuid v12+ ships ESM only; transpile it to CommonJS for the Jest runtime.
        '^.+\\.jsx?$': [
            'ts-jest',
            {
                isolatedModules: true,
                tsconfig: {
                    allowJs: true,
                    module: 'commonjs',
                },
            },
        ],
    },
    // By default Jest ignores node_modules for transforms; allow uuid through so
    // its ESM source is compiled by the transform above.
    transformIgnorePatterns: ['/node_modules/(?!(uuid)/)'],
    setupFilesAfterEnv: ['./jest-setup.ts'],
    globals: {
        __SDK_VERSION__: 'testSdkVersion',
    },
    collectCoverage: true,
    collectCoverageFrom: [
        'src/**/*.{js,jsx,ts,tsx}',
        '!**/node_modules/**'
    ],
    coverageThreshold: {
        global: {
            branches: 81.6,
            functions: 90,
            lines: 90,
            statements: 90
        },
    },
    moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {prefix: '<rootDir>/'} )
};
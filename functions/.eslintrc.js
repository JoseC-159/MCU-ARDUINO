module.exports = {
    root: true,
    env: {
        es6: true,
        node: true,
    },
    extends: [
        "eslint:recommended",
        "plugin:import/errors",
        "plugin:import/warnings",
        "plugin:import/typescript",
        "google",
    ],
    parser: "@typescript-eslint/parser",
    parserOptions: {
        project: ["tsconfig.json"],
        sourceType: "module",
    },
    ignorePatterns: [
        "lib/**/*", // Ignore built files - PATTERN CORREGIDO
        "**/*.js",  // Ignore all JS files (solo queremos TypeScript)
        ".eslintrc.js" // Ignore this config file
    ],
    plugins: [
        "@typescript-eslint",
        "import",
    ],
    rules: {
        "quotes": ["error", "double"],
        "import/no-unresolved": 0,
        "indent": ["error", 2],
        "object-curly-spacing": ["error", "always"],
        "max-len": ["error", {
            "code": 120,
            "ignoreComments": true,
            "ignoreStrings": true,
            "ignoreTemplateLiterals": true
        }],
        "no-console": "warn",
        "require-jsdoc": "off",
        "valid-jsdoc": "off",
        "no-undef": "off",
    },
};
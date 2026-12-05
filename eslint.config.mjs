import js from "@eslint/js";

export default [
    {
        files: ["**/*.js"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",

            globals: {
                console: "readonly",
                require: "readonly",
                module: "readonly"
            }
        },

        rules: js.configs.recommended.rules
    }
];
/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'selector-class-pattern': null,
    'no-descending-specificity': null,
    'alpha-value-notation': 'number',
    'hue-degree-notation': 'number',
    'media-feature-range-notation': 'prefix',
    'value-keyword-case': [
      'lower',
      { camelCaseSvgKeywords: true, ignoreFunctions: ['color-mix'] },
    ],
    'declaration-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'comment-empty-line-before': null,
    'at-rule-empty-line-before': null,
    'import-notation': 'string',
    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['global', 'local'] },
    ],
    // Use Docusaurus theme variables to support light and dark modes.
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      'rgb',
      'rgba',
      'hsl',
      'hsla',
      'hwb',
      'lab',
      'lch',
      'oklab',
      'oklch',
    ],
    'declaration-no-important': true,
    'max-nesting-depth': [3, { ignore: ['pseudo-classes'] }],
    // Generated CSS class names can change between Docusaurus builds.
    'selector-disallowed-list': [/\.[A-Za-z]+_[A-Za-z0-9-]{4}(?![\w-])/],
  },
};

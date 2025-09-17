module.exports = {
  extends: ['@commitlint/config-conventional'],
  parserPreset: {
    parserOpts: {
      headerPattern: /^(\p{Emoji}*)\s*(\w+)(?:\((.*)\))?:\s(.*)$/u,
      headerCorrespondence: ['emoji', 'type', 'scope', 'subject']
    }
  },
  rules: {
    'type-case': [2, 'always', 'lower-case'],
    'subject-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never']
  }
};

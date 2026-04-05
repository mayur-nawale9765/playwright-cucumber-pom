// cucumber.js  ─ Cucumber runner configuration
module.exports = {
  default: {
    // Where to find feature files
    paths: ['features/**/*.feature'],

    // Where to find step definitions + hooks
    // require: ['hooks/**/*.ts', 'step-definitions/**/*.ts'],
    require: [
  'hooks/world.ts',
  'hooks/hooks.ts',
  'step-definitions/**.ts',
  'step-definitions/**.ts',
],

    // Use ts-node to compile TypeScript on the fly
    requireModule: ['ts-node/register'],

    // Formatters
    format: [
      'progress-bar',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html',
    ],

    // Show full error stack traces
    formatOptions: { snippetInterface: 'async-await' },

    // How many scenarios to run in parallel (1 = serial, safe for shared browser state)
    parallel: 1,
  },
};

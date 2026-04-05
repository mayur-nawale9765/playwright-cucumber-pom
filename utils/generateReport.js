// utils/generateReport.js
// Run after tests: node utils/generateReport.js
const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: 'reports/',
  reportPath: 'reports/html-report/',
  metadata: {
    browser:  { name: 'chrome', version: 'latest' },
    device:   'Local Machine',
    platform: { name: 'Windows / macOS / Linux' },
  },
  customData: {
    title: 'OrangeHRM Test Execution Report',
    data: [
      { label: 'Project',     value: 'OrangeHRM Playwright BDD' },
      { label: 'Release',     value: '1.0.0' },
      { label: 'Executed by', value: 'QA Automation Team' },
    ],
  },
});

@echo off
REM Simple wrapper to run Playwright tests using the local config
cd /d %~dp0
echo Running Playwright tests using local config: playwright.local.config.js
npm test %*
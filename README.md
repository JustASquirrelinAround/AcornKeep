# AcornKeep

Remember how you built it.

AcornKeep is a self-hosted notebook for commands, scripts, scheduled tasks and configuration files. It keeps the steps for setting up, checking and undoing changes alongside the files.

This repository hosts the [AcornKeep website](https://acornkeep.justasquirrelinaround.com/) and future releases. There are no published builds yet. Development takes place in [AcornKeep-Dev](https://github.com/JustASquirrelinAround/AcornKeep-Dev).

## Website

Cloudflare serves static assets from the repository root on the main branch. No build step is needed. Keep the release status, roadmap and FAQ in index.html in sync with published builds.

For a local preview, run `python -m http.server 8031 --bind 127.0.0.1` here and visit http://127.0.0.1:8031/. With that server running, use `python tests/site.py` to check both themes, navigation, the sample entry and clipboard in Chromium. The test requires Python Playwright and Chromium.

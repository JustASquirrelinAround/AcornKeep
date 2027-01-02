# <img src="site/acorn.svg" width="32" alt=""> AcornKeep

**Remember how you built it.**

AcornKeep is a private, self-hosted notebook for commands, scripts, scheduled jobs and configuration files. Save what worked, why you needed it and how to set it up again.

> [!IMPORTANT]
> **In development.** Milestone 2E is available for testing on Linux x64 and ARM64. There is no official release yet. Read the [network precautions](https://acornkeep.justasquirrelinaround.com/#testing) before starting and use fictional data. The current build has no automatic backups or restore.

[Project website](https://acornkeep.justasquirrelinaround.com/) · [Screenshots](https://acornkeep.justasquirrelinaround.com/#screenshots) · [FAQ](https://acornkeep.justasquirrelinaround.com/#faq) · [Source and testing instructions](https://github.com/JustASquirrelinAround/AcornKeep-Dev#readme) · [Releases](https://github.com/JustASquirrelinAround/AcornKeep/releases)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/entries-dark.png">
  <img src="screenshots/entries.png" alt="The machine shelf with Studio selected, five saved commands and a link to the backup setup steps.">
</picture>

## How it works

1. **Save what worked.** Describe what the command does, paste it in and give it a name. Add files, original paths and steps to set up, check or undo the change whenever you need them.
2. **Find it months later.** Search for a folder, part of a command or a line inside a file, even if you forgot the entry’s title.
3. **Set it up again.** Download the original files, copy the commands and follow your notes on the new machine.

### Browse by machine

Pick a computer on the illustrated shelf or choose **All entries** to search across machines. Switch between two views in Entries or Archive.

- **Command** opens by default on wider screens. Copy the full command from the list or jump to the setup steps.
- **Notebook** opens by default on phones. Read the purpose, expand the steps and files you need, or tap **Add note**. Choose **Review notes** on your computer to catch up. Marking a note as reviewed clears its reminder and keeps the text.

### Import from a scan

Open **Scan** on a computer. Choose sources, inspect the generated script and run it on the Linux, macOS or Windows machine you want to document. The script reads the selected sources without running any scripts it finds.

Save the report locally or confirm a one-time upload to your notebook. Choose a machine, review the files and select the entries to import. You can change titles and add a purpose before saving. See the [scan guide](https://github.com/JustASquirrelinAround/AcornKeep-Dev/blob/main/docs/SCAN.md) for requirements and limits.

### Nightly photo backup

You’re replacing your home server. You remember the backup drive was mounted at `/mnt/backup`, but you’ve forgotten what started the nightly copy. Searching for that path brings up this entry.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/detail-dark.png">
  <img src="screenshots/detail.png" alt="Nightly photo backup on Studio with the rsync command, setup checklist, verification, undo instructions and original cron file.">
</picture>

<details>
<summary>Read the backup notes as text</summary>

| Section | Saved notes |
| --- | --- |
| Purpose | Copy new photos at 2 am. Keep the backup even if I delete the original. |
| Files | The schedule lives in `/etc/cron.d/photos`. |
| Setup | Mount the backup drive and check that Alex can write to the photos folder. Put the schedule back in its original location. |
| Check | After 2 am, compare the newest photo in `/mnt/backup/photos/` with the original. |
| Undo | Add `#` at the start of the schedule line to stop future copies. Existing backups stay on the drive. |

</details>

[Explore the example on the website](https://acornkeep.justasquirrelinaround.com/#entry)

<details>
<summary>More screenshots</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/new-dark.png">
  <img src="screenshots/new.png" alt="Writing a command to check free space on the photo drive.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/search-dark.png">
  <img src="screenshots/search.png" alt="Finding the nightly job by searching for /mnt/backup.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/phone-dark.png">
  <img src="screenshots/phone.png" alt="Notebook view on a phone with setup steps, a command and an Add note button.">
</picture>

</details>

## Privacy and access

Host the notebook on Linux and open it in a browser. You can document Windows, macOS and Linux setups in the same notebook. Your entries stay in a local database behind an owner login. AcornKeep needs no cloud account and sends no telemetry.

AcornKeep treats saved commands and paths as text. It never runs your scripts, opens the paths you record or connects to the machines you describe.

Keep passwords, tokens and private keys out of entries. Your browser flags possible secrets when you review a scan, view an entry or edit one. Select a warning to find the flagged line. Checks can miss secrets, and copies and downloads retain the original text.

## Roadmap

| Status | Milestone | What it covers |
| --- | --- | --- |
| Testing now | 1. Save and find | Save commands, files and setup steps. Search file contents, copy commands and download original files. |
| Testing now | 2. Scan and import | Review cross-platform scans, select entries to import and check for possible secrets. Milestone 2E also includes the machine shelf, both reading views and phone notes. |
| Planned | 3. Rebuild and back up | Export a reinstall guide with the original files, schedule automatic backups and restore the notebook. |
| Planned | 4. Organize and track changes | Filter by system or tag, mark favorites, restore revisions and compare repeat scans while keeping your notes. |
| Planned | 5. Prepare the release | Review accessibility and documentation, test upgrades and publish release builds with known limitations. |

[Read the full development plan](https://github.com/JustASquirrelinAround/AcornKeep-Dev/blob/main/docs/PLAN.md)

## About this repository

This repository hosts the public website and future releases. The application is developed in [AcornKeep-Dev](https://github.com/JustASquirrelinAround/AcornKeep-Dev).

<details>
<summary>Preview and test the website locally</summary>

Cloudflare serves static files from the root of the `main` branch. No build step is needed. Keep the release status, roadmap and FAQ in [index.html](index.html) in sync with published builds.

The light and dark screenshots in `screenshots/` use fictional data from AcornKeep-Dev build `5609178`. Update both versions together. The sharing image lives in `site/og.png`.

After deployment, check the browser console for an injected Cloudflare Insights script. If Cloudflare still injects it despite `no-transform`, disable automatic Web Analytics injection for this hostname in Cloudflare. Keep the same-origin script policy.

From the repository root, start a local server.

```sh
python -m http.server 8031 --bind 127.0.0.1
```

Open <http://127.0.0.1:8031/>. With the server running, run `python tests/site.py` in a second terminal to check theme preferences, navigation, the example tabs, clipboard, screenshot viewer and FAQ. Set the SITE_URL environment variable to test a different local address. The tests require Python Playwright and Chromium.

</details>

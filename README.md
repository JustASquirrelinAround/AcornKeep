# <img src="site/acorn.svg" width="32" alt=""> AcornKeep

**Remember how you built it.**

AcornKeep is a private, self-hosted notebook for commands, scripts, scheduled jobs and configuration files. Save what worked, why you needed it and how to set it up again.

> [!IMPORTANT]
> **In development.** Linux x64 and ARM64 test builds are available. There is no official release yet. Read the [network precautions](https://acornkeep.justasquirrelinaround.com/#testing) before starting and use fictional data. The current build has no automatic backups, restore or checks for passwords in saved text.

[Project website](https://acornkeep.justasquirrelinaround.com/) · [Screenshots](https://acornkeep.justasquirrelinaround.com/#screenshots) · [FAQ](https://acornkeep.justasquirrelinaround.com/#faq) · [Source and testing instructions](https://github.com/JustASquirrelinAround/AcornKeep-Dev#readme) · [Releases](https://github.com/JustASquirrelinAround/AcornKeep/releases)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/entries-dark.png">
  <img src="screenshots/entries.png" alt="The machine shelf with Studio selected, five saved commands and a link to the backup setup steps.">
</picture>

## How it works

1. **Save what worked.** Describe what the command does, paste it in and give it a name. Add files, original paths and steps to set up, check or undo the change whenever you need them.
2. **Find it months later.** Search for a folder, part of a command or a line inside a file, even if you forgot the entry’s title.
3. **Set it up again.** Download the original files, copy the commands and follow your notes on the new machine.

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

## Roadmap

The development build supports creating, editing, searching and archiving entries. You can copy commands and download saved files. The following features are planned.

- **Linux scan.** Run a read-only scan on the machine you want to document. Review related jobs, services and scripts together and choose what to import.
- **Reinstall guides.** Export a ZIP with the original files, their locations and instructions you can follow to rebuild a setup.
- **Notebook backups.** Schedule daily backups to a folder you choose and restore the whole notebook from a backup.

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

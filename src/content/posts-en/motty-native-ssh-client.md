---
title: "Stop Opening WinSCP Just to Move a File. This SSH Client Does It All in One Window"
pubDatetime: "2026-12-24T02:00:00.000Z"
description: "You edit a config over SSH, open WinSCP to upload a file, then open a browser tab for the monitoring panel. Motty folds the terminal, SFTP, port forwards, VNC/RDP and an AI assistant into one native window built in Go with no webview. Here's what feels good and what to watch out for."
author: 小吒
tags:
  - open source
  - SSH
  - productivity
  - terminal
  - Go
draft: false
sourceUrl: "https://xiaozha.org/en/article/motty-native-ssh-client"
ogImage: "/images/motty-native-ssh-client-en-real.webp"
coverAlt: "Motty native SSH client interface diagram"
zhSlug: "motty-native-ssh-client"
---

Ever had one of those afternoons? You're changing an nginx config, so a terminal window is open. Then you need to upload a file, so WinSCP or FileZilla comes up and you type the address, the username, the password all over again. Then you want a quick look at the monitoring panel, so a browser tab joins the pile.

Three windows side by side, and you have to hunt for where the cursor is.

What makes it worse is when the client is just a terminal, yet Task Manager shows a whole row of processes and the fans start spinning. For a few lines of shell commands. Really?

Motty puts that mess into one window. Its site is [motty.page](https://motty.page), the code is on [GitHub](https://github.com/t8y2/motty), and it's written in Go on the Viva framework with no webview. Checked on 2026-12-24, the repo had 5,406 stars, 506 forks and 693 open issues. The latest release was v0.5.3, published the day before, under Apache-2.0.

## The file panel follows your terminal

Switching SSH clients usually comes down to file transfer. You split the pane with a shell on the left and SFTP on the right, `cd` into `/etc/nginx/conf.d`, and the right side is still sitting in root. So you click down through the folders by hand.

Motty's SFTP panel follows the current directory of Bash and Zsh. Wherever you `cd` in the terminal, the panel shows that folder. Dragging a config file up is just a drag. No hunting for paths.

Overwriting a file is handled carefully too. It writes a partial file in the same directory, checks the resumed prefix, and only does an atomic rename once the synced copy is complete. If the transfer dies halfway, the original file is still intact. That's a lot calmer than tools that truncate the file first and ask questions later.

Hit a root-owned config under `/etc` that your SSH user can't write? There's a sudo toggle beside the file panel title. Turn it on, enter your password once, and that panel plus its transfers switch to a privileged SFTP server. It's off by default, the password lives only for the connection and is never saved, and the terminal itself never gets elevated. Windows servers and SCP-only servers can't use it.

The built-in editor handles UTF-8 files up to 1 MiB with line numbers, syntax colours, find and replace, regex, and a hash of the remote file before and after saving. Fine for a fifty-line config. You won't need to drag VS Code into it.

## You don't retype fifty hosts

Installing the app takes five minutes. Re-entering all your hosts takes an evening.

Motty imports from OpenSSH config, PuTTY, Xshell, MobaXterm and a dozen more sources listed in the README. Hosts can be grouped, tagged and colour-coded.

Passwords and key passphrases go into an AES-256-GCM vault, with the vault key in the system secret store. Portable copies keep a key file beside the vault instead. Host key fingerprints are checked before credentials go out. TOTP and HOTP seeds can live in the vault and fill themselves in, and a prompt that asks for both a password and a one-time code shows up as one dialog with two fields.

One heads-up. Clients like SecureCRT and FinalShell encrypt their saved passwords, so those imports bring the connection details only and you fill in the password yourself. Electerm and Netcatty plaintext passwords can be imported with your explicit consent.

## A few things I didn't expect to use

Port forwarding is a table of rules. Local, remote, SOCKS5 and HTTP CONNECT are all there, bound to loopback by default, saved but only started when you say so. A tunnel stops with the SSH tab that owns it, so closing a window doesn't leave a listener hanging around. Jump chains verify and authenticate each hop separately.

Split the pane and you can read the host's CPU, memory, disk and network right beside the shell that's chewing through them. Much nicer than flipping to a monitoring tab when you're trying to figure out who ate all the RAM.

VNC and RDP work too, and can ride an SSH host when the server only listens on loopback. RDP lets you drag local files straight onto the remote screen, and its links accept `?width=1920&height=1080` for the first connection. The limits are real, though. The README has a dedicated [remote-desktop.md](https://github.com/t8y2/motty/blob/main/docs/remote-desktop.md) spelling out what VNC and RDP don't do, and Mosh has its own list of what a session won't carry. I trust a project a bit more when it bothers writing down its own dead ends.

Small thing, big payoff: the command palette on Ctrl+Shift+P reaches almost everything, tabs, splits, SFTP, forwards, so a keyboard-heavy workflow barely needs a mouse. On Windows the local shell dropdown lists each installed WSL distribution directly. Pick one and the file panel opens inside that distro through `\\wsl.localhost`, and the monitor reads that distro's numbers. No typing `wsl` into PowerShell by hand.

## The AI assistant reads your terminal, so think twice

Motty has an AI assistant built in. Ask mode uses the visible terminal as context to answer questions. Agent mode can also run commands there, behind a risk classification and an approval gate. Before terminal text goes to a model, Motty redacts key files, assignments, credentials embedded in URLs and common token formats, and model keys stay in the vault. Long conversations only carry the newest rounds within a fixed budget.

Sounds nice. I'd still pause before turning it loose. Terminals scroll past more than code: environment variables, internal addresses, a token someone pasted for five seconds. Redaction rules can miss things. Start with Ask only. Don't hand Agent the keys to the whole shop on day one.

The MCP server is off by default, loopback-only and bearer-token protected. The windowless `motty mcp-serve` runs over stdio and works only on hosts you explicitly open to agents. There's also a third-party model reseller in the sponsor slot at the top of the README. That's a sponsor, not something bundled with Motty or wired into the assistant, so don't sign up by accident.

## Easy to install, still young

[Releases](https://github.com/t8y2/motty/releases) has installers and portable zips for Windows, dmg and zip for macOS, and deb, rpm, tar.gz and AppImage for Linux. Package managers work too: `brew install --cask motty` on macOS, or add the `t8y2` Scoop bucket and run `scoop install t8y2/motty`. There's a browser build as a Docker container, `t8y2/motty-web`, serving port 8090. Put TLS in front and set `MOTTY_SECURE_COOKIES=1` before exposing it.

Windows installers need Windows 8 or newer, with Windows 10 1809+ for the local terminal. macOS builds are signed and notarized when release credentials are available, Windows builds are signed when a certificate is configured, Linux packages are unsigned, and AUR isn't available yet. Worth reading the v0.5.3 notes before you start. Recent versions fixed things like Windows resource monitoring getting killed by EDR/AMSI and Alt+F4 failing to close the window. That's also what 693 open issues looks like in a project this age. If you want something battle-hardened, give it a few months.

My advice is to try it on a throwaway test host for a couple of days first. Once it feels right, import the real host list.

The project is at [github.com/t8y2/motty](https://github.com/t8y2/motty), docs at [motty.page](https://motty.page/en/docs), and builds at [Releases](https://github.com/t8y2/motty/releases). Figures checked on 2026-12-24.

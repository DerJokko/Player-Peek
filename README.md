
# PeekPlayer ChatTriggers Module

`PeekPlayer` is a ChatTriggers module for Minecraft that allows you to fetch and display detailed player statistics from **SkyCrypt** asynchronously, including net worth and skill levels. It supports clickable and hoverable links for quick access to the player's profiles online.

---

## Features

* Fetch SkyCrypt profiles for any player asynchronously.
* Display:

  * Soulbound net worth
  * Unsoulbound net worth
  * Average skill level
* Supports multiple profiles per player.
* Clickable and hoverable chat links to open SkyCrypt stats in a browser.
* Works for both yourself (`self`) and other players.

---

## Commands

### `/peekplayer <player>`

Fetches stats for a specific player.

**Examples:**

```text
/peekplayer Notch
/peekplayer self
```

### Aliases

* `/pep <player>`

---

## Installation

1. Download the module and place it in your ChatTriggers `modules` folder.
2. Ensure you have **ChatTriggers 1.8+** installed.
3. Restart Minecraft to load the module.

---

## Usage

* To view your own stats:

```text
/peekplayer self
```

* To view another player's stats:

```text
/peekplayer <playerName>
```

After executing the command, clickable chat messages will appear in your chat showing the player's profiles, net worth, and average skill level.

---

## Example Output

```
Stats for Notch
  Profile1: 1.2b | 900m | 55.3
  Profile2: 500m | 450m | 52.7
```

* Clicking a profile opens the player's SkyCrypt page in your browser.
* Hovering over a profile shows a tooltip: "Click to open link".

---

## Notes

* Requires an internet connection to fetch SkyCrypt data.
* If data retrieval fails, a message will appear in chat: `Failed to retrieve profile data for <player>`.
* Handles multiple profiles for a player gracefully.

---

## Dependencies

* [ChatTriggers API](https://www.chattriggers.com)
* `gg.essential.api.utils.Multithreading` for asynchronous tasks (included in most modpacks with Essentials).

---

## License

MIT License — free to use and modify.
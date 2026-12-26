![Parabola or: How I Learned to Stop Worrying and Love the Bomb](itch/banner.png)

> “Which of you is this?” says the operator.

The telephone rings in the pocket of a coat you gave your brother nine years ago. Across town, the Smile Index has just gone up again.

**Parabola** is a side-scrolling action platformer set in an atomic-age public service announcement. Ride a rocket through the foundry, skip across the midway on a chain of stars, and send the General's bullets back to him. The night desk keeps a file on everything you missed.

![A rocket launch through the foundry under enemy fire](screenshots/factory.jpg)

**Play offline** · [Download the game](https://github.com/NoahIsARider/Parabola/archive/refs/heads/main.zip), extract the folder and open `index.html` in desktop Chrome or Edge. No installation or server required.

## A brighter tomorrow

| 01 · The Suburbs | 03 · The Amusement Park |
| --- | --- |
| ![Running past the billboard and rifle patrol](screenshots/suburbs.jpg) | ![A golden arc over the midway](screenshots/midway.jpg) |
| **04 · The Command Center** | **05 · The Launch Site** |
| ![The General reaches across the arena](screenshots/general.jpg) | ![Climbing the launch gantry](screenshots/launch.jpg) |

## A second line

Keep moving and the reports will wait for you. Take a detour and you might hear the other side of a call. Back at the desk, two perfectly ordinary documents can disagree by eleven minutes.

| The Breakfast Room | Employee benefits |
| --- | --- |
| ![Three receivers in an empty kitchen](screenshots/kitchen.jpg) | ![Picking a policy for the run](screenshots/benefits.jpg) |
| **The night desk** | **Field report 01** |
| ![A phone and a childhood photograph](screenshots/desk.jpg) | ![The brothers in their helmets](screenshots/brothers.jpg) |

![Classified meeting minutes from the Command Center](screenshots/minutes.jpg)

<details>
<summary><strong>Controls, difficulty and the archive</strong></summary>

## The night desk

Choose Open a file, pick one of three files and start a New broadcast. Use the arrow keys and Enter, number keys, or the mouse for menus. Escape pauses play. M toggles sound and F toggles full screen.

A file saves to browser storage at section boundaries. Returning to the desk or reloading during action restarts the current section. Use the same browser and file location. Moving the game, private browsing or clearing site data can leave a file unavailable. Sector rehearsal never replaces a campaign.

## On the air

- A / D or left / right to run. Space to jump and jump again.
- Hold J to strike and reflect fire. W + J launches an uppercut. S + J dives in midair.
- K or Shift dashes. The white meter shows recovery. Hits restore the dash.
- L borrows momentum from a rocket, a star, a guard or a round. Steer with A and D.
- I reverses gravity in sectors 04 and 06. Watch which surface is marked in the last fight.
- Move right to exit, except at the launch site, where the exit is above you. Detours end on contact with the third receiver.

Matinee gives seven hearts and unlimited retries. Prime Time gives five hearts and three retries. Graveyard gives three hearts and no retries. Losing the last attempt closes a broadcast. Your case file survives.

Pick the first policy at the desk. Later, press 1, 2 or 3 on the move. The first policy takes effect after six seconds if you skip the choice. Pause to inspect the offers. Press E near a marked exit to take a detour, or keep moving to continue. Reports are filed silently for later reading at the desk. Pause to check the bonus assignment. Each cleared sector pays one stamp, plus one for the assignment. A detour pays two. Try taking the receivers in reverse order. The next sector will answer in kind.

## After hours

Visit the Workshop between broadcasts. A wire recorder lets you splice paired documents in the archive. Use Next drawer to browse. There are six field reports, four interceptions, five splices, four reverse sides and three endings. You can leave the final call open while working at the desk. Resume broadcast to return to it.

</details>

## Production

[Cover](itch/cover.png) · [Banner](itch/banner.png) · [Page background](itch/background.png) · [Screenshot gallery](screenshots/)

The visual atlases and title paintings were created with the built-in imagegen tool. See art/prompts.md. The score and effects are synthesized in the browser. Interceptions appear in the archive. Black bars are visual redactions on fictional documents.

Run node test.cjs for simulation checks. With Python Playwright and Chrome installed, run python check.py for the menus and save flow and python review.py for gameplay captures.

# Figma step 3: every measurement

All numbers are in pixels and come straight from the finished code, so your Figma frames match the site.
In Figma, **X and Y are measured from the top-left of the frame the object is inside**, not from the page. Type them into the X / Y / W / H boxes at the top of the right-hand Design panel.

Shortcuts: **F** frame, **R** rectangle, **T** text, **Shift+A** auto layout, **Cmd+D** duplicate, **Cmd+Opt+K** make a component later.

## 0. Fonts (install first, then restart Figma)
- General Sans: fontshare.com, search "General Sans", Download family, open the .otf files, Install.
- IBM Plex Mono: fonts.google.com/specimen/IBM+Plex+Mono, Download family, install Regular.

## 1. Colour styles (make these 6 first)
Draw a 80 x 80 square (R), set its fill, then in the Fill row click the four dots, press **+**, and name the style. Name by job.

| Style name | Hex | Where it is used |
|---|---|---|
| bg | #ECEEEA | page background |
| bg-2 | #E1E4DF | image placeholders, quiet panels |
| white | #F7F8F5 | menu pills |
| text | #0F1724 | all type, the dark pill |
| text-soft | #4A5262 | small labels |
| accent | #2340D9 | the one loud colour: tags, hover, footer |

Your twist was blue, white, cream: accent is the blue, white is the pill white, and bg is the cream. If you want a warmer cream, change only `bg` (try #EFE9DC) and check that `text` on it still reads clearly.

## 2. Text styles (make these 5)
Create a text box (T), set it, then in the Text row click the four dots, **+**, and name it.

| Style | Font | Weight | Size | Line height | Letter spacing | Case |
|---|---|---|---|---|---|---|
| Headline desktop | General Sans | Medium | 64 | 102% | -3.5% | as typed |
| Headline phone | General Sans | Medium | 26 | 102% | -3.5% | as typed |
| Body | General Sans | Regular | 15 | 145% | 0% | as typed |
| Label | IBM Plex Mono | Regular | 11 | 145% | 8% | UPPERCASE |
| Wordmark | General Sans | SemiBold | 19 | 145% | -3% | as typed |

To make uppercase: select the text, click the "Aa" button in the Type section, choose "Uppercase".

## 3. Desktop frame: 1440 x 900
Press F, pick **Desktop** (or type W 1440, H 900), name it `Hero / Desktop`, fill `bg`.

| Layer | X | Y | W x H | Details |
|---|---|---|---|---|
| Wordmark | 32 | 20 | hug | text "bytes.and.blueprints" in Wordmark style, colour `text`; make ".and." 60% opacity |
| Menu group | right edge at 1408 | 18 | hug x 32 | Auto layout (Shift+A), horizontal, gap 6. Pills: WORK, STUDIO, PROCESS, JOURNAL, then START A PROJECT |
| Menu pill | | | hug x 32 | auto layout padding left/right 16, top/bottom 8; fill `white`; 1px stroke `text` at 10%, inside; radius 999; text in Label style |
| Start pill | | | hug x 32 | same padding; fill `text`; text colour `bg`; no stroke; radius 999. Put it 14 px right of JOURNAL |
| Headline | centred | centred | hug | two lines, text-align centre, Headline desktop. Set its centre to X 720, Y 450 |
| Bottom-left label | 32 | 860 | hug | "BUILT TO LAST", Label style, colour `text-soft` |
| Bottom-right label | right edge at 1408 | 860 | hug | "SCROLL TO EXPLORE ↓", same style |

Pill widths come out about 66 (WORK), 79 (STUDIO), 86 (PROCESS), 86 (JOURNAL), 144 (START A PROJECT). Let auto layout hug them. Don't type widths.

### The 19 photo squares (desktop)
Each is a plain rectangle (R), corner radius 0, ratio 4 : 5 (H is W x 1.25), fill `bg-2` for now. Rows 1 to 19 are in this order from the code. X and Y are the top-left corner.

| # | Photo idea | W | H | X | Y |
|---|---|---|---|---|---|
| 1 | Warehouse aisles | 96 | 120 | 67 | 70 |
| 2 | Young maize plants | 64 | 80 | 289 | 180 |
| 3 | Boat on a mountain lake | 56 | 70 | 443 | 42 |
| 4 | Solar farm from above | 72 | 90 | 616 | 138 |
| 5 | City street | 52 | 65 | 819 | 42 |
| 6 | Hotel pool at night | 68 | 85 | 947 | 196 |
| 7 | Server rack cabling | 88 | 110 | 1109 | 63 |
| 8 | Anatomy model | 48 | 60 | 1295 | 227 |
| 9 | Engineer at a workstation | 68 | 85 | 55 | 359 |
| 10 | Code on a screen | 52 | 65 | 180 | 484 |
| 11 | Seedlings in pots | 70 | 88 | 1192 | 341 |
| 12 | Solar panels under a cloudy sky | 56 | 70 | 1093 | 481 |
| 13 | Analytics dashboard | 92 | 115 | 94 | 581 |
| 14 | Trowel in soil | 56 | 70 | 318 | 706 |
| 15 | Hands over a laptop | 48 | 60 | 487 | 596 |
| 16 | Drawing plans | 60 | 75 | 662 | 685 |
| 17 | Resort pool deck | 64 | 80 | 839 | 590 |
| 18 | Container ship at port cranes | 104 | 130 | 989 | 647 |
| 19 | Doctor holding a phone | 58 | 72 | 1244 | 588 |

Put every square **behind** the headline in the layer list (select all squares, Cmd+[ until they sit under it).
Once placed, fill them with photos: Plugins, search "Unsplash", select all squares, run it.

## 4. Phone frame: 390 x 844
Press F, pick **iPhone 14** (390 x 844), name it `Hero / Phone`, fill `bg`.

| Layer | X | Y | W x H | Details |
|---|---|---|---|---|
| Wordmark | 20 | 20 | hug | same style |
| Start pill | right edge at 370 | 18 | hug x 32 | only this pill; the four links are hidden on phones |
| Headline | centred | centred | hug | Headline phone (26), centre at X 195, Y 422 |
| Bottom-left label | 20 | 804 | hug | "BUILT TO LAST" |
| Bottom-right label | right edge at 370 | 804 | hug | "SCROLL TO EXPLORE ↓" |

### The 15 photo squares (phone)
On a phone the squares are 65% of desktop width, and squares 4, 8, 12 and 16 from the desktop list are left out, so it isn't crowded. The numbers below keep the same 1 to 19 numbering.

| # | Photo idea | W | H | X | Y |
|---|---|---|---|---|---|
| 1 | Warehouse aisles | 62 | 78 | 16 | 69 |
| 2 | Young maize plants | 42 | 52 | 73 | 174 |
| 3 | Boat on a mountain lake | 36 | 46 | 113 | 40 |
| 5 | City street | 34 | 42 | 210 | 40 |
| 6 | Hotel pool at night | 44 | 55 | 239 | 189 |
| 7 | Server rack cabling | 57 | 72 | 273 | 62 |
| 9 | Engineer at a workstation | 44 | 55 | 14 | 347 |
| 10 | Code on a screen | 34 | 42 | 46 | 465 |
| 11 | Seedlings in pots | 46 | 57 | 300 | 331 |
| 13 | Analytics dashboard | 60 | 75 | 23 | 569 |
| 14 | Trowel in soil | 36 | 46 | 81 | 679 |
| 15 | Hands over a laptop | 31 | 39 | 126 | 572 |
| 17 | Resort pool deck | 42 | 52 | 213 | 570 |
| 18 | Container ship at port cranes | 68 | 85 | 239 | 638 |
| 19 | Doctor holding a phone | 38 | 47 | 317 | 566 |

## 5. Chapter frame: 1440 x 900
Press F, **Desktop**, name `Chapter 01 / Desktop`.

1. **Photo.** Rectangle at X 0, Y 0, 1440 x 900, fill an image (Unsplash plugin, search "container port").
2. **Gradient 1 (left dark).** Rectangle 1440 x 900 at 0,0. Fill: Linear gradient. Stops: 0% `text` at 55% opacity, 50% `text` at 15% opacity, 100% `text` at 0%. It runs left to right.
3. **Gradient 2 (top and bottom dark).** Rectangle 1440 x 900 at 0,0. Linear gradient, top to bottom (select the stop line, rotate with Shift held). Stops: 0% `text` at 30%, 50% `text` at 0%, 100% `text` at 45%.
4. **Top row.** Two labels in Label style, colour `bg`: "01 / 05" at X 32, Y 96, and "LOGISTICS & COLD STORAGE" at X 128, Y 96 (24 px gap after the first).
5. **Tag pill.** X 32, Y about 320. Auto layout: padding 12 left/right, 6 top/bottom, gap 8, fill `accent`, radius 999. Contents: a 6 x 6 circle filled `bg`, then "LOGISTICS" in Label style colour `bg`. Height about 28.
6. **Headline.** X 32, Y about 368 (20 px under the pill), **fixed width 576**, General Sans Medium 43 px, line height 104%, letter spacing -3%, colour `bg`. Text: "Live tracking, cold-room alerts and routes that keep goods moving and cold." It wraps to 3 lines, about 135 px tall.
7. **Button.** X 32, Y about 531 (28 px under the headline). Auto layout: padding left 6, right 16, top/bottom 6, gap 12, fill `bg`, radius 999. Contents: a 28 x 28 circle filled `text` with "↗" in `bg`, then "SEE THE LOGISTICS BUILDS" in Label style colour `text`. Height 40.
8. **Bottom-left label.** "SCROLL TO EXPLORE ↓", X 32, Y 860, Label, `bg` at 80% opacity.
9. **File card.** X 1168, Y 780, 240 x 96. Fill `bg`, radius 6, auto layout padding 8, gap 12. Left: "Blueprint 01" in General Sans Medium 15 above "READ THE PLAN ↗" in Label `text-soft`. Right: an 80 x 80 square, radius 2, fill `accent` (put a photo at 80% on it if you want).

The middle block (tag, headline, button) sits about 320 px from the top and is centred in the free space between the top row and the bottom row. If it looks off by a few pixels, trust your eye.

## 6. Chapter frame: phone 390 x 844
Same layers, with these changes: content width 350; left margin 20; top row Y 96; headline phone 27 px, line height 104%, width 350 (about 3 lines); block top about 357; no file card; "SCROLL TO EXPLORE ↓" at X 20, Y 804.

## 7. Check yourself
- Every colour uses a style, every text uses a style, and none shows "Mixed".
- Open Figma's Layers panel: the squares sit under the headline.
- Zoom out until both frames are visible: the desktop and phone look like the same page at two sizes.
- Change one thing you don't like. Note what and why in your brief.

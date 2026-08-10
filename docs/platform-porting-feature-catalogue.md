# Choreganizer Platform-Porting Feature Catalogue

This document is the functional source of truth for reproducing Choreganizer in another desktop, mobile, or native development environment. It describes behavior and interaction contracts, not the current HTML/CSS implementation.

Update this catalogue whenever user-visible behavior, stored state, navigation rules, or platform-specific interactions change.

Cross-platform implementation is the default. Unless a request explicitly says **mobile only** or **desktop only**, new features, interaction changes, visual rules, and bug fixes apply to both desktop and mobile environments. Platform-specific mechanics may differ where necessary, but shared behavior and state semantics must remain aligned.

## 1. Product Model

Choreganizer is a keyboard-first, nested task organizer with:

- User-created categories.
- Reserved aggregate views: **Due** and **Calendar**.
- Arbitrarily nested tasks.
- Separate task-card expansion, Doc visibility, and child-tree visibility states.
- Per-category theming, icon selection, tags, archives, focus memory, and cross-device category rail ordering.
- Strong arrow-key navigation across nearly every interface element.
- Desktop-first dense workflows plus purpose-built mobile controls.
- Local-first persistence, optional authenticated cloud synchronization, snapshots, and offline support.

## 2. Core Terminology

- **CR**: category rail.
- **ECR / CCR**: expanded / collapsed category rail.
- **Frame**: the background area occupied by an element or related control group, distinct from the interactive element itself.
- **FE / FT**: focused element / focused task.
- **ATTB**: add-task textbox at the top of the task deck.
- **STTB**: add-subtask textbox inside a task's child tree.
- **AIB**: archive indicator bar.
- **RIB**: reordering insertion bar.
- **EDTP**: end-datetime portion of the DTPW.
- **DTPW**: datetime picker widget containing datetime strings and calendar.
- **DTP**: datetime pill in the task pill row.
- **DTPT**: active datetime picker tab; the DTP transformed into the open DTPW handle.
- **TPW**: tag picker widget.
- **TP**: tag pill.
- **TPT**: active tag picker tab; the TP transformed into the open TPW handle.
- **Doc / Document:** the task's multiline inline document. A Doc contains an ordered mixture of plaintext and reusable inline-widget nodes. `notes` remains a legacy storage/DOM identifier during migration, not the canonical product term.
- **TM / Task menu:** inline task-menu system whose controls live in the expanded task's second row and whose selected widget is inserted into the task DOM, taking up layout space like DTPW. TM includes the tab/control itself plus the inserted widget area. Current TM members are Doc, DTPW, and TPW. State toggles such as pin and favorite are explicitly not TM members.
- **Widget frame**: the active task-menu member's body area inside an expanded task card. It renders in normal task-card flow up to the height that lets the whole task fit exactly inside the visible deck frame; additional content scroll is owned and projected by DSM (with native overflow behavior suppressed for mobile widget-origin gestures).
- **Closed task**: task card state where only the subject row is showing.
- **Open task**: task card state where the full metadata header and the active widget frame are showing.
- **Expanded task**: open task whose active widget frame is at its current maximum height for the deck frame.
- **Collapsed task**: open task whose active widget frame is at its current minimum height, such as one line for Doc or the widget-specific minimum for other TMMs.
- **TabMenu**: behavioral task-menu controller owned by an expanded task. It contains pinned state toggles, a TabMenuRail, and the task-local active member state.
- **TMM / TabMenuMember**: inherited behavioral unit for Doc, DTPW, and TPW. Each TMM owns one folder-shaped visual member: its own tab/header flap and its own widget body. Header and widget are distinct DOM children of the same member, but visually read as one physical file-folder element.
- **TMW / Task-menu widget**: composed widget surface owned by a TMM and mounted into that TMM's body slot. TMW owns common thematic background, sizing, static/edit mode styling, and keyboard-capture semantics, but Doc/DTPW/TPW inherit from TMM rather than from TMW directly.
- **SR / Subject Row**: the first row inside a task metadata header. SR owns checkbox lane, subject display/editor, collapsed IPRPT host, nest indicator, card chevron, and task context-menu button. It provides the shared alignment container for single-row height, vertical centering, subject overflow, collapsed-vs-expanded metadata placement, and edit-mode replacement behavior.
- **CM / Context menu:** overlay menu system anchored to a context-menu button. CMs do not take up task layout space; they float above the app and dismiss when focus/pointer leaves their menu family. Task menus, global menus, and category-title menus share the generic CM schema.
- **Task deck**: a category's root task list.
- **DSM / Deck State Machine**: canonical task-deck geometry system that projects a stored per-category timeline position into task travel, widget-frame height, widget scroll offset, and physical deck scroll position.
- **Top-rooted task**: open task whose owned top half-gap is held at the current top-frame threshold while DSM spends delta on widget scrolling or frame-height change.
- **CTPT**: legacy name for the mobile category-title/header block. It is now fixed and no longer behaves as a pull-tab.
- **Nest**: a task's direct subtask list.
- **Bucket**: either the active or archived section of one task deck/nest.
- **Task subject**: task title.
- **Task Doc:** multiline inline-document body containing plaintext and inline widgets.

Visual-state vocabulary:

- **Illuminate**: theme-color background with dark-gray text.
- **Highlight**: dark-gray background, light-gray/white text, and theme-color border.
- **Mute text**: muted-gray text indicating inactive or disabled state.
- **Accent text**: white text indicating active or enabled state.

Shared themed interactive-element states:

- **State 1, inactive and empty:** muted text, dark-gray background, and a thin slightly lighter-gray border.
- **State 2, inactive with active content:** retain State 1's dark-gray background and thin gray border, but change the text from muted gray to white. Keep content-state styling explicitly addressable so a muted theme-color background can be restored later without restructuring state logic.
- **State 3, actively editing/selected:** illuminate with category-theme-color background, dark-gray text, and no border.
- **State 4, navigation focus only:** retain State 1 or State 2 styling and add a white border. This state is primarily for desktop arrow navigation and must not imply active editing.
- Datetime pills are the reference implementation of all four states.
- Each task has an independent global-favorite flag represented by a five-point star in the left edge of the pill row, directly beneath the checkbox lane. Its inactive outline uses muted gray; its active filled silhouette always uses gold rather than category theme color. When the active favorite control has navigation focus, the gold filled star also receives a white outline. Favorite participates as the first control in pill-row keyboard navigation and toggles with the default `F` focused-task shortcut.
- The favorite star appears only while the task card is expanded, matching the pill-row surface it belongs to. Favorite toggles must preserve mobile horizontal camera geometry without a transient control-widget reset or jitter.
- Task subjects are editable elements and therefore use muted-gray text by default, even when the task card itself is focused. The subject turns white only when the subject element itself has edit-mode navigation focus or is actively being edited. Expanded mobile task subjects remain a single subject-row element; long subject text must horizontally overflow/scroll or truncate inside that row rather than wrapping above and below the metadata header.
- Subject and Doc use one shared content-editing engine for contenteditable configuration, caret/selection offsets, insertion replacement, serialization, and formatted static rendering. Subject selects single-line mode; Doc selects multiline inline-document mode and may contain plaintext plus registered inline-widget nodes. Subject retains horizontal overflow/drag scrolling, rejects line breaks, begins at the display-text left edge, and keeps the far-right theme-colored checkmark with no surrounding button surface. Subject edit state remains white text plus the native caret with no textbox border, fill, or underline. Enter, checkmark, or blur saves and Escape cancels. Initial subject activation preserves finger-up coordinates for caret placement, and an already-editing subject bypasses deferred activation so subsequent taps move the caret.
- `/` is the shared inline-insertion hook in Subject and Doc. The literal slash is inserted into the document and becomes the origin of an editor-owned command palette; it does not open the task CCM. Text after the slash filters the registered commands. Up/Down changes the active grid row, Enter selects it, and Escape dismisses while leaving typed text intact. The editor retains caret ownership, and selection replaces the slash/query range through the shared insertion/replacement path. A terminal `\\` escapes/closes serialized inline-widget instructions.
- The slash-command palette is laid out on the originating editor's monospace grid. Its top aligns with the slash's document line, every command occupies exactly one local line-height, and cursor/icon/label columns use measured character-cell widths. Background color provides separation from Doc content without freeform floating-menu padding.
- **Terminal-grid design direction:** every text-bearing component establishes a local grid from its monospace character width and line height. Labels, icons, controls, gaps, and row heights occupy explicit cells or line multiples; graphics decorate that grid rather than replacing it. CCM rows and their icon/label/submenu columns already use shared cell/line variables. Subject, TabMenu, task metadata, DTPW, and the remaining application surfaces require a later systematic migration. DSM outer movement and frame-height geometry remain continuous and are not quantized to the text grid.
- **Location shortcut inline widget:** Slash palette → shortcut serializes as `/ {shortcut name} [shortcut:#/category/task/subtask] \\`. The opening slash enters inline-widget syntax and the terminal backslash escapes/closes it. Rendering produces an inline theme-colored widget with a location-spawn control. Addresses use readable category and nested subject slugs. Opening one selects the category, opens the ancestor chain, and focuses the addressed task. The spawn control uses native sharing on mobile, downloads a Windows `.url` Internet Shortcut on desktop, and copies/shows the URL when those facilities are unavailable.
- Task edit mode is entered by pressing `Enter` on a focused task or focused TMH. From ordinary task focus, `Enter` immediately opens subject editing rather than stopping at a subject-focus-only intermediate state. From TMH focus, `Enter` engages that TMH's widget/editing surface: Doc enters document editing, datetime opens DTPW, and tags open TPW. TMHs have two non-toggle states: a front/static state and an edit state. Arrow navigation through the TMH ribbon immediately moves the front tab and renders that tab's widget in static state, with muted text and no widget-owned keyboard capture. Only pressing `Enter` on the front TMH promotes that widget into edit state, at which point arrows and keyboard input are owned by the widget until `Esc` exits task edit mode. TMR navigation is ratcheted rather than fully cyclical: pressing left from the Doc tab collapses the task, while pressing right from the rightmost TMH wraps back to Doc. `Esc` is the only key that exits task edit mode. Edit state is communicated through the active TMH and TMW static/edit styling. The task frame remains reserved for task focus, expansion, and reordering states. Escape does not independently dismiss inline task menus outside this edit-mode exit path.
- In task edit mode, arrows are scoped to the active editable surface. Subject editing uses text-editing boundaries, DTPW/TPW keep arrow navigation inside their widget internals, and Doc keeps caret/navigation behavior inside the document until edit mode is exited. Outside edit mode, left/right arrows cycle through TMHs and switch the rendered static widget without requiring Enter on each tab. State toggles such as pin and favorite are outside arrow navigation and are operated by hotkeys or direct pointer activation, not by the TMH ribbon.
- Task-deck movement is owned by DSM. Browser scroll position and widget scroll offsets are projection outputs from the canonical timeline rather than independent sources of geometry.
## 3. Stored Domain Model

### 3.1 Category

Each category stores:

- Sorting policy: mode (`custom`, `alphabetical`, or `datetime`) plus independently remembered alphabetical and datetime directions.

- `id`: stable unique ID.
- `name`: editable title.
- `color`: category/theme color.
- `icon`: icon key or `letter`.
- `localTags`: category-scoped tag definitions.
- `autoArchiveCompleted`: whether checking a task immediately archives it.
- `archiveOpen`: root archive visibility state.
- `tasks`: ordered root task array.

Reserved category IDs:

- `__due__`
- `__calendar__`

Reserved views are read-only aggregate views and must not expose category deletion or ordinary task reordering.

### 3.2 Task

Each task stores:

- `id`: stable unique ID.
- `title`: subject text.
- `dueDate`: start date in `YYYY-MM-DD`, or empty.
- `dueTime`: start time in `HH:mm`, or empty.
- `endDate`: end date in `YYYY-MM-DD`, or empty.
- `endTime`: end time in `HH:mm`, or empty.
- `notes`: legacy persisted field containing the primary Doc serialization. The product concept is `Doc`.
- `tags`: `{ local: string[], global: string[] }`.
- `pinned`: pinned ordering state.
- `completed`: checkbox state.
- `completedAt`: completion timestamp when completed.
- `archived`: whether task belongs to its parent's archive bucket.
- `archiveOpen`: visibility state of this task's own child archive.
- `subtasks`: ordered child task array.
- `createdAt`, `updatedAt`: mutation timestamps.

Local/device-specific task view state:

- `notesOpen`: legacy compatibility name for task card expanded/collapsed state.
- `notesFieldOpen`: legacy compatibility name for Doc visibility inside an expanded task.
- `childrenOpen`: nested task tree visible.
- `lastFocusedChildTaskId`: the most recently focused descendant inside this task's nest. It is local persistent view state, not shared domain state. When the nest is reopened through the nest indicator or equivalent child-tree visibility command, the app opens the ancestor path to that remembered descendant and auto-focuses it if it still exists.
- `lastEditedContent`: most recently edited task feature.
- `lastContentCaret`: remembered Doc caret position.

### 3.3 App and View State

Shared and local state includes:

- Active category ID.
- CR expanded/collapsed state.
- Per-category remembered focused task IDs.
- Current focused-element descriptor.
- Per-category ATTB drafts.
- Global tag definitions.
- User-remapped hotkeys.
- Calendar selected date.
- UI preferences: 12/24 hour time, title wrapping, nesting boundaries, UI scale, debug mode.
- Task-control visibility preferences.
- Sync metadata and tombstones, including `syncMeta.categoryOrder`, a mutation record updated whenever the CR category order changes. Cross-device sync uses the newest category-order record as the winning category order while still merging category contents by stable ID.

Focused-element types:

- `crControl`
- `category`
- `task`
- `subtaskInput`
- `taskInput`
- `archive`

## 4. Category Rail

### 4.1 Shared Structure

Top-to-bottom order is aligned between ECR and CCR:

1. Settings control.
2. Expand/collapse rail control.
3. Delineator.
4. Add-category control.
5. Due.
6. Calendar.
7. User categories.

Expanded and collapsed variants use the same tile/card geometry. Collapsing removes/truncates titles without vertically shifting items.

### 4.2 Visual Behavior

- Categories display selected color and icon.
- Available icons include letter fallback plus Choreganizer logo, person/torso, music, house, open book, pencil, apple, lightning bolt, thumbs-up, bag, cart, plane, briefcase, message, and others in `public/assets/icons/`.
- The focused category has a quiet white focus indicator.
- The selected category visually opens into the content pane on its right edge.
- CR fills available vertical space and scrolls without exposing a cluttering scrollbar.
- Settings and collapse controls visually match category tiles/cards.

### 4.3 Category Actions

- Add category:
  - ECR uses entered title.
  - Empty ECR title or CCR add creates `"new category"`.
  - Placeholder-created category title immediately enters editing.
  - Completing category-title entry focuses ATTB.
- Rename current category.
- Change category color.
- Change category icon.
- Delete category with confirmation.
- Archive checked tasks.
- Toggle auto-archive checked tasks.
- Open category title-row pilltabs for category sorting and category-specific preferences.
- Reorder user categories. Due and Calendar remain fixed above user categories. Desktop engagement: focus a category tile and press `M`; `ArrowUp`/`ArrowDown` move a drop caret through the vertical rail slots, `Ctrl+ArrowUp`/`Ctrl+ArrowDown` jump the caret to the first/last category slot, `Enter`/`Space` confirms, and `Escape` cancels. Mobile engagement: long-press a category tile; `ArrowLeft`/`ArrowRight` are the movement directions for the mobile-style horizontal widget. Both desktop and mobile show the same move widget with previous/next arrows, confirm checkmark, and cancel X; desktop shows up/down arrows and mobile shows left/right arrows. Keyboard movement briefly illuminates the corresponding widget arrow. Mobile-only category reordering uses the app accent/teal color for a narrow vertical drop caret approximately as tall as a category tile. The mobile rail gains a few pixels of temporary vertical breathing room while category move mode is active so the tile conveyor animation is not clipped. Every mobile caret move performs a horizontal buffered reveal against the ribbon's visible list window. Its left and right buffers each equal one complete category tile plus the inter-tile gap, allowing the user to see the adjacent tile on either side of the caret whenever content exists there. The reveal scrolls only the category list and also applies to the illuminated moving tile when the caret is in its original hidden-caret slot. `+CBF` is saved and forced completely hidden for the full reorder session; category pull gestures are disabled until commit/cancel, after which the saved pull-tab state is restored.
- Mobile-only category ribbon controls use one canonical 40px geometry with no compensating outer padding or negative margins. The mobile collapsed-state rule must explicitly reset the desktop collapsed CR's multi-row `category-stack` template to a single full-height row; relying on the lower-specificity base mobile stack leaves an empty inherited row below the controls. Mobile category tile wrappers are explicitly 29px high and flex-centered, removing the inherited 34px wrapper that top-aligned a 29px tile with unused space below. The expanded category menu resets those compact wrapper heights to automatic sizing. Horizontal category gaps are 8px. The dark horizontal tile rail, left add-category frame, and right control frame all own the full ribbon height and center their controls on the same vertical axis. Rail expand/collapse and a dedicated mobile global-menu trigger are 28px siblings with no gap in a fixed 64px right frame, leaving roughly 3px of outer breathing room on each side while retaining the compact center spacing. The mobile category-title-row CMB is shifted 8px right so its centerline matches the CR CMB; task-card CMB positions are unaffected. The desktop global-menu trigger is forcibly hidden on mobile by its unique ID so the higher-specificity desktop collapsed-state display rule cannot resurrect a duplicate. The right frame uses the content-pane background, never overlaps the tile rail, and has a quiet left border. The global ellipsis menu remains borderless. A gray bottom delimiter separates the CR from the content pane. Because shared context-menu styles are declared after responsive rail styles, any mobile dot-centering override must follow the shared rule (or have unambiguously greater specificity) so the cascade cannot restore desktop positioning. The chevron has no pressed/focused button surface: collapsed is neutral gray and expanded is theme-accent teal.
- Mobile-only add-category uses a horizontal left-side pull-tab rather than occupying the right-side control cluster. It defaults to fully visible on initial page load and only hides after the user initiates a left drag. The plus control lives in a fixed 36px overlay frame independent of the horizontally scrollable category list; opening or closing it never adds/removes list padding, changes the list's dimensions, or alters its scroll position. The list owns a permanent first flex spacer whose width plus the 8px inter-item gap reserves the frame width plus two pixels for an external tile focus outline. This spacer is scrollable content, is removed in the expanded vertical CR, and prevents Due from being covered when the plus is visible. The open frame reaches the sidebar's left edge, uses the content-pane background, and leaves no category pixels behind the plus. Pull tracking is attached to the shared ribbon/category-stack container rather than only the list beneath the overlay; therefore a drag beginning on the visible add-category frame reaches the same controller. The add-category frame disables native touch handling so its gesture stream reaches that controller; the right chevron/CMB frame remains excluded. Once movement is identified as horizontal, the ribbon controller owns category-list scrolling for the entire touch regardless of whether the frame began visible or hidden. It updates `scrollLeft` directly on every movement and prevents a mid-gesture native-to-manual ownership handoff, which otherwise produces spacer-width jumps. The 12px hide/show threshold is evaluated after applying each movement, so no part of the drag is swallowed solely by the frame transition. Any deliberate right-drag on the ribbon may reveal the plus immediately; it does not wait for native horizontal scrolling to reach the left limit. Gesture state tracks distance relative to the latest direction change, not only from the original touch point, so a first left movement followed by a right reversal can reveal the control in the same gesture. Dragging left snaps it fully hidden; continued movement in either direction remains tied to the category list without changing list geometry. Only fully open and fully hidden states are permissible, transitions are concise, and programmatic scrolling does not change its state. Opening the full category rail closes this add-category pull-tab. No separator remains in the former add-category control slot when the pull-tab is hidden.
- `titlePullEnabled` remains in persisted category data for backward compatibility but no longer changes mobile behavior. The category-title/header block is always fixed open.
- In the expanded mobile category menu, the add-category button tile is visually translated to the same 12px left inset as category tiles while its text input retains its existing aligned text position.
- Task reorder mode mirrors ordinary task-tree keyboard navigation against the task immediately below the move caret. `ArrowUp`/`ArrowDown` move the caret one visible slot; `Ctrl+ArrowUp`/`Ctrl+ArrowDown` jump to the first/last visible deck slot; unmodified `ArrowLeft`/`ArrowRight` collapse/expand the below-caret task or move toward its parent/child layer using normal task navigation semantics; `Shift+ArrowLeft`/`Shift+ArrowRight` move the caret toward parent/child layers; `Ctrl+ArrowLeft`/`Ctrl+ArrowRight` close/open the below-caret task's child nest visibility. Archive buckets remain excluded from reorder targets.
- Task movement is ID-canonical. Committing a move removes every existing occurrence of the moved task ID from the category tree before reinserting the single canonical task at the selected slot, and DOM-derived ordered ID lists are de-duplicated before rebuilding the target bucket. Stored task normalization also drops later duplicate IDs inside a category so stale duplicate render/sync artifacts cannot survive reload or cloud merge.
- The task deck's scroll container may contain a structural frame/spacer layer for pull-tab and short-deck behavior. Keyboard navigation, keyboard task reordering, drag-drop root context, and root archive-bar traversal must target the inner real task-items container, not the outer scroll container. Nested subtask lists remain direct task containers and should not be routed through the root-frame helper.
- Reordering visuals are shared by task and category moves. The actively moving item shows an external dotted white marquee/conveyor belt whose dash pattern moves around one continuous closed SVG rounded-rectangle stroke without rotating the item or border box. The rounded stroke uses the same corner-radius token as its host element on desktop and mobile. Task marquees sit just outside the task card surface border; category rail marquees sit just outside only the category swatch/tile border, not the full category row/card. Moving categories do not dim the entire row, so the white conveyor remains white. During category reordering, logical command focus may belong to the moving category, but the white category-selection border remains on `activeCategoryId`, whose content is displayed in the content pane. The moving tile suppresses that solid white border even when it is also active, leaving the conveyor visually unobstructed. Committing a category move returns focused-category visualization to `activeCategoryId`; the recently moved category does not retain a false white focus ring. If the move caret is in the item's original logical position, the RIB/drop caret is hidden and the active item illuminates instead. When the caret leaves that original slot, the active item de-illuminates and the RIB/drop caret returns. Duplicate no-op slots immediately before/after the moving item are treated as one logical original-position slot.
- Desktop task decks use vertical-only scrolling with a small internal outline gutter, so external reorder marquee borders are visible and the deck does not expose a horizontal scroll lane.

### 4.4 Category Focus and Return

- `Shift+R` jumps from the task pane to CR.
- Pressing `Shift+R` again returns to the task/nest position that was left.
- Selecting a task in another category clears that temporary return target.
- Each category separately remembers its most recently focused task and nest visibility state.
- `Ctrl+Left` / `Ctrl+Right` while CR-focused collapse/expand the rail.

## 5. Task Deck and Task Cards

### 5.1 Task Creation

- ATTB creates a root task.
- STTB creates a subtask under its parent.
- `Shift+A` focuses ATTB.
- `Shift+S` focuses the current task's STTB.
- Empty nests may still be opened to expose STTB.
- New tasks receive stable IDs and initialized task/view fields.

### 5.2 Card States

Task cards support three independent presentation states:

- Task card expanded/collapsed (`notesOpen`).
- Doc shown/hidden (`notesFieldOpen`, legacy compatibility name).
- Nested tree shown/hidden (`childrenOpen`).

Collapsed cards may summarize:

- First non-empty Doc line.
- Hidden-content ellipsis.
- Child count.
- Datetime.
- Tags.
- Pin state.

Expanded cards expose:

- Editable subject.
- Pill row.
- Doc editor.
- STTB and child tree when nest visibility is enabled.

### 5.3 Subject and Doc Editing

- Enter on a focused task enters expanded editing and initially focuses subject.
- Within expanded editing, up/down cycles subject, individual pills, and Doc.
- `Shift+T` focuses current category title.
- `Alt+S` focuses task subject.
- `Alt+P` focuses first pill.
- `Alt+C` focuses the task Doc.
- Enter saves subject/title edits.
- Escape cancels dialog edits or exits relevant editing context.
- Subject and Doc support the same serialized inline formatting and static renderer:
  - `*text*` renders bold.
  - `_text_` renders italic.
  - `[label](URL)` renders a safe clickable hyperlink. Only HTTP, HTTPS, and `mailto:` links become anchors.
- `Ctrl/Cmd+K` inserts a hyperlink at the selection/caret in either editor. Task CCM → Insert → Link uses the same insertion routine. Both open an app-owned URL-entry popover that preserves the originating editor and selection while it owns focus; confirm returns focus and inserts, while Escape/outside dismissal returns without mutation. Selected text becomes the label; without a selection, the normalized URL becomes the label. If no notes editor owns insertion context, the CCM action enters subject edit mode and inserts at the subject end.
- Doc preserves caret position and avoids layout bouncing during typing/focus.
- On desktop, deleting the final character or final word from the last Doc line preserves that now-empty line. Removing its preceding newline requires a separate backward-delete action.
- Tapping an expanded rendered Doc to begin editing places the caret at the text position nearest the tap instead of defaulting to the end.

### 5.4 Completion

- Every task has a checkbox.
- Space toggles the focused task checkbox.
- Holding space while navigating propagates the initial resulting checked state:
  - If the initial task becomes checked, traversed tasks become checked.
  - If the initial task becomes unchecked, traversed tasks become unchecked.
- Per-category auto-archive can immediately move checked tasks into archive.
- Timed-completion controls exist, but timed completion stacking is currently hard-disabled in logic. Treat it as dormant unless deliberately re-enabled.

### 5.5 Pinning, Tags, and Datetime Pills

- Pin is not part of custom tags or the tag picker. The active pin glyph appears in collapsed tasks as an IPRPT status pill, not as a standalone subject-row mark; inactive pins never appear in the collapsed subject row and focused tasks must not gain an inactive subject-row pin because that changes layout width. The interactive pin control lives at the first position of the expanded task pill-control row, immediately before Favorite.
- In the expanded task pill-control row, Pin is a bare glyph with no bounding box or background in either state. In the collapsed IPRPT, active Pin uses the compact inline status-pill treatment.
- Active pin is always visible in expanded tasks and appears in collapsed tasks only inside the IPRPT, fills the icon silhouette completely with category-theme color, and points tip-left.
- Inactive pin uses a sharp muted-gray silhouette outline, points tip-down, and is available from the expanded task pill-control row.
- Pin changes animate with a clean rotating snap between tip-down and tip-left states without bounce or overshoot; active fill uses a short fade/ramp to soften the transition into the category-theme silhouette.
- Unpinning a pinned task promotes it to the top of its current sibling deck's unpinned section, directly below any pinned siblings. Pinning/unpinning therefore acts as a quick push-to-top affordance within the task's current parent/nest.
- Task pills are individually focusable with left/right arrows.
- Enter on a focused pill opens its associated dialog.
- Delete on a focused pill clears it.
- Escape closes/cancels a pill dialog without saving.
- Enter saves dialog changes.
- Custom tags disappear when deleted.
- The generic datetime pill persists as a calendar icon after its datetime is cleared.
- Task-card datetime pills use a compact display:
  - Date order is day then lowercase abbreviated month.
  - The year is omitted when it matches the current year.
  - Twelve-hour times use compact lowercase period markers, such as `11a` or `11:30p`.
  - Exact-hour times omit both minutes and the `@` separator.
  - Start/end ranges use a visually bold `->` separator.
- Tags may be category-local or global.
- Tag editing uses the reusable inline pill-editor structure: activating a tag pill turns that pill into an illuminated open-tab handle and inserts a full-card-width editor row beneath the pill row.
- The tag editor divides its available task-card width into two equal columns for local and global tags. Each available tag is itself an editable split-pill row: a single rounded pill shell is divided by a vertical separator into a left checkbox segment and a right icon+label segment. The checkbox segment toggles whether the tag is attached to the task, has a larger transparent hitbox than the visible checkbox, and shows a real checkmark when selected. Clicking the icon+label segment opens the tag customization popover.
- Tag customization is a floating context-window version of CIPW, anchored to the tag pill rather than inserted into the tag picker layout. It has a tag-title textbox above the color/icon controls, autosaves title/color/icon changes, repositions with viewport changes, and follows standard context-window dismissal rules: clicking the parent pill toggles it, Escape/Enter close it, and focusing or pressing outside closes it.
- Future pill-associated editors should reuse the same open-tab handle, full-width inline editor row, and configurable inner grid structure.
- DTPT and TPT contain no trailing action glyphs. TP contains only the tag icon when it represents the tag menu; DTP never shows a closed-state clear `x`, and DTPT never shows a confirmation checkmark.
- DTPW, TPW, and Doc share the same common TM widget slot and do not paint their own horizontal frame borders. The metadata header owns the theme-color seam at the top of the content frame; DTPT/TPT/Doc-front tabs mask that seam at their own bottom edge so the selected tab appears open into the frame, while the rest of the seam remains visible across the task.
- The TMHR owns that seam entirely. Its rule paints above the ordinary widget surface but below the active TMH and the active TMH's one-pixel background mask, producing a clean break directly beneath the selected header without changing or involving widget-frame structure, dimensions, or DSM measurement.
- Inline tab widgets are mutually exclusive. Opening DTPW closes and commits TPW; opening TPW closes and commits DTPW. The newly selected tab owns the shared inline-widget row, and the displaced tab returns to its pill state without receiving restored navigation focus.
- Collapsed task layout has explicit policy pipework for subject-row pills. The current default is `datetime: always`, `tags: active`, with overlay pull-tab overflow strategy: collapsed tasks keep the subject in a single row, then render active datetime/tag summaries in a right-anchored pull-out frame that starts as a narrow hint beneath the control-widget area. Expanded task layout is unchanged.
- The three right-side task controls use one fixed-width subject-row cluster in both open and closed cards. Opening a card must not add a right inset or let the collapsed pill pull-tab change the cluster's anchor: the CMB remains at the same preferred near-border position in either state. The nest (`+x`) and card chevron controls use compact internal gaps so they sit closer to the CMB without moving its right-edge anchor.
- The card-state control is an icon-only three-value IWS ordered `down chevron / closed`, `up chevron / open`, and `diagonal expand arrows / maximized`. On desktop and mobile, a clean tap/click alternates only between closed and open; tapping while maximized restores the ordinary open state. Maximized is excluded from the tap cycle and is reached only by deliberately pulling/indexing the IWS to its maximize value. The trigger always displays the current state's icon. Its IWS preview does not mutate task geometry on every intermediate index; it commits once at settle, routing closed/open through the ordinary structural DSM rebase and maximized/restore through the full-window task-state pathway.
- Collapsed tasks must remain a single visual row; active pills, tags, notes, or metadata must not create an extra collapsed metadata row.
- Pill and standalone toggle focus rules are unified: defocused selectable pills use a thin grey border, selection-focused pills use a thin white border, and active editing/open-tab states use the illuminated/theme bridge treatment. Standalone state toggles such as pin/favorite avoid pill containers; their glyph/shape carries the focus/active state instead.
- Task edit mode has its own visual state distinct from task focus and expansion: task focus remains the medium theme card border, task expansion remains the quieter theme border, and edit mode adds an inner left accent stripe to show that arrow navigation is moving between fields inside the task.

### 5.6 Copy

`Ctrl+C` invokes context-sensitive copy:

- Focused task: copies subject and notes, separated by blank line(s), without a `"notes:"` label.
- Focused content section: copies its entire contents.
- Active text selection: copies only the selection.
- The copied visual region briefly flashes:
  - Whole task card for task copy.
  - Selected notes range for partial content copy.

### 5.7 Delete

- Task deletion warns when deleting notes/content or nested tasks.
- Deleting a task deletes its entire subtree and writes deletion tombstones.
- Focus falls to next sibling, then parent STTB, then root ATTB.

### 5.8 Deck State Machine (DSM)

#### Canonical state and projection

- DSM is the sole geometry controller for root task decks. Native `scrollTop`, individual widget `scrollTop` values, and rendered widget heights are outputs, not authoritative state.
- Every rendered task card in the visible nested tree participates in the same canonical DSM timeline, in document order. A parent task's owned height ends at the next visible descendant/sibling card rather than swallowing its complete descendant subtree. Consequently a subtask has its own widget-scroll, top-rooted collapse/expansion, and minimum-height travel segments, and arrow navigation resolves it directly on that timeline instead of applying a one-time physical-scroll fallback.
- Each category stores one nonnegative DSM timeline position as local view state. It survives rerender/reload and is excluded from cloud domain synchronization.
- The current task tree, widget measurements, visible deck thresholds, and stored timeline position are sufficient to reconstruct the complete deck geometry. Correct rendering must never depend on replaying previous wheel/touch ticks.
- Widget scroll state is keyed by task and widget context (individual notes section, datetime, tags, or add-member); it is not a transferable portion of category position. Before an active-widget change or another structural manipulation of a top-rooted task—opening or closing the card, changing child-tree visibility, or changing in-task widget structure—DSM saves the outgoing context and rebases canonical position to that task's rooted segment start. After rebuilding the model, it restores only the incoming context's saved scroll distance within that context's new widget-scroll segment. This preserves the metadata/subject-row threshold anchor and prevents scroll or collapse distance from the old model being reinterpreted as minimized deck travel. The rule and implementation are shared by desktop and mobile, and the correction is a canonical model transition rather than a post-render physical scroll adjustment.
- Every root task contributes consecutive distances to the timeline:
  1. Widget-content scroll distance while the widget frame is at maximum height.
  2. Linear widget-frame collapse distance from maximum to minimum height.
  3. Physical task travel at minimized owned height.
- Projection clamps the requested position and derives, for every root task:
  - Widget frame height.
  - Widget content scroll offset.
  - Minimized travel contribution.
  - Rooted-task identity.
  - Physical deck scroll position.
- Widget maximum height is the visible deck height minus that task's non-widget metadata height. Minimum height is widget-specific. During rooted collapse, widget content remains bottom-anchored so frame height and content offset change as one continuous projection rather than one visually catching up to the other.
- Tasks above the frame are minimized. Tasks below the frame are maximized.

#### Phase 1: top-rooted behavior (current implementation)

- Phase 1 has exactly one height-change root: the top-frame threshold.
- A task moving upward from below enters at maximum widget height and travels through the frame at maximum height. It never pre-collapses lower in the frame.
- When an open task reaches the top threshold, it becomes top-rooted. Its owned top half-gap stays aligned to that threshold.
- If the top-rooted widget has content-scroll capacity in the requested direction, widget content consumes gesture delta before any frame-height or deck-travel transaction.
- Once compatible widget scrolling is exhausted, further forward delta reduces widget-frame height linearly from maximum to minimum. The metadata header remains the stable leading section.
- Only after minimum widget height is reached may further forward delta move the task above the threshold and out of the frame.
- Reverse delta follows the exact inverse path: minimized tasks above the frame travel back to the threshold, expand linearly while top-rooted, and then continue through the frame at maximum height.
- The bottom timeline limit is the bottommost task's top-rooted/minimized state. The final task cannot be scrolled entirely above the top threshold.

#### Phase 2 contract (future; not implemented)

- Phase 2 retains all Phase 1 top-root behavior and adds a second linear height-change root at the bottom-frame threshold.
- A bottom-rooted task keeps its owned bottom half-gap aligned to the bottom threshold while widget height reduces or expands.
- This lets a task enter or exit the bottom of the frame with its bottom boundary intact instead of half-disappearing while still needing a height transition.
- Phase 1 must not approximate Phase 2 by pre-collapsing tasks lower in the frame. Until Phase 2 is implemented, tasks below the top-root zone remain maximized.

#### Desktop input and navigation

- Desktop wheel and trackpad deltas are normalized and applied directly to the DSM timeline.
- Widget scrolling, rooted height change, and minimized deck travel are ordered portions of the same geometric path; there is no separate native-scroll geometry pathway.
- Arrow navigation resolves its destination on the DSM timeline and passes through the same projector as manual scrolling.
- Arrow-driven movement uses a quick eased animation between canonical states for visual clarity. It must not jump the DOM to a target geometry or maintain a second navigation-only position model.
- New direct/manual input cancels an active navigation animation before applying its own delta.

#### Mobile fixed-header frame

- Mobile maximum widget height uses the root card surface's non-widget height rather than the height of its child tree. A fully expanded root card therefore fills the entire available visual deck frame regardless of its original bottom position or nested children.
- The mobile maximum-height calculation also reserves the root task item's owned top and bottom half-gaps outside the card surface. At maximum height, both half-gaps and the complete card bottom border remain visible inside the deck thresholds. Desktop sizing is unchanged.
- The complete mobile category-title/header block is permanently visible and occupies the top of the task region.
- The mobile top-root threshold is always the header block's bottom edge, matching desktop's use of a fixed deck-frame top.
- The header does not open, close, translate, or react to wheel, touch, glide, or timeline position.
- There is no CTPT reveal threshold, pull state, top buffer, leading runway, or header animation in DSM geometry.
- The task deck's structural spacer reserves the measured header height in document flow. DSM uses the same measured bottom edge as its fixed root threshold.
- The ordinary mobile deck has no fixed bottom padding. Bottom padding is added only for active keyboard accommodation or temporary deferred-collapse scroll-range compensation.

#### Mobile touch arbitration and glide

- Mobile touch handling has explicit, mutually exclusive owners: deferred deck selection/navigation, native widget controls/editors, horizontal calendar paging, and IWS.
- Mobile indent horizontal alignment state (IHAS)—the deck's horizontal camera offset that removes unused left nesting buffer—normally belongs to DSM's canonical top-rooted task. A focused task overrides that owner whenever any part of its own card surface intersects the visible deck stage. The focused task retains priority through partial entry and exit and releases it only after its card surface is completely outside the stage; ownership then returns to the canonical top-root task. Without a focused override, IHAS remains unchanged while the top-root task consumes widget scroll or changes frame height, and transfers at the minimized-travel boundary.
- A touch sequence cannot also be a selection/navigation gesture. Candidate task-subject, STTB, ATTB, input, and button activation suppresses pointer-down focus and is deferred until finger-up. Activation occurs only when both the maximum observed displacement and final down-to-up displacement remain below the shared tap threshold; this remains reliable if an intermediate move event is missed. `touchcancel` never activates it.
- The document-level delayed text-focus controller is subject to that same tap gate. It tracks pointer displacement from down through up and may focus STTB, ATTB, an inactive task title, or notes text targets only for a tap-classified sequence; pointer cancellation clears the pending focus target. An active contenteditable task title is excluded from deferred activation so native caret taps remain intact.
- Selecting another task releases any focused STTB textbox before applying task selection, so browser `:focus-within` and application focus state cannot disagree.
- Widget buttons, checkboxes, tap-toggles, and editable notes retain native tap/caret behavior; DSM does not cancel their initial touch. Once a vertical gesture inside the widget crosses the scroll threshold, DSM owns movement through the normal widget-scroll/frame/deck path.
- Calendar month paging is horizontal. Horizontal calendar displacement and preview animation belong to the calendar, leaving vertical calendar-origin movement available to DSM. Calendar dates use the same tap threshold as deck selection: displacement in either axis marks a scroll gesture and prevents the date beneath finger-up from being selected, including when calendar tap-toggle is active.
- Before horizontal month movement begins, both adjacent-month preview grids receive the live calendar grid's rendered height. Their five- or six-week row tracks therefore resolve against the destination frame immediately instead of entering with intrinsic square-like cells and compressing after arrival.
- An IWS trigger or overlay owns its complete pointer/touch gesture only while its parent editing context is active. ATTB/STTB enter IWS controls require the associated textbox to own focus; DTPW datetime-string IWS controls require DTPW edit mode. Otherwise the gesture remains available to DSM.
- On mobile, a tap anywhere in a static DTPW promotes it to edit mode only after the shared tap classifier accepts it. A checkbox or calendar tap-toggle also performs its intended action on that first tap. A datetime-string IWS only receives focus on that first tap and does not change value until a subsequent gesture in edit mode.
- Gestures initiated inside a widget pane are app-owned (`touch-action: none`) so native overflow scrolling cannot race DSM widget-height projection.
- While the finger remains in contact, delta uses the normal unrestricted DSM path. Widget content consumes compatible delta first; if it reaches its boundary during that same manual gesture, remaining and subsequent finger-driven delta may pass into rooted frame-height change and deck travel.
- Touch movement records smoothed velocity in timeline pixels per millisecond. Finger-up may launch a requestAnimationFrame glide through the same DSM delta/projector path.
- Glide tuning is centralized and customizable: minimum launch velocity, maximum launch velocity, velocity smoothing, distance multiplier, friction per frame, stop velocity, and maximum duration.
- A new touch or wheel input cancels the current glide.
- Inertia from a gesture that began inside a widget remains owned by that widget. Each glide tick is clamped to the remaining widget-scroll distance in its direction. When the widget boundary is reached, the boundary tick is applied and all remaining velocity is discarded.
- Widget-origin inertia must never spill into widget collapse, task travel, or deck movement. A new gesture is required to cross that transaction boundary.
- Ownership is latched from the gesture's starting timeline position and direction. A later gesture beginning with the widget already at its top or bottom scroll boundary is deck/frame-owned in that direction and therefore has ordinary inertial glide; it is not permanently suppressed merely because its finger-down occurred inside the widget DOM.
- If manual finger-held movement already crossed the widget boundary before finger-up, no residual release velocity transfers to the deck.

#### Debugging and bug-report contract

- `Alt+B` opens the local bug-report pathway. `DSM` is a first-class report affiliation.
- The bug-report dialog displays the version of the JavaScript currently running. The identical `appVersion` value is stored at the top level of every report, allowing stale cached clients to be distinguished from current diagnostics without consulting Settings.
- Layout-affiliated reports retain a rolling 32-frame subject-edit transition trace. Frames are recorded before edit mutation, after the contenteditable/checkmark DOM is installed, after focus/caret placement, after layout settles, before finish/restore, and after restore or rerender. Alt+B separately preserves the still-editing frame before the report dialog takes focus and triggers blur. Each frame records subpixel rectangles, offset/client/scroll dimensions, computed grid tracks, gaps, sizing, padding, margins, borders, alignment, line height, overflow and transform for the task, card, subject row, checkbox, subject line, title line, subject flow, title, save checkmark, right controls, TMHR, active TMH and widget frame, plus their vertical boundary deltas, active element, edit-mode state, DSM timeline position and physical deck scroll.
- `Alt+B` snapshots a focused notes-editing caret before the bug-report dialog moves focus. The report stores the caret's layout-viewport `x`/`y` rectangle, the notes element's viewport rectangle, task and note-section identity, collapsed-selection state, and containing widget scroll dimensions. These are raw screen-space diagnostics rather than content-relative caret offsets.
- Each caret snapshot also records the notes contenteditable's own `scrollLeft`, fractional `scrollTop`, scroll width/height, client width/height, and computed overflow modes. This inner scroll layer is distinct from the containing widget-slot scroll and is retained in every caret-bearing DSM frame.
- Caret geometry is embedded in every DSM frame. Document-level notes ownership recognizes the notes editor, rendered notes, and their shared content-editor surface. Each Up/Down `keydown` and `keyup` appends a full frame with source `caret-navigation-keypress` or `caret-navigation-keyrelease`; repeat and modifier state are included.
- While an Up/Down key lifecycle is active, all intervening or release-triggered widget-bound/layout projections are retained as `caret-navigation-layout` frames. Caret and deck behavior therefore share the same rolling 24-frame history rather than separate traces.
- Browser-native caret reveal may physically scroll the notes widget. While caret navigation owns the key lifecycle, the shared widget-slot scroll handler compares that physical `scrollTop` with DSM's projected value and inversely maps the physical value into the current task's canonical widget-scroll segment. It immediately reprojects with source `caret-navigation-scroll-reconcile` and persists the widget context. The target is clamped between `timelineStart` and `collapseStart`, so caret reveal cannot spill into frame collapse, minimized travel, or another task.
- The notes panel owns a shared 1px stable bottom inset. It contributes to both the static renderer's box and the editable surface's line-snapped height, keeping their geometry identical across edit-mode transitions while preventing Chromium's fractional inner `scrollTop` on the final caret line.
- On mobile, entering notes edit mode records the tapped caret before the native keyboard settles. Visual-viewport resize rebuilds DSM against the keyboard-reduced deck frame, then compares the caret bottom with a keyboard-safe viewport margin. Any occluded distance is applied as ordinary DSM timeline delta, preserving widget-scroll → frame-change → deck-travel transaction ordering rather than directly shifting DOM geometry.
- The debug system retains a rolling history of the latest 24 DSM projection/gesture ticks, satisfying the requirement to preserve approximately the last 20 frames of an in-progress failure.
- Each tick records at least phase, monotonic tick index, timestamp, input source, requested/stored timeline position, timeline maximum, delta, top/bottom thresholds, physical scroll position, rooted task identity, and per-task open state, timeline segment boundaries, projected geometry, widget dimensions, and widget scroll state.
- DSM also retains the latest 32 structural-transition events. Keyboard open/close routing records snapshots before mutation, after its shared structural rebase, immediately after render, and after the rebuilt projection. Structural rebase calls record acceptance or rejection, rejection reason, old/new positions, widget context, and the pending-rebase payload.
- Card-state IWS settle, legacy/direct structural activation, and left/right keyboard expansion call the same structural-rebase path before changing `notesOpen`. A top-rooted task is rebased to its rooted segment start so removed widget-scroll distance cannot be reinterpreted as minimized deck travel after collapse.
- A DSM-affiliated bug report includes the current phase, stored timeline position, a fresh report-time projected frame, the retained gesture frame series, structural-transition history, and any still-pending model rebase. The report must not substitute the last gesture tick for current state because structural changes can occur after the final gesture.
- `window.choreganizerDsmDebug()` exposes the current frame and rolling history for local inspection.

## 6. Nested Task Trees

- Tasks may nest recursively.
- Nest visibility is independent from task-card expansion.
- With **Respect nesting** enabled:
  - Up/down focus movement stays within the current root/nest lane.
  - Reordering stays within the current nesting boundary unless explicitly moved across it.
- With it disabled, navigation/reordering can traverse the complete visible tree.
- Child-tree expansion and task-card expansion have separate controls and state.
- Collapse-all closes expanded task cards and child trees.

## 7. Focus and Arrow Navigation

### 7.1 General Contract

Choreganizer uses a common conceptual `ArrowNavigableElement` abstraction. Native ports should reproduce this abstraction rather than writing unrelated key handlers per screen.

Navigable element families:

- Category controls.
- Category tiles/cards.
- ATTB and STTB.
- Task cards.
- Archive bars.
- Hotkey rows.
- Textbox-backed elements with caret-boundary exit rules.
- DTPW sections and fields.
- Category title-row controls.

Rows with multiple arrow-navigable controls define a **row default focus element**. When arrow navigation enters the row vertically, focus lands on that default element even if it is not first in the row's horizontal index. From there, left/right moves through row controls by visual order.

Current row defaults:

- ATTB row: textbox, not the enter-mode IWS.
- Category title row: active category title, not the color tile.

### 7.2 Vertical Navigation

- Up/down moves through the current navigation lane.
- ATTB is the first root-deck element.
- Root AIB follows active root tasks.
- STTB is the first element of an open child lane.
- Child AIB follows active children.
- Archive items are navigable when the archive is open.

Textbox rules:

- Up exits at the start boundary.
- Down exits at the end boundary.
- Special empty-active-root behavior always allows repeated `ATTB -> AIB -> ATTB -> AIB` cycling.
- `ArrowUp` from ATTB enters the category title row at its row default focus element, the active category title. `ArrowDown` from the category title row returns to ATTB.

### 7.3 Horizontal Navigation

- Left/right moves across relevant peer controls/pills.
- Modified left/right changes nesting layer or child-tree visibility depending on context.
- Left or Shift+Left can leave ATTB for CR.
- `Ctrl+Left` / `Ctrl+Right` on CR changes rail expansion.
- Archive bar Enter, Space, Left, or Right toggles archive visibility.
- Category title row horizontal order is color tile, active category title, Sorting pilltab, Preferences pilltab, and category context menu. The title is the row default focus element; the other controls sit in order relative to the title. Enter/Space activates the focused control.

### 7.4 Editing Guard

Global hotkeys must not activate while actively editing any text/content, except explicit dialog-specific overrides. Example: typing uppercase `A` while editing must not trigger `Shift+A`.

### 7.5 Collapse Scroll Preservation

- App-wide rule: when collapsing/removing an expanded element reduces the scrollable height enough that the current scroll position would hit the new bottom limit, grow temporary bottom scroll padding by exactly the missing range.
- Restore the pre-collapse scroll position after creating that reserve, so the visible deck does not jump merely because content below it disappeared.
- This applies to DTPW close, task-card collapse, notes-field collapse, child-nest collapse, and other height-reducing UI operations.
- Repeated open/close cycles near the bottom remain visually stationary. Temporary bottom reserve is consumed naturally when the user scrolls upward.

## 8. Archiving

### 8.1 Per-Bucket Archives

Every root deck and every task nest has its own archive bucket.

- AIB appears quietly at the bottom of a bucket when archived tasks exist.
- AIB is outside all reordering mechanics.
- Lowest RIB position is immediately above AIB.
- Enter, Space, Left, or Right on AIB toggles archive visibility.
- Visible archive tasks navigate like normal cards but remain non-reorderable.

### 8.2 Archive Focus Handoff

Focus stays in the source bucket when a task crosses the archive boundary:

- Archiving a focused active task moves focus to the next active sibling in that same bucket.
- Unarchiving a focused archived task moves focus to the next archived sibling in that same bucket.
- If no next sibling exists, use the nearest previous sibling.
- If an archive source bucket becomes empty, focus its remaining AIB when available, otherwise ATTB.
- If the active root bucket becomes empty, focus defaults to ATTB.
- Multiple consecutively archived tasks are skipped as one run.
- A task hidden because its archived parent disappeared is not a valid focus target.

### 8.3 Archive Commands

- `Ctrl+Shift+A`: archive all checked tasks in current category, respecting nests.
- Category menu button: archive checked tasks.
- Category menu toggle: auto-archive checked tasks, default off.
- Enabling auto-archive immediately runs the archive-checked-tasks command once, then continues automatically archiving newly checked tasks.
- While open, the category context menu and its title-row stacking layer render above all task cards, including cards participating in camera or structural transition animations.
- On mobile, the transformed pull-header parent is also elevated while the category context menu is open; elevating only descendants cannot escape the pull-header's stacking context.
- The category tile customizer uses the same elevated title-row and mobile pull-header stacking treatment so its color and icon controls render above the deck.

## 9. Reordering and Moving

### 9.1 Desktop

- Optional reorder handles.
- Drag-and-drop supports insertion between visible tasks.
- Nest dwell/target behavior can move a task into another task.
- Reordering respects nesting-boundary preference.
- Archived tasks and AIBs are excluded.

### 9.2 Keyboard

- `M` enters move mode for the focused item: tasks use task move mode, categories use category move mode.
- RIB indicates insertion target.
- Movement follows visible eligible positions.
- Archive bars and archive tasks are excluded.

### 9.3 Mobile

- No long-press drag workflow.
- Task context menu contains:
  - Copy.
  - Move.
  - Maximize/Restore.
  - Delete.
- Move opens a floating toolbar with:
  - Up/down position controls.
  - Checkmark confirm.
  - Red X cancel.
- RIB follows ordinary focus/scroll-follow behavior and does not force camera centering.
- Tasks may be expanded/collapsed while move mode is active.
- Only visible eligible tasks participate.

### 9.4 Task maximize

- The task CCM toggles `Maximize`/`Restore`. Its icon is a paired northeast/southwest expansion arrow.
- Maximize preserves the ordinary task hierarchy: the subject row, TMHR, and active widget remain their existing elements. The task shell fills the visual viewport; the widget frame receives the remaining height and continues to own widget-content scrolling.
- The task is simultaneously top- and bottom-rooted. Content shorter than the available widget frame leaves task-owned blank space at the bottom rather than shrinking the maximized task.
- The rest of the deck is inert and cannot receive pointer or keyboard focus. DSM freezes the category's canonical timeline position and performs no task travel, collapse, expansion, or cross-task navigation while maximized. Every vertical wheel, touch, or Up/Down navigation delta is consumed by the active widget frame, including delta received at either widget-scroll boundary.
- Maximizing a subtask keeps its otherwise-hidden ancestor chain non-inert solely as a containment path, then explicitly restores pointer ownership on the selected subtask. Hidden ancestor cards and sibling branches remain non-interactive. This prevents ancestor `inert`/`pointer-events` state from disabling the maximized descendant while retaining the same exact viewport top and bottom roots as a root task.
- Mobile hides the category ribbon and category title/header frame. Desktop hides the category sidebar and the category title frame, including ATTB, so the task occupies the entire window on both platforms.
- Restore removes the viewport shell and inert state, then reprojects the saved canonical timeline position and restores the pre-maximize focused element.

## 10. Datetime Picker Widget

- On mobile, the DTPW is an in-task element rather than a floating popup:
  - The complete pill row remains visible while open. The DTPW appears in its own row directly beneath the pills, expands the task card naturally, and moves notes/content below it.
  - The inline DTPW spans the complete task-card width rather than inheriting the pill row's left boundary.
  - The DTP is the DTPW's sole visible open/confirm handle. Tapping it opens the DTPW; tapping DTPT again while open confirms the current values and closes the DTPW.
  - While open, the datetime pill is illuminated and visually opens downward into the DTPW as DTPT. Tapping DTPT again confirms and closes the DTPW.
  - The open datetime tab handle uses a compact rectangle with rounded top corners rather than the closed pill's half-oval silhouette.
  - Opening the inline mobile DTPW keeps focus on DTP; it does not apply the desktop initial-focus highlight to the first start-date segment.
  - DTPT previews the current picker values in real time, using the same compact formatting that will appear after the DTPW closes.
  - The datetime pilltab/opening interaction does not run automatic deck reveal. The deck position remains governed by native scrolling.
  - Closing it does not reorient the deck.
  - It remains attached to that task while the user scrolls the deck and stays open until explicitly saved or cancelled.
  - Tapping calendar whitespace de-focuses the active IWS without closing the DTP.
  - Start and end datetime rows share compact horizontal tracks. The date/time `@` divider, end-arrow label, and end-row outer bounding box are omitted on mobile.
  - Each start/end date/time enable checkbox appears inside its respective string-section box.
  - DSE text color is controlled exclusively by its own checkbox: checked is bright white; unchecked is muted gray. Focus, calendar mode, and other parent/section states do not alter DSE text brightness.
  - AM/PM is visually flattened to match the other datetime string fields.
  - The child-count pill is hidden while the inline DTPW is open.
  - Calendar taps dismiss the active IWS without applying a calendar-focus highlight.
  - The end datetime row follows the calendar without a divider or reserved divider gap.
  - A 12 o'clock time shows a small moon beside `12 AM` and a small sun beside `12 PM`.
  - Start and end rows each provide a finger-tap calendar target button. The start target defaults on whenever the DTPW opens. The buttons are mutually exclusive press-state toggles: while one is pressed, calendar taps update that row's date; tapping it again or focusing anything else clears the target and returns calendar taps to their inert/IWS-dismiss behavior.
  - A vertical gesture on the calendar browses one month per gesture without changing the selected datetime: upward advances and downward returns to the previous month. Every visible first-of-month tile carries a small `Mon'YY` marker along its top edge without displacing the centered day number.
  - Month browsing is directly manipulated: the current calendar follows the drag while the adjacent month glides in as a live preview, then settles into place or returns smoothly if the gesture is insufficient.
  - The weekday-name ribbon remains pinned while month grids glide beneath it.
  - No DTPW control is added to the task's right-side control-widget row. Escape remains the explicit cancel-without-saving action.
  - Start and end DTPW rows each end with a reset button. Reset returns that row to today's date and the next whole system-clock hour, enabling its date/time values.
  - Active start/end calendar-tap targeting permits date-tile taps while untargeted calendar taps remain inert.
  - Calendar-tap target buttons sit at the far left of their respective start/end DSE rows.
  - Editing a start/end date DSE automatically arms that row's calendar-tap target; editing time does not. Calendar touch selection resolves the date tile beneath the release point and applies it before re-rendering the DSE model.
  - Mobile calendar interaction never receives or telegraphs a focus border; its left/right borders remain absent and its top/bottom borders remain quiet.
  - On mobile, the DTPW and calendar omit left/right borders and retain only top/bottom borders so the calendar can use the task card's full width.
  - Invalid end date and time sections use two independent, uninterrupted muted-gray strike lines; the muted-gray warning marker sits immediately after the end time section and before its calendar-tap target.
  - End date/time checkboxes remain independently operable. End date without start date, or end time without end date, receives invalid-end strike/warning treatment and is excluded from the saved task datetime until coherent. An end time with an enabled start date but no start time is valid; chronological validity falls back to comparing the dates.
  - The DTPW shell and calendar viewer use square corners.
- On mobile, datetime text segments are indexed selector surfaces rather than keyboard-editable text inputs:
  - Focusing or dragging a date/time segment never opens the software keyboard, shows a caret, or highlights text.
  - Pointer selection opens a reusable Indexed Wheel Selector (IWS) centered on the segment.
  - On mobile, DSE segments never paint an individual field-focus highlight, including during the brief focus transition before the IWS appears.
  - The active wheel remains visible while its datetime segment retains focus; selecting another segment replaces it with that segment's wheel.
  - The IWS has no border and is only wide enough for the longest value in its index, leaving adjacent datetime controls visible and tappable.
  - While an IWS is active, its entire visible wheel surface accepts tap-and-drag input, not only the underlying DSE.
  - IWS visibility follows gesture intent on mobile:
    - A clean first tap opens and pins the IWS until the user taps the open wheel again or focuses something else. The pinned session persists through any number of subsequent indexing drags and settlements, allowing repeated gestures without reacquiring the small DSE hitbox.
    - A clean second tap on the open IWS closes it.
    - A pinned-open IWS exclusively owns indexed-wheel input; other IWS hitboxes ignore opening and dragging gestures until the pinned wheel closes or loses focus.
    - A gesture that begins by dragging/indexing from a closed, unpinned IWS dismisses automatically after nearest-index settlement and releases the mobile-only DSE focus highlight.
    - Small finger jitter within the tap threshold does not convert a tap into a drag.
  - Desktop focus indication remains persistent.
  - IWS inertia decays quickly and nearest-index settlement is brief. Its upper/lower register bars are two-pixel theme-color extensions of the active DSE outline: they span the full IWS width and sit just inside the DSE section bounds so the lines appear contiguous.
  - While an IWS is active on mobile, the DSE section boundary is one uniform theme-color border with no secondary outline or box-shadow shading.
  - IWS gesture physics distinguish deliberate flicks from ordinary drags. Fast release velocity can carry the wheel through several indices with capped, smoothly decaying inertia; slow/direct dragging remains precise, and pausing before release dissipates momentum instead of launching the wheel.
  - While the end-date month IWS is moving, its DSE value updates without reflowing or changing the calendar viewer's active month. The calendar applies the settled end month only after IWS release/settlement, preventing row-count changes from shifting the active wheel anchor.
  - All IWS selectors are cyclic. Time values wrap `12 → 1`, `23 → 00`, and `55 → 00`; date day/month/year wheels also loop continuously.
  - Default/reset end datetime is one hour after the default start datetime. The end date rolls into the next day when that hour crosses midnight.
  - IWS and calendar drags own their gestures and never trigger application pull-to-refresh.
  - Minute selectors and all minute increment/decrement interactions move in five-minute steps.
  - DSE checkbox left padding matches its top/bottom breathing room; time-section boxes hug their final AM/PM field instead of consuming remaining row width.
  - If an enabled end datetime precedes the enabled start datetime, the preserved end value remains editable but is excluded from calendar/range rendering and the closed task pill. The end DSE pair is struck through and shows a warning marker until valid.
  - The IWS is a vertical wheel with smoothly fading upper/lower tails, restrained inertia, continuous value-opacity interpolation, and smooth nearest-index settlement.
  - Start/end day, month, year, hour, and minute segments use the same reusable IWS behavior.

### 10.1 Stored Semantics

- Start date and start time are independently enabled.
- End date and end time are independently enabled.
- End datetime is subordinate to start datetime.
- Closed task datetime pills compact valid same-day timed ranges into one date and a concise time span, such as `12 jun 1p-2p`, instead of repeating the date.
- Disabling start datetime:
  - Removes start/end datetime from the saved task.
  - Mutes and disables EDTP inside the open dialog.
  - Preserves current in-dialog values and both end checkbox states if start is re-enabled before closing.

### 10.2 Layout

Start and end rows share identical horizontal column tracks:

1. Date-enable checkbox.
2. Row label slot.
3. `DD Mon YY` date string.
4. `@`.
5. Time-enable checkbox.
6. Time string.
7. Top row only: cancel X.

EDTP row label is `->|` / right-arrow-to-pipe.

### 10.3 Actions and Save Behavior

- Top-right X cancels all DTP changes.
- There is no checkmark/confirm button.
- Enter saves.
- Clicking outside saves.
- Escape cancels.
- Editing any time field automatically enables that row's time checkbox.
- Editing end date/time automatically enables end datetime.
- Enabling a time checkbox automatically enables its associated date checkbox because a time cannot exist without a date.
- Enabling end time also enables end datetime and, when necessary, start datetime.

### 10.4 Keyboard Navigation

Date string:

- Order: day, month, year.
- Left/right moves fields.
- Up/down increments/decrements values.
- Date-enable checkbox is excluded from Tab navigation.
- Left from the first date field reaches the date-enable checkbox.
- Right from the last date field reaches the time-enable checkbox.
- Space from anywhere in the date string toggles its date-enable checkbox and is never inserted as text.

Time string:

- Time-enable checkbox is excluded from Tab navigation.
- Arrow order is date string, time checkbox, then hour/minute/AM-PM.
- Left from the first time field reaches the time-enable checkbox.
- Right from the time-enable checkbox reaches the first time field.
- Up/down changes hour/AM-PM.
- Minute up/down changes by 5.
- Ctrl+up/down changes minute by 1.
- Space from anywhere in the time string toggles its time-enable checkbox.

Tab cycle:

- Order: start date string, start time string, end date string, end time string.
- Shared calendar and all date/time checkboxes are excluded from Tab navigation.
- EDTP fields are removed from the tab cycle while end datetime is disabled.

### 10.5 Shared Calendar

- One calendar edits either start or end date based on focus mode.
- Arrow keys move spreadsheet-style: left/right one day, up/down one week.
- Selected date always has a solid theme-color border.
- Unfocused calendar, including selection/range indicators, is muted.
- Today uses normal date-text color plus a dotted inner border.
- When today is also selected, show both solid selection perimeter and dotted inner today indicator.
- Enabled start-to-end date ranges show a lightly filled, sharp-corner polygon.
- Range perimeter is neighbor-aware:
  - Shared horizontal and vertical borders are removed.
  - Only edges facing outside the range are drawn.
  - The outline reads as one continuous line around the complete range.

## 11. Due and Calendar Reserved Views

### Due

- Aggregates non-archived tasks with due dates across categories.
- Sorts by due timestamp, with no-time tasks treated as end-of-day.
- Groups into Up next, Today, and Next week.
- Uses source category styling.

### Calendar

- Month-based calendar with soft-line day cells.
- Selected date has a detail/task panel.
- Top datetime display mirrors DTP date style.
- Current selected day shows current time when it is today.

## 12. Find

- `Ctrl+F` opens Find unless a dialog-specific override applies.
- Search text persists after closing and is selected on reopen.
- The top element-type row contains Categories, Subjects, Content, and Tags. These controls are section-jump headers, not filters.
- Element-type controls are left-label/right-count controls: label text is left-aligned and a right-aligned count shows the number of hits in that section.
- The hit frame shows all matching results grouped by element type in fixed section order. Each section has a quiet small-text divider with a horizontal rule and count, followed by that section's result cards.
- Each individual occurrence of the search string creates its own result card. If one notes field contains the string five times, the Content section shows five distinct result cards for that task. Each result card visually highlights the occurrence represented by that card within the displayed hit text.
- Find has a unique focus model: the search textbox keeps permanent DOM focus so typing, deletion, and left/right caret movement always edit the search string. Hit focus is an internal visual selection state. When at least one result exists, the first hit becomes the active hit automatically; pressing Enter from the textbox confirms that active hit without requiring ArrowDown first.
- Clicking a top element-type control or an in-frame section divider jumps focus to the first result in that section when available.
- Up/down arrows move internal hit focus through candidates without moving DOM focus out of the search textbox. Normal left/right arrows move the search caret. Alt+Left/Alt+Right cycle through populated element sections. Focusing a new section scrolls that section's first hit to the top of the find-results frame.
- Confirming a result by click/tap/Enter closes Find and draws focus to the found item in its task deck. Category results navigate to the category normally. Subject results focus the task without expanding the card. Content results expand the task, enter content edit mode, and select the matched text in notes. Tag results expand and focus the task without opening the tag picker.
- Content-result navigation expands the destination task, enters content edit mode, and selects the matched notes text. It does not run a separate task-deck reveal pathway.
- Shift+Enter remains available for future result-specific alternate actions, but the default confirmation semantics above are authoritative.

## 13. Hotkey Configuration

- `Ctrl+,` opens the hotkey window.
- Window is scrollable and arrow navigable.
- Search bar filters visible actions.
- While open, `Ctrl+F` focuses hotkey search instead of global Find.
- Hotkeys can be remapped.
- Current default actions:
  - `Ctrl+F`: Find.
  - `Ctrl+,`: Open hotkeys.
  - `Ctrl+C`: Copy focused element.
  - `M`: Move focused item.
  - `P`: Pin focused task.
  - `Ctrl+Shift+A`: Archive completed tasks.
  - `Alt+D`: Open DTPW for the focused task.
  - `Alt+T`: Open TPW for the focused task.
  - `Shift+C`: Focus add category.
  - `Shift+R`: Focus CR / return from CR.
  - `Shift+A`: Focus ATTB.
  - `Shift+S`: Focus current STTB.
  - `Shift+T`: Focus category title.
  - `Alt+S`: Focus task subject.
  - `Alt+P`: Focus pill row.
  - `Alt+C`: Focus content editor.

## 14. Mobile-Specific Behavior

- CR uses a compact mobile presentation with add-category and expand/collapse controls.
- Task cards have top-right mobile controls:
  - Nest visibility toggle.
  - Card expand/collapse chevron.
  - Three-dot task context menu.
- Tapping the already-open three-dot trigger closes its menu.
- The mobile Nest Indicator Pill (NIP) replaces the former nest expand/collapse glyph and remains enabled for empty nests so it can reveal STTB.
- NIP has three states aligned with the shared themed-element language: empty and closed shows muted `+0`; populated and closed shows accented `+x` with no background change; open is illuminated with a category-theme background and dark text. Its boundary uses the same compact pill shape as task metadata pills.
- Mobile task nesting uses a compact indent of roughly half the desktop nesting offset.
- Tapping a task selects it but does not expand/collapse it; the mobile card chevron exclusively controls card expansion.
- Focusing a task in a different nesting tier triggers mobile horizontal reorientation (HR); focusing the same task or another task in the same tier does not.
- HR uses a fixed right boundary:
  - No deck content may extend beyond the right side of the view.
  - Right-justified control widgets remain stationary relative to the right edge throughout HR.
  - The focused task's left boundary expands to the left edge of the view.
  - Parent and child task left boundaries retain their structural 20px-per-tier offsets relative to the focused task; parent left edges are clipped by the view as necessary.
  - Left-bound content, including checkbox, title, pill row, hidden-child count, and notes, travels with its task's left boundary.
  - Task left edges and widths animate together so the left side appears to slide while the right side remains immobile.
- Manual horizontal task-deck scrolling is disabled.
- The datetime pill is always the leftmost pill in a task's pill row.
- Collapsed tasks do not show a separate `...` pill merely to indicate that notes content exists.
- Child count is represented only by the mobile NIP in the right-side control-widget row; no duplicate `+x` pill appears in the task content/pill row.
- Collapsed-card metadata pills occupy their own full-width grid row, matching expanded-card pill placement instead of inheriting the title row's right-side control-widget reservation.
- Every visible task card and STTB shares the selected task's right-edge coordinate:
  - Ancestor cards extend left beyond the pane and have their left edges clipped.
  - Deeper descendant cards become narrower.
- Changing the selected task recalculates every visible task/STTB width and camera offset.
- Editing or focusing notes inside the already selected task must not recalculate the horizontal nesting camera; per-character content edits cannot produce horizontal deck movement.
- Nest expansion/collapse and task-card expansion/collapse on the already-focused task are structural renders, not camera-navigation events. They synchronously establish selected-depth widths before paint and cancel any queued smooth camera alignment. This avoids collapse jitter and prevents surrounding controls from animating away from and back to unchanged screen positions.
- Activating either expansion/collapse control on an unfocused task also selects that task. The requested structural layout change appears immediately. The newly rendered deck is positioned visually at the previous camera offset and transitions as one surface to the newly selected depth, so selection, camera movement, and expansion/collapse appear simultaneous even when collapse removes the previously focused task.
- HR is a fixed-right-edge geometry animation, not a smooth horizontal-scroll animation plus a separate control-widget correction. Each task's left position and width animate as one shape, naturally keeping its right edge and controls still.
- Select-and-toggle structural HR uses the same fixed-right-edge geometry model after rendering the requested structure.
- HR geometry is recalculated after inline widget open/close renders even when the horizontal camera target does not change. Do not skip width recalculation merely because `scrollLeft` is already at the desired value; nested task surfaces and STTBs must retain the widened-parent/trimmed-child geometry immediately after DTPW/TPW state changes.
- Smooth focus changes within the current nesting tier are camera no-ops performed before any task-width mutation, so focusing the same task or a same-tier task cannot briefly expand and reconstrain the whole deck.
- Mobile pointer-down on the three right-side control widgets suppresses native browser focus-scroll. Their click action owns any required focus-depth camera movement so the browser cannot perform an abrupt horizontal reveal before the app glide begins.
- The complete mobile category header block, including the category title, any visible control strip, and ATTB, stays fixed and fully visible above the task deck.
  - It has no pull-tab states and does not react to task-deck gestures.
  - The deck's structural spacer reserves the measured header height, and the DSM top-root threshold is the header block's bottom edge.
  - The header has no quiet horizontal delineators above or below ATTB; its bottom breathing room is included in its measured height.
  - The scroll container owns an invisible inner deck frame. It expands naturally as task content grows and provides short-deck runway without becoming a second source of scroll truth beside DSM.
  - When the user drags beyond an unavailable scroll edge, including short decks with no scroll range, the deck shows a small elastic vertical bounce as feedback and then settles back. Elastic distance is measured only from the moment the scroll edge is reached, not from the beginning of the gesture, so reaching the top/bottom after a long normal scroll cannot suddenly inherit that whole drag distance and jump.
- On-screen keyboard/visual viewport changes add enough scroll buffer to keep focused bottom-deck editors accessible.
- Long mobile notes editors use caret-mode buffered scroll reveal rather than attempting to reveal the entire oversized task card; visual-viewport reveal requests are coalesced so browser caret accommodation and application scrolling do not fight or shudder.
- While editing near the end of mobile notes, each content-height change preserves enough bottom buffer to show the complete active line and the task-card bottom edge.
- Opening the mobile task context menu while notes are being edited keeps the notes contenteditable, keyboard focus, collapsed selection/caret offset, and current DOM selection active. The CMB first synchronizes notes content and the stored task/section caret without blurring or rerendering the editor. Pointer-down inside the task menu and its submenus prevents native focus transfer while click actions still execute, so the first tap opens a stable menu and future Insert actions retain the exact insertion context. The menu suppresses stale notes-caret reveal and positions from its fixed trigger without repeatedly mutating deck scroll.
- Context-menu cascades inherit their preferred left/right direction from the side of the viewport containing the menu that generated them, reversing only when that side lacks room. On touch, submenu branches are opened by the accepted tap only; synthetic `pointerover` and focus transitions must not pre-open a branch and cause the same tap to immediately toggle it closed.
- The mobile global-menu Settings cascade exposes **Report bug**. It opens the same bug-report dialog and serializes the same current frame plus rolling DSM/caret/layout histories as desktop `Alt+B`; mobile reporting is not a reduced snapshot pathway.
- Mobile add-task submission from ATTB or STTB clears stale task edit-mode and suppresses old notes-caret reveal before render, so phone-keyboard Enter cannot restore focus into a previously edited notes field instead of creating the task.
- Mobile ATTB/STTB enter-mode IWS dismissal must restore focus to the associated textbox instead of blurring the enter-mode button. Blurring after an enter-mode index change can let the browser restore focus to an old notes editor and trigger stale caret reveal or deck-scroll compensation.
- On mobile, visible notes fields are inert unless the user has explicitly opened that notes editor or task edit mode is actively focused on content. Expanded but idle notes must not remain live `contenteditable` targets, because mobile browsers can restore keyboard focus to them after unrelated controls such as the ATTB enter-mode IWS. ATTB/STTB focus and task submission neutralize all idle notes editors before any render or scroll-buffer action.
- Notes height measurement occurs off-layout so editing long notes does not temporarily collapse and regrow the live task card.
- Pull-to-refresh displays animated Choreganizer logo and reloads after threshold.
- Pull-to-refresh can begin only when the deck is at its true top position. Text editing surfaces never initiate pull-to-refresh.

## 15. Settings and Utility Features

Settings menu is scrollable and includes:

- Sign in / sign out.
- 12/24-hour time.
- Task-title wrapping.
- Respect nesting boundaries.
- UI debug mode and per-element debug outlines. Debug targets include task card internals, the task-card dimensions panel, the fixed mobile category-title/header frame (`CTPT frame`, retained as a legacy debug label), the invisible inner task-deck geometry frame (`Deck frame`), and the mobile scroll-container header reservation (`Deck top spacer`) used for short-deck diagnostics. The task-card dimensions panel defaults off; their enabled/disabled state is cached with the rest of debug element state.
- Hotkey configuration.
- UI scale from 80% to 160%, step 5%.
- Local snapshot export/import.
- Version display.

Other utility behavior:

- Settings and hotkey windows must remain scrollable when content exceeds viewport.
- Trackpad scrolling is dampened separately from indexed mouse-wheel scrolling.
- Offline app shell is cached by service worker.
- Startup/cloud-sync reconciliation must not replace focused editing UI. While any input, content editor, inline editor, picker, or dialog is active, retain only the newest pending cloud UI mutation and apply it after editing focus is released.
- Startup/cloud-sync reconciliation and delayed cloud-save transaction results must preserve the current local view state at the moment the synced domain state is actually applied. Do not restore focus, active category, task expansion, child-tree expansion, or drafts from a view snapshot captured before an async cloud read/write finished.

## 16. Persistence, Backup, and Sync

### Local

- Entire prepared state is stored locally.
- Legacy task-only state is migrated.
- Per-category ATTB drafts survive category switches/reloads.
- Local/dev builds seed a local-only **Feature Manifest** category from this catalogue when opened through `file:`, `localhost`, `127.0.0.1`, or a private LAN emulator host. The seeded category uses the normal category/task/TabMenuMember model so the app starts with nested realistic test data, but it is excluded from cloud sync and rebuilt in place on each local/dev startup rather than duplicated.
- The local Feature Manifest category includes a **Local bug reports** task. This task is regenerated from local browser-state bug metadata and lists each marked bug snapshot by generated code, description, affiliation, and timestamp. The underlying bug report JSON lives in the local diagnostics sink when that sink is running; the manifest ledger is an in-app index for navigation and recall.
- Local snapshots use:
  - Format: `choreganizer.snapshot`
  - Current format version: `1`
  - JSON import/export.

### Cloud

- Optional Firebase authentication.
- Full shared snapshot mirrors to Firestore at `users/{uid}/app/state`.
- Local-only view state is excluded from cloud projection.
- Task/category deletion uses tombstones.
- Tombstones retained for 90 days.
- Content edits have separate mutation records to reduce note conflicts.
- Category metadata edits, including name, color, icon, local tag definitions, and category settings, update a category-level `updatedAt`; category shell merges choose the newer category metadata by that timestamp so stale device snapshots cannot revert icons/colors/names.
- Cloud load and save paths always merge local state with the current cloud document before trusting or writing a snapshot. Revision markers are not sufficient to skip merge, because a device can hold a current revision marker while its local snapshot is stale.
- Local domain mutations made while startup cloud load/listeners are still settling are protected until acknowledged by a successful local cloud write or an own-device cloud snapshot. Any incoming cloud state during that window must merge with the local state and re-save the merged result rather than directly replacing local task/category data. This prevents early checkbox/task edits from reverting a few seconds after refresh.
- Cloud-save acknowledgements are mutation-watermarked. If a local task/category mutation happens while an older save transaction is in flight, that older transaction may acknowledge only the mutations it actually included, must merge its returned state with the current live local state before rendering, and must immediately schedule a follow-up save for the newer mutation. This prevents new tasks and checkbox state changes from disappearing when edits occur during sync latency.
- See `docs/sync-architecture.md` for migration direction.

## 17. Visual and Interaction Principles

- Dense, quiet, work-focused interface.
- Category theme color is used for focus, selected state, range outlines, and category identity.
- Focus must never resize or nudge cards.
- Scrollbars should not visually clutter core panes.
- Task-deck movement uses the canonical DSM timeline and projection. Focused elements do not install a separate automatic buffered-reveal or navigation-only geometry layer.
- Intra-task TMM swaps, widget edit/static transitions, and widget-internal interactions do not install independent task-deck reveal math.
- Mobile horizontal-camera updates must not write to the shared task-deck scroll container during desktop focus changes; desktop vertical focus-follow remains independent.
- Desktop and mobile controls may differ, but data/state transitions must remain equivalent.
- Icons use the repository's basic SVG icon language.
- Dialogs and popovers cancel on Escape.
- Text must never overlap controls or escape containers.

## 18. Porting Architecture Recommendations

Implement these reusable abstractions in each target:

1. **Repository / state service**
   - Category/task CRUD.
   - Tree mutation and movement.
   - Archive transitions.
   - Shared/local state projection.
   - Tombstones and merge metadata.

2. **Tree/bucket service**
   - Find task and parent.
   - Resolve sibling bucket.
   - Flatten visible tree.
   - Active/archive partition.
   - Focus fallback after mutations.

3. **Focus/navigation engine**
   - Typed focused-element descriptor.
   - Navigation lanes.
   - Text-boundary exits.
   - Nest-respecting/global traversal modes.
   - Dialog-local navigation scopes.

4. **Command/hotkey layer**
   - Remappable commands.
   - Editing guards.
   - Platform-specific key equivalents.
   - Context-sensitive copy and move commands.

5. **Platform presentation layer**
   - Shared behavior/state.
   - Desktop drag and compact CR.
   - Mobile context menu, move toolbar, viewport/keyboard accommodation.

6. **Datetime/range controller**
   - Independent enable states.
   - Shared start/end calendar mode.
   - Range validation and neighbor-aware perimeter rendering.

## 19. Minimum Cross-Platform Parity Checklist

A port is not behaviorally complete until these scenarios pass:

- Create, rename, recolor, re-icon, switch, and delete categories.
- ECR/CCR items retain identical vertical alignment.
- Create root tasks and arbitrary nested subtasks.
- Independently toggle card, notes-field, and child-tree visibility.
- Arrow navigate CR, ATTB, tasks, STTBs, pills, archives, dialogs, hotkeys, and find results.
- `Shift+R` round-trip preserves the task-tree return point.
- Editing guards prevent global shortcuts from firing during text entry.
- Hold-space propagation works for both checking and unchecking.
- Archive/unarchive focus remains in its source bucket.
- Archived-only category repeatedly cycles `ATTB <-> AIB`.
- Archives are excluded from every reorder mode.
- Desktop and mobile move modes preserve nests and visible-only eligibility.
- Copy behavior and visual flash match task/content/selection context.
- DTP start/end checkboxes, time checkboxes, tab cycle, shared calendar, and cancel/save behavior work.
- Desktop DTP indexed wheels invert vertical arrow direction relative to mobile; Enter closes an open wheel before a subsequent Enter commits the picker.
- Category title editors yield horizontal space to title-row pilltabs and context controls; mobile category titles use a compact type scale and tightly grouped title controls.
- On mobile, tapping the subject of an unfocused task only focuses the task. Subject editing may begin only from a subsequent subject tap while that task already owns focus.
- A collapsed task remains one row. Every active datetime, status, or tag pill is summarized in the right-side inline tag pull-tab overlay rather than inserted as a fixed-width subject-flow element. The fully retracted tab has its own reserved home slot; once pulled out, the subject text can continue underneath the overlay and is visually hidden by the opaque frame. No ellipsis is added for this coverage state. The pulltab has pill-like rounded caps, with a soft gray delimiter at the midpoint of the right cap to show tab depth relative to the UI. Collapsed pills share the control-row height and vertical center.
- An inline picker opened from a collapsed subject-row pilltab right-aligns its initial expansion to that pilltab and expands left before using space to the right. It occupies the immediately following task-grid row rather than leaving an empty pill-row track. Expanded and collapsed inline widgets retain only a tight two-pixel tab gap, covered by the pilltab's short theme-color bridge. Mobile preserves full-card picker width.
- Mobile datetime rows reserve dedicated columns for tap and reset controls so DSE content can shrink without rendering beneath either control.
- Each category owns a `newTaskPosition` preference (`beginning` or `end`, default `beginning`). It controls insertion into the root deck and every nested task deck while preserving the underlying custom-order state beneath active sorting.
- Compact datetime labels never use an `@` separator. Exact-hour 24-hour times use an `h` suffix (`17h`); non-exact times retain colon notation (`17:05`).
- The reusable color/icon picker widget (CIPW) has distinct color and icon sections separated by a quiet line. Both use equal-size four-column tiles, one continuous spreadsheet-style arrow-navigation index, white focus outlines, Space selection, a white checkmark on the selected color, and selected-color illumination on the selected icon.
- While CIPW is open it owns all arrow keys ahead of base-pane navigation. Space selects the focused tile; Enter opens from an associated category tile/tag entry and closes an open CIPW; Escape or an outside pointer press closes it.
- CIPW navigation follows real four-column grid geometry: vertical movement preserves columns within and between color/icon sections. The color section always ends on a complete four-tile row; neutral add-color tiles fill unused cells. There is always at least one neutral `+` add-color tile and never more than one row of add-color tiles.
- Neutral add-color tiles open an attached custom color gradient widget (CGW). Right-clicking a color tile on desktop, or long-pressing it on mobile, opens the same CGW for editing or clearing that tile. The CGW descends from the tile that opened it; tapping that parent tile again confirm-dismisses it. Pointer-up or gesture-release inside a context-attached widget must not dismiss it. Context-attached widgets persist until their parent is confirm-tapped, Escape/Enter closes the owning widget where supported, or focus changes outside the widget family.
- The CGW uses a browser-native-inspired square gradient with a loupe-style coordinate indicator whose border previews the centered color. The visible gradient and selector math must match. A footer tile previews the active custom color, or dark gray with a dotted border when no color is assigned, next to a clear button. Confirmed custom colors are appended to the synchronized custom palette and applied. Editing an existing custom color replaces that palette entry. Clearing an existing custom color and closing without choosing a replacement removes that palette entry and compacts subsequent colors upward; clearing a preset only clears the associated category/tag override where possible, with category colors falling back to the default accent.
- Local and global tag definitions persist both color and icon (`tag` is the migration default). Tag-menu entries expose CIPW customization controls; task tag pills do not. Rendered tag pills inherit the definition color and show a compact icon before the label.
- Deployed core runtime assets (`app.js`, `styles.css`, and `assets/icons.css`) use network-first service-worker retrieval with cached fallback, preventing an older cached runtime from surviving a corrective deployment.
- Shared-state schema additions must update client normalization, Firestore Rules allowlists/validators, and deployment artifacts together. Mutations created before cloud initialization remain pending and flush after initial signed-in reconciliation instead of being silently dropped.
- Range polygon removes every shared internal edge, including vertical edges.
- Find and hotkey dialogs are searchable, scrollable, and arrow navigable.
- Mobile keyboard cannot cover an inaccessible focused editor.
- DSM geometry can be reconstructed from the stored category timeline position without replaying gesture history.
- Desktop wheel/trackpad input and arrow navigation use the same DSM projection path; the final root task remains top-rooted at the bottom limit.
- Mobile uses the fixed category-header bottom as its root threshold; widget-origin manual gestures may cross the widget boundary, and widget-origin inertia stops at that boundary.
- DSM bug reports retain and serialize the rolling multi-tick frame history needed to reconstruct a gesture in progress.
- Snapshot round-trip preserves domain data.
- Cloud projection excludes device-local view state.

## 20. To Implement

- Align DTPW datetime strings with the shared custom text-editing engine used by Subject and Doc, while retaining datetime segmentation and IWS behavior.
- Complete the app-wide terminal-grid migration: align Subject checkbox/text/right controls, TabMenu members, task metadata, DTPW, pill systems, and remaining text-bearing controls to explicit local monospace cells and line-height multiples without quantizing DSM outer geometry.

## 21. Current Implementation References

When this catalogue and code disagree, inspect and reconcile:

- `public/app.js`: behavior, state, commands, rendering, persistence.
- `public/styles.css`: visual states and responsive/mobile differences.
- `public/index.html`: static controls and dialog shells.
- `public/assets/icons/`: icon catalogue.
- `public/service-worker.js`: offline app shell.
- `docs/sync-architecture.md`: sync and future backend direction.

# Sync Architecture

Choreganizer currently stores a full local app state snapshot and mirrors that snapshot to Firestore at `users/{uid}/app/state`. To keep this compatible with a future relational backend, sync-sensitive changes should move through explicit mutation concepts rather than treating array presence as the source of truth.

## Current Bridge Model

- Visible data lives in `state.categories[].tasks[]`.
- Sync metadata lives in `state.syncMeta`.
- Deletes are represented as tombstones in `syncMeta.deletedTasks` and `syncMeta.deletedCategories`.
- Tombstones win during merge so stale devices cannot resurrect deleted rows.
- Tombstones are retained for 90 days, then compacted locally.
- Category metadata carries a category-level `updatedAt`; merging category shells uses the newer timestamp for fields such as name, color, icon, local tag definitions, and category settings while task lists still merge recursively.
- Client load and save paths always reconcile local state with the current Firestore state before accepting or writing a snapshot. The stored revision marker is not enough to skip merge because local storage can contain stale content with a current revision marker.
- View-only state is local to each device. This includes selected category, task expand/collapse state, note editor open/closed state, sidebar/control toggles, and other display preferences.
- Cloud saves are sanitized through a shared-state projection so local view state cannot piggyback into Firestore during a real data save.
- Every top-level field emitted by the shared-state projection must also be present in the Firestore Rules allowlist and validator. Schema additions are incomplete until both client normalization and rules validation are updated and deployed.
- Local mutations mark cloud work pending even before Auth/Firestore initialization completes. The pending snapshot is flushed immediately after the signed-in user's initial cloud reconciliation.

## Future SQL Shape

The current tombstone records map directly to future relational columns:

- `tasks.id`
- `tasks.user_id`
- `tasks.category_id`
- `tasks.parent_task_id`
- `tasks.deleted_at`
- `tasks.deleted_by`
- `categories.deleted_at`
- `categories.deleted_by`

When migrating, the app should replace full-state writes with repository operations such as `createTask`, `updateTask`, `moveTask`, and `deleteTask`. Firestore can remain the realtime transport until the repository layer is ready to point at Firebase SQL Connect or another PostgreSQL-backed service.

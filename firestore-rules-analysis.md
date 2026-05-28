# Firestore Rules Analysis

## Data Paths

- `users/{uid}/app/state`
  - Read by the signed-in owner after Google auth.
  - Created or overwritten by the signed-in owner whenever local app state saves.
- Stores the localStorage app state as a nested `state` map plus `uid`, `updatedAt`, `revision`, and `updatedBy`.
- `revision` and `updatedBy` support cross-device conflict detection while the app still uses a single saved-state document.
- Saved state includes the dark theme, sidebar collapsed state, active category, task delete button visibility preference, task control mode, and categories.
- Category entries may include an `icon` field such as `letter`, `bag`, `cart`, `plane`, `briefcase`, or `message`.

## Client Operations

- `getDoc(doc(db, "users", uid, "app", "state"))`
- `onSnapshot(doc(db, "users", uid, "app", "state"), ...)`
- `runTransaction(db, tx => tx.set(doc(db, "users", uid, "app", "state"), { uid, state, revision, updatedBy, updatedAt }))`

## Assumptions

- Each user can only access their own saved Choreganizer state.
- The app is not collaborative yet.
- Deletes are not needed.
- The current rules validate ownership, sync metadata, and the top-level state shape. Deeper nested task validation and tombstoned deletes should be hardened before broader launch.

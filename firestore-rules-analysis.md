# Firestore Rules Analysis

## Data Paths

- `users/{uid}/app/state`
  - Read by the signed-in owner after Google auth.
  - Created or overwritten by the signed-in owner whenever local app state saves.
- Stores the localStorage app state as a nested `state` map plus `uid` and `updatedAt`.
- Saved state includes the dark theme, sidebar collapsed state, active category, task delete button visibility preference, task control mode, and categories.
- Category entries may include an `icon` field such as `letter`, `bag`, `cart`, `plane`, `briefcase`, or `message`.

## Client Operations

- `getDoc(doc(db, "users", uid, "app", "state"))`
- `setDoc(doc(db, "users", uid, "app", "state"), { uid, state, updatedAt })`

## Assumptions

- Each user can only access their own saved Choreganizer state.
- The app is not collaborative yet.
- Deletes are not needed.
- The first rules pass validates ownership and the top-level state shape. Deeper nested task validation should be hardened before broader launch.

# AyurSetu Blocked Tasks Register

This register tracks any tasks currently in `BLOCKED` status, along with the blocking issue, owner, and resolution path.

---

## Active Blockers

| Task ID | Task Title | Blocked Reason | Blocking Dependencies | Resolution Action | Target Unblock Date |
|---|---|---|---|---|---|
| *None* | *No tasks currently blocked* | *Project is initialized in healthy BACKLOG state* | — | — | — |

---

## Blocker Resolution Protocol

When a task becomes blocked:
1. Update task status in `docs/tasks/TASK-TRACKER.md` to `BLOCKED`.
2. Add an entry to this table explaining the exact blocking dependency or external constraint.
3. Notify the Engineering Lead and Tech PM.
4. Once the blocker is resolved, restore status to `READY` or `IN_PROGRESS` and archive the entry below.

# Memory Bank Quick Reference

## File Purpose Summary

| File | Purpose | Update Frequency |
|------|---------|------------------|
| `projectbrief.md` | Foundation: core requirements and goals | When scope changes |
| `productContext.md` | Product vision: why, problems, UX goals | When product direction changes |
| `systemPatterns.md` | Architecture: patterns, decisions, components | When architecture changes |
| `techContext.md` | Tech stack: tools, setup, constraints | When tech stack changes |
| `activeContext.md` | Current work: focus, changes, next steps | **Frequently (every session)** |
| `progress.md` | Status: what works, what's left, issues | **Frequently (every session)** |

## Critical Workflows

### Starting a New Session
1. ✅ Read ALL memory bank files
2. ✅ Check `activeContext.md` for current focus
3. ✅ Review `progress.md` for status
4. ✅ Understand context before starting work

### During Work
1. Update `activeContext.md` as focus changes
2. Update `progress.md` when completing tasks
3. Document new patterns in `systemPatterns.md` if needed
4. Update `.cursor/rules/` when discovering new patterns

### When User Says "Update Memory Bank"
1. ✅ Review EVERY memory bank file
2. ✅ Update `activeContext.md` (most important)
3. ✅ Update `progress.md` (most important)
4. ✅ Update other files as needed
5. ✅ Update `.cursor/rules/` if patterns discovered

## File Relationships

```
projectbrief.md (foundation)
    ├── productContext.md (product vision)
    ├── systemPatterns.md (architecture)
    └── techContext.md (tech stack)
            ↓
    activeContext.md (current state)
            ↓
    progress.md (status tracking)
```

## Key Reminders

- ⚠️ **Memory resets between sessions** - Memory Bank is the ONLY source of truth
- ⚠️ **Read ALL files at start** - Not optional
- ⚠️ **Update frequently** - Especially `activeContext.md` and `progress.md`
- ⚠️ **Be precise** - Accuracy is critical for effectiveness


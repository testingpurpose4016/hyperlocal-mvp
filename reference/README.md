# Prototype Reference

This folder contains the prototype codebase as a git submodule for reference during migration.

## Prototype Location

- **Submodule Path:** `reference/prototype/`
- **Repository:** https://github.com/testingpurpose4016/hyperlocal-superapp-mvp.git
- **Branch:** main

## Purpose

Use this as a reference to copy MVP features into the clean amarapp implementation:

1. **Directory Feature** - `reference/prototype/src/modules/directory/`
2. **Profile Feature** - `reference/prototype/src/modules/user/`
3. **Convex Queries** - `reference/prototype/convex/directory.ts`, `convex/users.ts`
4. **UI Components** - `reference/prototype/src/modules/directory/directorycomponents.tsx`
5. **Schema** - `reference/prototype/convex/schema.ts`
6. **Seed Data** - `reference/prototype/convex/seed.ts`

## Quick Commands

```bash
# View prototype files
ls reference/prototype/

# Copy a file
cp reference/prototype/convex/schema.ts convex/

# View prototype code
cat reference/prototype/convex/directory.ts
```

## Migration Guide

See `reference/prototype/MIGRATION-TO-TEMPLATE.md` for the complete migration plan.

## Update Submodule

```bash
# Pull latest changes from prototype
cd reference/prototype
git pull origin main

# Or update from parent directory
git submodule update --remote
```

## Remove Submodule (if needed)

```bash
git submodule deinit -f reference/prototype
git rm -f reference/prototype
rm -rf .git/modules/reference/prototype
```

---

**Note:** Don't modify files in `reference/prototype/` - it's read-only for reference. Copy files to the main amarapp project instead.

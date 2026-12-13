# Rollback

Last known good version before the Stage 4 changes:

    commit c692fd58c912c6e516acce034d3f940f76148c11
    "Hero photo recentred; asset version 6"

That commit is the site as guests see it today. Every earlier commit on `main`
is also a working version.

## Put the site back to that commit

From a clone of the repository:

    git checkout main
    git revert --no-commit c692fd5..HEAD   # undo everything after that commit
    git commit -m "Revert to c692fd5, the last known good version"
    git push origin main

Or, to make `main` point at that commit again without a revert commit:

    git reset --hard c692fd58c912c6e516acce034d3f940f76148c11
    git push --force-with-lease origin main

GitHub Pages rebuilds automatically in both cases; a rebuild takes about a
minute.

## If the Stage 4 branch is not merged yet

Nothing to undo. The live site is untouched until the branch is merged into
`main`. Deleting the branch removes every Stage 4 change:

    git push origin --delete <branch-name>

#!/usr/bin/env bash
# Sync the homepage media from main into this gh-pages folder.
#
# The site's own files (index.html, site/, .nojekyll, assets/launch.mp4) live
# only on gh-pages. Every other video / poster / GIF the page references is
# copied from main at the same path, so site/data.js can keep "assets/..." paths.
#
# Usage (run from anywhere):
#   ./sync.sh                  copy from main's latest commit (default)
#   ./sync.sh --worktree       copy from the main folder as it is now, incl. uncommitted files
#   ./sync.sh --commit         also commit on gh-pages
#   ./sync.sh --commit --push  also publish: push gh-pages to the site repo's main
#
# Git stores identical files once, so the copies do not make the repo bigger.
set -euo pipefail

SITE="$(cd "$(dirname "$0")" && pwd)"
MAIN_DIR="${MAIN_DIR:-$SITE/../unitree_robotskills}"
MAIN_REF="${MAIN_REF:-main}"
# Files that belong to the site itself and never come from main.
SITE_OWNED=(assets/launch.mp4)

FROM_WORKTREE=0; DO_COMMIT=0; DO_PUSH=0
for a in "$@"; do
  case "$a" in
    --worktree) FROM_WORKTREE=1 ;;
    --commit)   DO_COMMIT=1 ;;
    --push)     DO_PUSH=1; DO_COMMIT=1 ;;
    -h|--help)  sed -n '2,16p' "$0"; exit 0 ;;
    *) echo "unknown option: $a"; exit 2 ;;
  esac
done

cd "$SITE"
[ "$(git symbolic-ref --short HEAD)" = gh-pages ] || { echo "not on gh-pages here: $SITE"; exit 1; }

# 1. Every media path the page references.
refs=$(
  { grep -oE 'A \+ "[^"]+"' site/data.js | sed -E 's/A \+ "(.*)"/assets\/\1/'
    grep -ohE '"(assets|skills)/[^"]+"' site/*.js index.html | tr -d '"'
  } | sort -u
)

is_owned() { local p; for p in "${SITE_OWNED[@]}"; do [ "$p" = "$1" ] && return 0; done; return 1; }

copied=0; same=0; missing=()
for f in $refs; do
  if is_owned "$f"; then
    [ -f "$f" ] || missing+=("$f (site-owned, put it in gh-pages)")
    continue
  fi
  mkdir -p "$(dirname "$f")"
  tmp="$f.sync-tmp"
  if [ "$FROM_WORKTREE" = 1 ]; then
    [ -f "$MAIN_DIR/$f" ] || { missing+=("$f"); continue; }
    cp "$MAIN_DIR/$f" "$tmp"
  else
    git cat-file -e "$MAIN_REF:$f" 2>/dev/null || { missing+=("$f"); continue; }
    git cat-file blob "$MAIN_REF:$f" > "$tmp"
  fi
  if [ -f "$f" ] && cmp -s "$tmp" "$f"; then rm -f "$tmp"; same=$((same+1))
  else mv "$tmp" "$f"; copied=$((copied+1)); fi
done

# 2. Drop media copies the page no longer references.
removed=0
while IFS= read -r f; do
  [ -n "$f" ] || continue
  is_owned "$f" && continue
  grep -qxF "$f" <<<"$refs" || { rm -f "$f"; removed=$((removed+1)); }
done < <(find assets skills -type f 2>/dev/null | sort)
find assets skills -type d -empty -delete 2>/dev/null || true

# 3. Cache-busting: stamp each site file's content hash into index.html,
#    so browsers fetch the new CSS/JS as soon as it changes.
for f in site/style.css site/data.js site/main.js; do
  h=$(sha1sum "$f" | cut -c1-8)
  sed -i -E "s#(\"$f)(\?v=[0-9a-f]*)?\"#\1?v=$h\"#" index.html
done

src=$([ "$FROM_WORKTREE" = 1 ] && echo "main folder (uncommitted included)" || echo "$MAIN_REF@$(git rev-parse --short "$MAIN_REF")")
echo "source   : $src"
echo "media    : $(wc -l <<<"$refs") referenced, $copied updated, $same unchanged, $removed removed"
if [ ${#missing[@]} -gt 0 ]; then
  echo "MISSING  : these are referenced by the page but not found:"
  printf '  %s\n' "${missing[@]}"
  [ "$DO_COMMIT" = 1 ] && { echo "not committing while files are missing"; exit 1; }
fi

# 4. Optional commit / push.
if [ "$DO_COMMIT" = 1 ]; then
  git add -A
  if git diff --cached --quiet; then echo "nothing to commit"
  else git commit -q -m "Update homepage (media from $src)"; echo "committed: $(git log -1 --format='%h %s')"; fi
fi
# The site is served by GitHub Pages from the main branch of hengguo-boop/unitree_robotskills.github.io
# (remote "site"): https://hengguo-boop.github.io/unitree_robotskills.github.io/
if [ "$DO_PUSH" = 1 ]; then git push site gh-pages:main; fi

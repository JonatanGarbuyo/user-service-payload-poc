#!/usr/bin/env bash
# Materialize the existing Wayfinder map's native relationships and default triage labels.
# Requires gh CLI authenticated with Issues write permission. Does not create or close issues.
set -euo pipefail

repo='JonatanGarbuyo/user-service-payload-poc'
expected_repo="$(gh repo view "$repo" --json nameWithOwner --jq '.nameWithOwner')"
if [[ "$expected_repo" != "$repo" ]]; then
  echo "Repository mismatch: $expected_repo" >&2
  exit 1
fi

echo "Target: $repo"
labels=(
  'needs-triage'
  'needs-info'
  'ready-for-agent'
  'ready-for-human'
  'wontfix'
)
for label in "${labels[@]}"; do
  if gh api "repos/$repo/labels/$label" >/dev/null 2>&1; then
    echo "Label exists: $label"
  else
    gh label create "$label" --repo "$repo" --color 'D4E5F7' --description 'Matt Pocock default triage role'
    echo "Created label: $label"
  fi
done

# Confirm the map and target issues already exist: this script never creates replacements.
for number in {1..9}; do
  gh api "repos/$repo/issues/$number" --jq '.number' >/dev/null
done

# GitHub's native API expects issue database IDs, NOT the visible issue numbers.
for child in {2..9}; do
  current="$(gh api "repos/$repo/issues/1/sub_issues?per_page=100" --jq ".[] | select(.number == $child) | .number")"
  if [[ "$current" != "$child" ]]; then
    db_id="$(gh api "repos/$repo/issues/$child" --jq '.id')"
    gh api --method POST "repos/$repo/issues/1/sub_issues" -F "sub_issue_id=$db_id" >/dev/null
    echo "Linked child #$child to map #1"
  fi
done

add_blocker() {
  local child="$1" blocker="$2" current db_id
  current="$(gh api "repos/$repo/issues/$child/dependencies/blocked_by?per_page=100" --jq ".[] | select(.number == $blocker) | .number")"
  if [[ "$current" != "$blocker" ]]; then
    db_id="$(gh api "repos/$repo/issues/$blocker" --jq '.id')"
    gh api --method POST "repos/$repo/issues/$child/dependencies/blocked_by" -F "issue_id=$db_id" >/dev/null
    echo "Blocked #$child by #$blocker"
  fi
}

# Existing 'Blocked by' declarations in issues #3–#9, preserved exactly.
add_blocker 3 2
add_blocker 3 9
add_blocker 4 3
add_blocker 5 2
add_blocker 6 5
add_blocker 7 2
add_blocker 8 2
add_blocker 9 2

# Read back native state. Failure is explicit so incomplete setup is never reported as done.
for child in {2..9}; do
  count="$(gh api "repos/$repo/issues/1/sub_issues?per_page=100" --jq "[.[] | select(.number == $child)] | length")"
  [[ "$count" == '1' ]] || { echo "Missing child #$child" >&2; exit 1; }
done
for pair in '3 2' '3 9' '4 3' '5 2' '6 5' '7 2' '8 2' '9 2'; do
  read -r child blocker <<< "$pair"
  count="$(gh api "repos/$repo/issues/$child/dependencies/blocked_by?per_page=100" --jq "[.[] | select(.number == $blocker)] | length")"
  [[ "$count" == '1' ]] || { echo "Missing blocker #$blocker on #$child" >&2; exit 1; }
done
echo 'Verified: all 8 map children, 8 blockers, and five canonical labels.'

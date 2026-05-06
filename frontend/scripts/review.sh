#!/usr/bin/env bash
# Reviewer bootstrap — verifies a candidate submission can run.
# Usage: ./scripts/review.sh [path-to-candidate-repo]
set -euo pipefail

REPO_PATH="${1:-.}"
cd "$REPO_PATH"

echo "▸ Checking required files..."
for f in README.md BRIEF.md AGENTS.md PROMPTS.md DECISIONS.md package.json; do
  if [[ ! -f "$f" ]]; then
    echo "  ✗ Missing: $f"
    exit 1
  fi
  echo "  ✓ $f"
done

echo "▸ Checking git log granularity..."
COMMIT_COUNT=$(git rev-list --count HEAD)
echo "  $COMMIT_COUNT commits"
if [[ "$COMMIT_COUNT" -lt 5 ]]; then
  echo "  ⚠ Fewer than 5 commits — possible 'one big commit' anti-pattern"
fi

echo "▸ Installing dependencies..."
yarn install --frozen-lockfile

echo "▸ Type-checking..."
yarn tsc --noEmit

echo "▸ Linting..."
yarn lint || echo "  ⚠ Lint had issues (non-fatal)"

echo "▸ Building..."
yarn build

echo ""
echo "✅ Bootstrap complete. Now run 'yarn dev' to manually QA the UI."
echo "   See orizon-backend/docs/hiring/frontend-test-scoring-sheet.md to score."

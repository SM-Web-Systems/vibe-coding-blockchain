#!/bin/bash
# Generates the 3 remaining slide decks as soon as quota resets
# Run: bash generate-remaining-slides.sh

COURSE_DIR="/Users/douglasbailey/my-dev/claudecode-notebooklm/blockchain-course"
LOG="$COURSE_DIR/slides-retry.log"

log() { echo "[$(date '+%H:%M:%S')] $1" | tee -a "$LOG"; }

declare -A NOTEBOOKS=(
  ["module-1-intro"]="5a7b3a9a-8c3d-42cc-a253-023c868e10e2"
  ["module-stellar-7"]="7749a91a-cdc9-4896-9252-9ddafb9aff06"
  ["module-stellar-8"]="5a134e49-0fb9-48dd-8cdc-db9af3916672"
)

declare -A TASK_IDS=()
declare -A DONE=()

log "Starting slide generation retry loop"
log "Will retry every 10 minutes until all 3 slide decks are generated"

while [ ${#DONE[@]} -lt 3 ]; do
  for module in "${!NOTEBOOKS[@]}"; do
    [ "${DONE[$module]}" = "1" ] && continue
    nb="${NOTEBOOKS[$module]}"
    out_dir="$COURSE_DIR/$module/content"

    # If we have a task_id, check if it completed
    if [ -n "${TASK_IDS[$module]}" ]; then
      status=$(notebooklm artifact list --notebook "$nb" --json 2>/dev/null | \
        python3 -c "
import json, sys
data = json.load(sys.stdin)
for a in data.get('artifacts', []):
    if a['id'].startswith('${TASK_IDS[$module]}'[:8]):
        print(a['status'])
        break
" 2>/dev/null)
      if [ "$status" = "completed" ]; then
        log "$module: completed! Downloading..."
        notebooklm download slide-deck "$out_dir/slides.pptx" \
          -a "${TASK_IDS[$module]}" -n "$nb" --format pptx 2>&1 | tee -a "$LOG"
        DONE[$module]="1"
        log "$module: slides.pptx saved ✓"
        continue
      elif [ "$status" = "in_progress" ] || [ "$status" = "pending" ]; then
        log "$module: still generating ($status)..."
        continue
      fi
    fi

    # Try to start generation
    log "$module: attempting to generate slides..."
    result=$(notebooklm generate slide-deck --notebook "$nb" --json 2>&1)
    if echo "$result" | grep -q '"task_id"'; then
      task_id=$(echo "$result" | python3 -c "import json,sys; print(json.load(sys.stdin)['task_id'])")
      TASK_IDS[$module]="$task_id"
      log "$module: generation started (task: ${task_id:0:8}...)"
    elif echo "$result" | grep -q "RATE_LIMITED"; then
      log "$module: still rate limited, will retry in 10 min..."
    else
      log "$module: unexpected response: $result"
    fi
  done

  [ ${#DONE[@]} -lt 3 ] && sleep 600
done

log "All 3 slides generated successfully!"
ls -lh "$COURSE_DIR"/module-{1-intro,stellar-7,stellar-8}/content/slides.pptx 2>/dev/null | tee -a "$LOG"

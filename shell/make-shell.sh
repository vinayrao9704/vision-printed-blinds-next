#!/bin/sh
# Usage: shell/make-shell.sh live|dev <commit>   (run from the repo root, on that commit)
# Prints the Vercel index.html for that environment, pinned to <commit> with SRI hashes.
set -e
ENV="$1"; COMMIT="$2"
JS="sha384-$(git show "$COMMIT:app.js" | openssl dgst -sha384 -binary | openssl base64 -A)"
CSS="sha384-$(git show "$COMMIT:app.css" | openssl dgst -sha384 -binary | openssl base64 -A)"
sed -e "s#{{COMMIT}}#$COMMIT#g" -e "s#{{JS_SRI}}#$JS#" -e "s#{{CSS_SRI}}#$CSS#" "shell/index.$ENV.html"

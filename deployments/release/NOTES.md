Plane v1.5.4 — reliable comment input with IME

Pressing Enter to confirm an IME composition no longer submits a comment. The fix applies to both creating and editing comments, including browsers that report composition through key code 229.

Live work item updates, CLI callbacks and the deployment layout are unchanged from v1.5.3. No new database migration is required.

Back up your deployment, set APP_RELEASE=v1.5.4 in the existing .env, then run docker compose pull && docker compose up -d. Keep existing secrets, Compose project name and volumes. Upgrade all six images together. See DEPLOYMENT.md.

All six Docker Hub images include amd64/arm64 variants. CLI archives cover macOS/Linux on Intel and ARM. Use install.sh from this release to install the matching CLI.

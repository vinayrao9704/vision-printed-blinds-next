# Releasing the ops app

Two environments run the same code; the page shell picks the data.

| | Live | Dev |
|---|---|---|
| Address | https://app.visionprintedblinds.ca | https://vision-blinds-ops-dev.vercel.app (dev.visionprintedblinds.ca once DNS is set) |
| Vercel project | vision-blinds-ops | vision-blinds-ops-dev |
| Git branch | `ops-app` | `ops-app-dev` |
| Shell | `shell/index.live.html` | `shell/index.dev.html` (`data-env="dev"`) |
| Supabase tables | `ops_*` | `dev_ops_*` (same project, same logins) |
| Numbering | quotes 726+, invoices 4826155+ | quotes 9001+, invoices 9000001+ |

Flow
1. Change code on `ops-app-dev`, commit, push.
2. `shell/make-shell.sh dev <commit>` → deploy that index.html + `shell/vercel.json` to `vision-blinds-ops-dev` (production target).
3. Test on the dev site. Dev shows a DEV badge; dev PDFs are stamped TEST COPY; dev quote emails start with a do-not-send line.
4. Approved → fast-forward `ops-app` to the same commit, push, `shell/make-shell.sh live <commit>` → deploy to `vision-blinds-ops`.
5. Database changes: apply to `dev_ops_*` first, then the same change to `ops_*` at release.

Reset dev data from live (catalog, add-ons, settings; wipes dev jobs): `select public.dev_ops_reset_from_live(false);` as the database owner (not callable from the app).

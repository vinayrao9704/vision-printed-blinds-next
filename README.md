# Vision Printed Blinds: Operations app

Internal business app (site visits, supplier catalog, quotes, orders, invoices).
Static site served by Vercel at app.visionprintedblinds.ca. Data lives in Supabase
(project vision-printed-blinds-prod, tables starting with `ops_`), protected by sign-in
and row-level security. The key in index.html is Supabase's public (publishable) key.

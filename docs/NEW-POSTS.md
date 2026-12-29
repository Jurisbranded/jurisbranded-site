# New articles

One JSON file per article in `src/data/posts/<slug>.json`, pictures in `public/img/YYYY/MM/` (WebP). The article shows at `/<slug>/`,
on `/blog/`, on its category page and in the RSS feed. The menu gets a Blog link by itself with the first published article.

| Field | Meaning |
|---|---|
| `slug`, `title`, `html`, `description` | Required. `description` is the search description. |
| `date`, `modified` | Florida time, `YYYY-MM-DDTHH:MM:SS`, no time zone. |
| `status` | `pending`, `assigned`, `approved`, `publish` or `trash`. Only `publish` goes live, from its date on. |
| `categories` | One number: 301 AI in the Firm, 302 Firm Identity, 303 Authorship, 304 AI Advances, 305 Next Stage, 306 Stage & Sound. |
| `excerpt`, `seoTitle` | Optional list text and page title. |
| `featured` | Optional: `src`, `srcset`, `w`, `h`, `full`, `alt`. |

- A dated article appears only when the site is rebuilt on or after its date. This project has no daily rebuild yet.
- `SHOW_FUTURE=1 npm run build`, or a Cloudflare preview of any branch, also shows pending and future articles.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Preserve the Community Bold design system: editorial red/ink/paper/gold, Archivo Black headings, Hind body, documentary imagery, and full-width campaign layouts because these are the approved brand direction.
- Store site photography as optimized WebP files in public/images, with each src/assets/*.asset.json pointer url set to /images/<file>; keep alternative program photos in the existing galleries. Why: the site is deployed on Netlify, where Lovable CDN paths (/__l5e) do not resolve.
- Use the shared donation URL in src/lib/donation.ts for donation actions so every entry point uses the same hosted form.
- Render staff and board profiles as separate sections on the Team route so staff additions preserve board visibility; omit biography text when no approved copy is supplied.
- Contact submissions use Netlify Forms with a matching static detection form in public/netlify-contact.html; post to that static path so SSR cannot intercept submissions, and never simulate delivery in Lovable previews.

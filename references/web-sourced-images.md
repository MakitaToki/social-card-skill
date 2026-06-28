# Web-Sourced Images

Use this reference only when the Step 1 no-image gate landed on B (web-sourced), or when a generated bitmap would not fit the page's visual role.

## Policy

Grab first, disclose after, let the user decide on attribution. Do not pre-filter sources by guessed license; the user is the rights holder of the final composition and decides what is acceptable.

Do not pull from paid stock sites such as visualchina.com, Getty, or hellorf.com.

## Recommended Sources

All sources below are free-tier libraries with no required licensing fees.

1. **Unsplash** — `https://unsplash.com/s/photos/<keyword>`. Strong for outdoor, lifestyle, and atmospheric backdrops. English keywords work best. License is permissive but verify case by case.
2. **Pexels** — `https://www.pexels.com/search/<keyword>/` or `https://www.pexels.com/zh-cn/search/<keyword>/`. Supports Chinese keyword search natively; use it first for China-specific subjects or Chinese keywords. Free under Pexels License.
3. **Flickr CC-licensed pool** — `https://www.flickr.com/search/?text=<keyword>&license=2%2C3%2C4%2C5%2C6%2C9`. The license filter restricts to Creative Commons photos. Use it for documentary realness: street photography, people-in-context, real interiors, and non-styled scenes. Preserve CC attribution if the user opts in.
4. **Wallhaven** — `https://wallhaven.cc/search?q=<keyword>`. Strong for game, anime, and wallpaper themes. Content is user-uploaded; rights are unverified.
5. **Direct web search** — use when a specific subject is needed: product render, game still, historical photo, or named place/object.

Editorial-mode picking order: Pexels for Chinese or China-specific keywords, then Unsplash, then Flickr CC when real-life texture matters, then direct search.

Swiss mode rarely needs stock: product renders, UI screenshots, and keyshot-style images should usually be user-supplied or AI-generated.

## Fetching

- Use WebFetch, WebSearch, or `curl` to download the image into the task folder's `assets/` directory.
- Name files by purpose, not by hash: `assets/hero-mountain.jpg`, `assets/ui-pulse-card.png`.
- Record each source URL in `assets/SOURCES.md` next to the images. Use one line per file: `hero-mountain.jpg <- <url>`.
- Always record provenance even if the user declines attribution in the final image.

## Provenance Disclosure

After fetching, surface the provenance to the user before finalizing the design:

```text
我从 <site> 取了这些图：
- assets/hero-mountain.jpg — <url>
- assets/ui-pulse-card.png — <url>

版权未经核实。请你判断是否可用。
是否需要在图文中标注来源？
- 要：我把 "Photo · <site> · @<author>" 加到对应页脚 / 角标。
- 不要：原样使用,不加注释。
```

If the user picks attribution, add a small caption:

- Swiss: `.t-meta` at 18-20px in a quiet corner.
- Editorial: `.label` next to the image well.

Never crowd the attribution into the focal area.

If the user declines attribution, proceed without in-image credit. Keep provenance in `assets/SOURCES.md`.

If an image is only one element among many in a composite, such as one of nine matrix photos, the user may reasonably skip attribution. Do not force a credit label that breaks the layout.

# Referensi: Preline UI

- **Situs:** https://preline.co/
- **Stack:** Tailwind CSS + HTML/JS (dengan wrapper/adaptor React, Vue)
- **Model:** Open-source (komponen dasar & utilitas) + Pro (dashboard blocks, aplikasi SaaS, halaman lengkap)

## Poin yang Relevan untuk Wee UI

1. **Struktur Produk (Lite vs Pro)**
   - Memisahkan dengan jelas mana komponen primitif gratis (MIT/open-source) dan mana blok/halaman SaaS siap pakai untuk versi Pro (`wee-ui-svelte-pro`).
   - Showcase gratis berfungsi sebagai _live proof_ kualitas desain & kode sebelum pengguna memutuskan upgrade ke Pro.

2. **Katalog Blok Aplikasi & Dashboard**
   - **Application Shells:** Variasi sidebar (collapsible, mini-rail, dual-sidebar), header search, workspace/tenant switcher.
   - **Data & Analytics:** KPI cards dengan tren/sparkline, filter bar di atas tabel, bulk action bar, empty state & skeleton loading.
   - **SaaS Pages:** Billing & pricing table, invoice history, team/member management, API keys, onboarding checklist, dan auth flows.

3. **Komponen Interaktif yang Layak Diadaptasi**
   - **Advanced DataTable:** Search, multi-filter pills, column visibility toggle, sorting, pagination, dan row selection.
   - **Form & Input Patterns:** Copy-to-clipboard field, password strength meter, tag/chip input, file upload dropzone, dan date range picker.
   - **Overlays & Feedback:** Slide-over drawer untuk detail/edit cepat tanpa pindah halaman, command palette (`Cmd+K`), dan banner pengumuman.

## Batasan yang Tetap Dijaga di Wee UI

- **Tetap Source-Owned (`jsrepo`) & Svelte 5 Runes Native:** Tidak meniru pendekatan plugin JS global ala Preline v2; seluruh state & interaktivitas tetap memakai Svelte 5 Runes (`$state`, `$derived`, `$bindable`, `Snippet`) dan primitif aksesibel **Bits UI v2**.
- **Tetap Berkarakter _Playful Minimalism_:** Mengadopsi kelengkapan skenario SaaS dari Preline, namun menjaga estetika _Warm Paper / Deep Charcoal_, _hairline borders_, aksen Teal/pop colors, dan tipografi `Plus Jakarta Sans` + `JetBrains Mono`.

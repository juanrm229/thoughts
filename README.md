# thoughts — kebun belajar & otak kedua

Digital garden untuk belajar ilmu secara mendalam, berbasis sejarah, dengan metode **TANAM**:

| Tahap | Artinya | Di situs |
|---|---|---|
| **T**angkap | Pretest & tangkap pertanyaan | Kotak "Tebak dulu", halaman `/tangkap` |
| **A**nyam | Hubungkan ke sejarah & catatan lain | `[[wikilink]]`, backlinks, graph, timeline |
| **N**alar | Jelaskan ulang dengan kata sendiri | Kotak Feynman di setiap catatan |
| **A**sah | Retrieval practice berjeda | Flashcard + `/review` (spaced repetition) |
| **M**ainkan | Terapkan di kasus nyata | Kantor Simulasi (`/simulasi`) |

Dasar risetnya ada di halaman `/metode`.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil statis di dist/
```

Progres belajar (kartu, Feynman, simulasi) disimpan di `localStorage` browser. Gunakan tombol **Cadangan** di sidebar untuk ekspor/impor.

## Menulis catatan

Catatan berupa MDX di `src/content/notes/<ilmu>/<level>/`. Frontmatter memuat `title`, `subject`, `module`, `order`, `summary`, `timeline`, `sources`, `cards`, `feynman`. Tautan antarcatatan: `[[slug]]` atau `[[slug|label]]`.

Komponen MDX yang tersedia: `Callout`, `Toggle`, `Recall`, `Jurnal`, `TAkun`, `TAkunGrid`, `Timeline`.

## Stack

Astro (static) · MDX · React islands · d3-force · font iA Writer Quattro/Mono (OFL).

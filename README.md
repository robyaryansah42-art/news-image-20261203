# The World in One Day — 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/robyaryansah42-art/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/robyaryansah42-art/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday, 3 December 2026**,
entered in [news-image-20261203](https://make.fun/bounty/news-image-20261203) on make.fun.

## The day in the picture

- **Top story — Nepal:** the flood toll nearly doubles to **5,366** as Nepal declares
  nearly 4,000 people missing since the 26 August Himalayan floods dead
  (initial toll: 1,451).
- **Ukraine:** Russian strikes kill **25** across Ukraine and damage the German
  embassy in Kyiv; US Secretary of State Marco Rubio warns the war risks spreading.
- **United States:** the Senate unanimously passes the **Epstein Files
  Transparency Act II**, a day after the House voted 419–4; the bill now goes to
  President Trump.
- **Gaza:** torrential rain and wind flood **20,000 tents** of displaced families.
- Also in the picture: the UN's famine warning for Sudan, South Sudan and
  Somalia; the strongest El Niño ever recorded, set to peak in December–January;
  Nvidia chief Jensen Huang's Senate hearing over AI chips reaching China; and
  Spotify Wrapped crowning Bad Bunny the most-streamed artist for a record fifth time.

## How it runs

The program runs with no network. `main.ts` copies `entry.png` to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png` locally) and checks the
gate limits — at most 1 MiB and at most 1024×1024 pixels — before it finishes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is a 1024×1024 front page drawn programmatically (Python/Pillow),
so every headline is crisp and legible to the judge.

## License

MIT — see [LICENSE](LICENSE).

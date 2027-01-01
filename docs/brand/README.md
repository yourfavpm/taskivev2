# Taskive brand book

`taskive-brand-book.html` is the book. Open it in a browser; it is one
self-contained file with no build step and no dependencies beyond the
three webfonts it pulls from Google Fonts.

`taskive-brand-book.pdf` is the same book, 38 pages, A4 landscape, with
the fonts embedded so it renders identically anywhere.

The book is the source. A website, a deck, a proposal or an invoice is
correct when it matches what is written here, and wrong when it does not.
If the book is wrong, change the book, then ship. Do not keep a second
version of a value somewhere else.

The tokens in `app/brand/tokens.css` and `lib/brand.ts` are generated from
section 04 (colour), 05 (type) and 06 (space and grid) of this book. If you
change a value here, change it there in the same commit.

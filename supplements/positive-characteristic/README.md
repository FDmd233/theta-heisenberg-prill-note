# Genus-two Prill covers in characteristics two and three

The base field is algebraically closed. A connected finite étale cover satisfies the Prill condition if every fibre divisor has at least two independent sections.

- **Characteristic two.** [PDF](Prill_Genus_Two_Minimum.pdf) · [LaTeX](Prill_Genus_Two_Minimum.tex). The pointwise minimum is six on every curve of 2-rank zero and four on every ordinary curve. At 2-rank one the minimum is five or six; a degree-five witness would have Galois closure group $C_5\rtimes C_4$ or $S_5$.
- **Characteristic three.** [PDF](Prill_Characteristic_Three.pdf) · [LaTeX](Prill_Characteristic_Three.tex). Each curve has 12 to 15 connected étale Galois $S_3$ covers up to isomorphism over the base. All satisfy the Prill condition, with exactly two sections on a general fibre. Twelve is attained; the count is fifteen at 3-rank at most one. This gives a uniform upper bound of six, not a minimum.

These are separate supplements to the [archived manuscript](../../theta_heisenberg_prill_note.pdf). They do not alter its results over $\mathbb C$ or replace the degree-eight specialization construction in odd characteristic.

## Build

From this directory, verify the distributed files and compile the sources (TeX Live with the standard AMS classes, Latin Modern, and hyperref):

~~~sh
sha256sum -c SHA256SUMS
mkdir -p build
latexmk -pdf -outdir=build -interaction=nonstopmode -halt-on-error Prill_Genus_Two_Minimum.tex
latexmk -pdf -outdir=build -interaction=nonstopmode -halt-on-error Prill_Characteristic_Three.tex
~~~

The manifest records the distributed bytes. A rebuild can differ in PDF metadata and with the local TeX toolchain.

OpenAI AI assistance was used in developing, checking, and preparing these notes. They are not externally refereed.

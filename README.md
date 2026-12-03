# Theta--Heisenberg Untwisting and the Genus-Two Prill Minimum

This repository contains the note *Theta--Heisenberg Untwisting, Uniform Prill Covers, and Abelian Brill--Noether Blocks*.

Over $\mathbb C$, the genus-two construction gives a connected degree-five étale cover of

$$
C:\quad y^2=x^5-1
$$

for which every fibre moves in a pencil. Together with the general lower bound, this shows that the minimum degree, taken over all genus-two curves and connected Prill-exceptional covers, is five.

This is an absolute minimum, not a uniform one. The degree-five locus in $\mathcal M_2$ is nonempty and proper, and every irreducible component has dimension one or two. Hence a general genus-two curve has no degree-five example. The uniform minimum over smooth complex genus-two curves is **eight**: for every such curve there is a connected degree-eight étale cover for which every fibre divisor has at least two sections.

The [archived manuscript](theta_heisenberg_prill_note.pdf) proves the upper bound in Corollary 1.3 and records only $6\le d_{\mathrm{unif}}(2)\le8$ in (6.48). The [later supplement](verification/uniform-degree-eight/README.md) proves the matching lower bound by combining exhaustive finite certificates in degrees two through seven with the geometric argument for a general curve. The computation alone does not prove the lower bound.

Over every algebraically closed field of odd characteristic the degree-eight construction specializes with geometric Galois closure of order 32. The uniform minimum equals eight outside a finite set of primes. [Specialization argument and scope](verification/uniform-degree-eight/positive-characteristic.md).

## Positive characteristic

Two [companion notes](supplements/positive-characteristic/) treat genus two over algebraically closed fields of characteristics two and three. In characteristic two the pointwise minimum is six at 2-rank zero and four on ordinary curves; at 2-rank one it is either five or six. In characteristic three there are 12 to 15 connected étale Galois $S_3$ covers of each curve, and all satisfy the Prill condition. This gives a uniform upper bound of six in characteristic three, not a minimum. The complex results above and the archived manuscript are unchanged.

## Files

- `theta_heisenberg_prill_note.pdf` -- compiled note.
- `theta_heisenberg_prill_note.tex` -- LaTeX source.
- `c5_degree5_certificate.g` -- exact GAP certificate for the surface monodromy and nonzero spin obstruction.
- `c5_degree5_character_check.py` -- independent matrix and equivariant-character check.
- `a5_genus2_mcg_boundary_certificate.g` -- exact GAP certificate for the nonzero-Schur mapping-class orbit and compact-type boundary normal form.
- `FIRST_PUBLICATION_RECORD.md` -- timestamped publication and integrity record for the artifact commit.

## Independent verification

- [Degree-five equivariant theta character and sign audit](verification/degree_five_equivariant_sign_audit.md). This checks the Lefschetz character, determinant-of-cohomology dualizations, and Wronskian twisting in the explicit genus-two construction. It does not certify the full Hurwitz-family globalization or the uniform all-genus theorem.

## Reproduction

~~~text
latexmk -pdf -interaction=nonstopmode -halt-on-error theta_heisenberg_prill_note.tex
gap -q c5_degree5_certificate.g
python c5_degree5_character_check.py
gap -q a5_genus2_mcg_boundary_certificate.g
~~~

## Scope

The degree-five result states that the generalized theta divisor contains the Abel curve, exactly as required by the Prill condition. It does **not** assert vanishing over all of $\mathrm{Pic}^1(C)$, and it does not by itself produce a Putman--Wieland counterexample.

## AI assistance

OpenAI GPT-5.6 Sol was used during parts of the development, checking, and preparation of this note. The mathematical statements and finite certificates can be checked independently from the accompanying source files.

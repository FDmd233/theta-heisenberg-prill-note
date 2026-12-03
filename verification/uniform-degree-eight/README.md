# Uniform Prill degree in complex genus two: independent completeness audit

Result: the least degree that works for every smooth complex genus-two curve is 8. The cover must be connected and finite étale, and every fibre divisor must have at least two independent sections. This is the uniform minimum, not the minimum over individual special curves, and not a Putman–Wieland conclusion.

The [archived manuscript](../../theta_heisenberg_prill_note.pdf), Corollary 1.3, gives the degree-eight upper bound; its (6.48) leaves degrees six and seven undecided. This supplement proves the missing lower bound. The archived PDF and its source are unchanged.

## Reproduce the finite computation

Use Node.js (no packages):
```sh
for n in 2 3 4 5 6 7; do
  node prill-check.js "$n" 12 > "verify_n$n.json"
  cmp "verify_n$n.json" "logs/root_n$n.json"
done
```
The script SHA-256 is c792c9732b32612b626fbaea802eca1f8708e063d21b5671ddd903d699135157. The computation was independently repeated. The exact numbers of cells are 4, 11, 81, 253, 2285, 9729. The numbers of connected transitive blocks in the *witness graph* are 1, 2, 9, 9, 48, 27. They need not be the exact full mapping-class orbit counts, and the proof does not require that.

### Why this covers every state

We use the presentation [a,b][c,d]=1, with [a,b]=a⁻¹b⁻¹ab; permutations are lexicographically indexed with identity first. For each conjugacy class of the first commutator restrict the first and second handle to that representative and its inverse. Enumerate every pair in each relevant commutator fibre of S_n×S_n. The elementary punctured-torus moves (a,b)→(ba,b),(a,ab) preserve the commutator exactly. Take their orbits, then take the simultaneous conjugation action of the centralizer of the first commutator. This is done by choosing a first-handle orbit and taking orbits of its centralizer stabilizer on the second-handle orbits. The list of resulting cells covers every valid tuple up to actual relabelling and mapping classes. The bridge is an unpunctured genus-two MapClass elementary mapping class (see action.gi, moves in the PDF/manual). The deterministic union step only joins cells by a witnessed move. It does not depend on a claim that the chosen bridge edges generate all possible bridge edges. Finer connected components suffice, because every returned transitive block contains a qualifying witnessed tuple. Every witness is checked in the identity commutator class, so both handles commute. Orbit sizes count relabeling-conjugacy classes; the nontrivial centralizer of small images is accounted for. These counts are not used as a substitute for the completeness proof.

For every block other than three degree-seven blocks, at least one handle has at most two sheet orbits, giving at most one invariant in augmentation. The three exceptions have sheet-orbit count three and oriented 2-transitive image, with w2=0:
- A7, size 19,600, witness packed pairs (33, 1703);
- A7, size 45,360, witness packed pairs (33, 728795);
- PSL(3,2), size 1,680, witness packed pairs (129, 2335).
Here pair (a,b) is packed as a*n!+b. On an oriented commuting permutation representation over a torus, w2 is the parity of the (-1,-1) real joint eigenspace. This follows by splitting into real sign lines and oriented flat two-planes and applying the Whitney formula. The global class is the sum from the two handles. The independent commutator/partition count gives exactly 3,256,416 A7 and 48,425,040 S7 epimorphism conjugacy classes; it also checks the independent A7 and PSL(3,2) spin distributions.

## From certificates to the lower bound

The finite unitary augmentation V of a transitive permutation local system has V^G=0. On the separating nodal limit with one marked general point on the second elliptic component, the central section space is U1=V^(first handle): the degree-one evaluation on the second elliptic component at the node is an isomorphism. The first-order plumbing map is a nonzero scalar times

```math
P_{U_1}\left(\sum_\chi\lambda_\chi(P)P_\chi\right)\big|_{U_1}.
```

Here $P_{U_1}$ and $P_\chi$ are the orthogonal projections onto $U_1$ and onto the second-handle character subspace for $\chi$, respectively.
Here λ_χ is the first jet of the normalized section of the corresponding torsion line with the point twist, relative to the normalized canonical section of O(P); λ_1=0. The nontrivial λ_χ have distinct simple poles as P varies. The trace has a genuine pole when U1≠0 because at least one nontrivial eigenspace has nonzero projection of U1 (the two invariant spaces intersect in zero). In flat local frames and xy=t this follows directly from the t/x principal part and Serre duality on the first elliptic component. Thus h0 on some smoothings is less than dim(U1); if dim(U1)=0 use semicontinuity. This argument only needs V^G=0, so applies to reducible augmentations too. Consequently the at-most-one-invariant certificates rule out universal Prill exceptionality on degrees 2–7 (except the three indicated blocks); degree 1 is immediately impossible.

On the three exceptional blocks the augmentation is stable orthogonal rank six. If it has a section at every point but its generic dimension is one, the mod-two index at six Weierstrass points forces at least six jumps when w2=0. In contrast, for F=K⊗V* its rank-five evaluation image I has a line kernel A⁻¹. The minimal constant span of this relation must have dimension ≥4: stability bounds degree of the partial image by twice its rank minus one, while 2 or 3 sections of A need degree at least 2 or 4, respectively. A constant relation is impossible. Thus deg A≥5. The saturated rank-five image has degree ≤9; the torsion cokernel length, dominating the total jumps, is at most 4. Contradiction. Therefore under Prill exceptionality all sections have dimension ≥2. The two-invariant separating certificate forces a dimension <2 at some smooth curve and point, ruling out Prill there as well. Only this implication is needed; no equality or other rank–corank bound is needed for the exceptional blocks.

Fix a connected topological cover of degree at most seven and vary the marked complex structure over genus-two Teichmüller space $T$. Write $\pi:\mathcal C\to T$ for the universal target curve. The points $(t,x)$ for which the corresponding fibre divisor on the covering curve has at least two sections form a closed analytic subset $J\subseteq\mathcal C$, by semicontinuity for the line bundle obtained by pulling back the relative diagonal. The all-points Prill locus is $T\setminus\pi(\mathcal C\setminus J)$. It is closed because the smooth map $\pi$ is open. If it contained a nonempty open set $U$, then $J$ would contain $\pi^{-1}(U)$ and hence all of the connected complex manifold $\mathcal C$, contrary to the preceding construction of a bad point. Thus each locus is closed and nowhere dense. There are only finitely many topological cover types in the relevant degrees, so their loci do not cover $T$.

The same jump-locus argument applies algebraically on the Hurwitz stack of connected finite étale covers of each fixed degree. The relative target curve is smooth, so the all-points Prill locus is closed. Its image in the moduli space of smooth genus-two curves is closed by the proper Hurwitz projection (equivalently, use the finite map on coarse spaces; see [Abramovich–Corti–Vistoli, Corollary 3.0.5](https://arxiv.org/pdf/math/0106211#page=11)). The marked argument shows that the finite union of these images is proper. Thus a general complex genus-two curve has no such cover of degree at most seven. Corollary 1.3 of the original manuscript gives a connected degree-eight cover for every curve.

## Original work and exact dependency

- The earlier manuscript 'The Optimal Uniform Prill Degree in Genus Two', the degree-six and degree-seven ancillary bundles, and the theta–Heisenberg support-block construction are the original work under audit. No claim of independent historical priority is made.
- The uniform upper bound is Corollary 1.3 of the [theta–Heisenberg manuscript](https://github.com/FDmd233/theta-heisenberg-prill-note/blob/main/theta_heisenberg_prill_note.tex). The new finite verification plus separating geometry establishes the lower bound without the manuscript's nonseparating predicate or omitted A7/S7 state blocks; it covers the finite degree-five case directly too.
- The bridge formulas are independently sourced from [GAP MapClass action.gi](https://raw.githubusercontent.com/gap-packages/MapClass/master/lib/action.gi).

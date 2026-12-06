[![Best One Line of Python](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/ovokai/python-oneliner-20261206/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/ovokai/python-oneliner-20261206/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

# Best One Line of Python

One line of Python that draws a 32-row Sierpinski triangle with a single
bitwise test — no recursion, no loops written out, no libraries:

```python
print('\n'.join(''.join('*' if x&y==0 else ' ' for x in range(32)) for y in range(32)))
```

The trick: the set of points `(x, y)` whose binary digits never overlap
(`x & y == 0`) *is* a Sierpinski triangle, so one `&` does the work a
fractal normally needs recursion for. Two nested comprehensions build the
32 rows; `print` joins them. It runs as written under `python3` and prints
the triangle (verified: 32 rows, first row 32 stars).

`main.ts` (Node.js, standard library only) writes this line to
`entry.txt` and verifies it, including a live `python3` run of the line.

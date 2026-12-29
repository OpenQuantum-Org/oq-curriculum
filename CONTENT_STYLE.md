# Curriculum style guide

How the OpenQuantum curriculum is written and illustrated. Chapter 0
(`src/docs/content/curriculum/0-introduction-to-atomic-physics.md`) is the
reference page: when in doubt, match it.

Rules are added only from the user's own revisions, by the "exemplar, codify,
propagate" loop in the working agreement: draft commit, user's revision
commit, rule changes proposed from the diff and approved before they land.

## Voice

- **A rigorous textbook, not marketing.** No hooks, no "this is where the magic
  happens", no roadmap lists at the top of a page, no "what to remember" recaps,
  no cheat sheets or "at a glance" tables.
- **Every word counts.** If a sentence can lose a clause without losing meaning,
  it loses it. If a paragraph restates the one before, delete it.
- **Plain words, exact meaning.** "Splits the level" is vague; say what is being
  arranged and why the energies differ. Prefer the concrete word over the
  technical-sounding one ("described by", not "labeled by").
- **Define before use.** Every symbol (n, l, j, F, Γ, δ) is explained in words the
  first time it appears, in one short phrase.
- **Lead with the physical reason**, then the formula, then the number.
- **Argue, don't assert.** Every claim follows from chapter 0 or from the step
  before it. A reader who knows only chapter 0 should be able to follow each
  "because". If an idea cannot be argued at that level (quasi-Fermi levels,
  matrix elements), replace it with one that can, or cut it. Argue a
  mechanism from what drives it, not by naming it: the diode's inversion
  "just stated no logic" until it was argued from the current, in three steps.
- **Sequential.** A short bold claim opens each paragraph; the argument
  follows; numbered steps when a derivation has several moves.
- **Diagram the hard step.** Where an argument asks the reader to picture
  something (waves adding, bands, a random walk), add a small static figure.
- **Say why it matters, in one plain line.** "This is why a narrow-linewidth
  laser is needed." beats a paragraph about what later modules build.
- **Fix a sentence by saying it straight.** "Real beams fall short of this
  maximum, but light remains a strong force on an atom," not a hedged
  "push less hard than this ideal, but the scale is right".
- **When asked to describe something, one or two sentences.** "Don't
  complicate things": a short pointer to what to look at, not a tour.

## Structure

- **One home per idea.** Each concept is explained once, on the page where it
  belongs. Other pages link to it in one sentence instead of repeating it.
  Chapter 0 owns the basics (energy levels, radiation pressure, Doppler
  cooling, molasses, repumping); later modules build on it.
- **Say where a topic continues.** When a page only introduces something,
  end with one line naming the module that covers it fully.
- **Logical order.** Introduce a thing before the things built on it (quantum
  numbers before energy levels, slowing before trapping).
- Cut sentences that only announce what the next figure or section shows.

## Names, spelling, numbers

- The platform is **OpenQuantum**, never "the reference platform".
- Write **rubidium-85** and **rubidium-87** in prose. Mention both where the
  isotope matters; OpenQuantum uses rubidium-85.
- **American spelling** (vapor, center, meter, behavior). **Red Pitaya**, two words.
- **Numbers are checked**, rubidium values against Steck's
  [Rubidium 85 D Line Data](https://steck.us/alkalidata/rubidium85numbers.pdf).
  Keep numbers that explain something (6 mm/s per photon, about 12,000 g,
  146 µK); cut decorative ones ("one part in 60 million"; a 10⁻²⁷ thermal
  factor became "heat almost never excites an atom").
- **Derive a number from the reader's inputs, in one line.** "About 1.3 MHz
  for every meter per second" became "(1 m/s)/(780 nm) ≈ 1.3 MHz".
- Round to what the argument needs.
- **Link the source, not a summary of it.** Point to the reference page or
  PDF; do not reproduce datasheet tables or add sentences restating it.

## Figures

- **Interactive over static** when the reader learns by changing something.
  Static figures match the interactive style (dark panel, KaTeX math, the
  orange/nutmeg/crimson palette).
- **One idea per figure, few controls.** Remove any slider or button that
  does not change the lesson (play speed, a fixed field strength, reset, intensity).
  Combining two plots into one with an extra slider beats two plots.
- **Minimal labels.** No hint text ("press Play"), no "not to scale" or zoom
  notes, no labels that repeat what an arrow already shows.
- **No long captions.** One line at most, saying what is shown. The surrounding
  text does the explaining.
- **Explain units and symbols before the figure**, in the text: what each
  axis or slider measures, in what unit, and what that unit means physically
  (velocity in Γ/k, about 4.7 m/s, the speed whose Doppler shift is one
  linewidth).
- **Layout:**
  - Arrows sit on the line of the object they act on (beams level with the
    atom, force and velocity arrows beside it), not stacked above or below.
  - Labels go beside the thing they name, centered on it.
  - Controls are centered, directly above what they move, stacked when there
    are two, and as wide as the axis they set.
  - A slider that crosses zero shows zero with one small, faint tick, and its
    fill starts from zero. Nothing heavier.
  - A readout is one sentence on one line that states the consequence plainly
    ("…opposes the motion: friction").
  - Even, generous spacing around controls and below the plot; nothing
    cramped against the panel edge.
- **Controls look finished:** pill buttons with clear hover, pressed, and
  focus states, and a color dot matching the plotted color when a button
  toggles something on the plot.
- **Typography in figures is correct:** primes as real superscripts (F′),
  math in KaTeX style, never ASCII stand-ins.
- **When a figure feels busy, simplify before splitting.** Remove elements
  first; split only if one idea still needs two views, and recombine once a
  single slider can carry both.
- Third-party reference figures (such as Steck's hyperfine diagram) stay, with
  attribution and a link.

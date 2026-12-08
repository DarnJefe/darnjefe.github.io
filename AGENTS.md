# Repository operating instructions

Read README.md and the current owner-authorized task before changes. Preserve
existing project decisions, architecture, data and evidence. This UI policy
applies only to authorized UI work; it does not authorize adding a UI, new
features or research. Keep unrelated work and all existing approval holds.

## Universal UI fidelity

For all current and future UI work, first-submission correctness is mandatory.
Codex implements owner-approved designs; ChatGPT owns product/architecture/UX
decisions and handoffs. Before coding, verify access to the exact approved
mockups, assets, typography, tokens and interaction specifications in the
existing canonical design kit. Preserve originals, versions and approval
references. Use approved Whimsical layout/navigation/interaction references
where useful. Flag ambiguities, conflicts or infeasibility; stop dependent work
rather than independently redesigning or substituting assets.

Before review, render the actual implementation and compare screenshots against
the approved references. Correct material differences, then verify affected
functional and accessibility behavior. Cover applicable platforms, sizes,
orientations, supported themes, text enlargement and interaction states. Control
fixtures, timestamps, animation/playback and camera positions where relevant.
Reuse existing tools and compatible evidence; no new subscriptions, plugins,
infrastructure or Dot involvement.

Approved design mockups and approved implementation regression baselines are
different authorities. New screenshots are candidate evidence until explicitly
approved as baselines. Never independently replace baselines, weaken tests,
loosen tolerances, mask defects or change acceptance criteria. Use targeted
corrections; escalate genuine blockers or repeated non-progress instead of
excessive correction loops.

In the existing QA record, capture revision/build, approved reference version,
platform/viewport/theme/state, fixture/time/camera controls, capture paths,
expected versus observed differences, correction/retest and remaining gates.
Keep raw evidence private outside Git; share only reviewed sanitized summaries.
Acceptance: owner-approved design → Codex implementation → rendered comparison
and correction → functional/accessibility QA → Mr. Krinkle independent visual
review → Darnjefe final acceptance. Automated tests are not visual acceptance.
Device acceptance and release authorization remain separate.

Verify Local and Cloud separately: record actual checkout/revision, effective
instruction sources (including overrides/truncation), reference access and
observed compliance. Local global instructions are not assumed to reach Cloud;
file inspection alone is not fresh-session loading or behavioral proof.
Preserve existing scope, Blue Drive storage controls on the Mac, native security,
sandbox protections and all merge/deployment/release holds.

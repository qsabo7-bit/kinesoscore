import { BRAND } from './brand.js'

export const TRAIN_DISCLAIMER =
  'Educational templates — not medical advice, personal coaching, or official military PT. Stop for sharp pain, dizziness, or chest pain and seek qualified care.'

const SCORE = BRAND.scoreName

/** @type {Array<{ id: string, title: string, hook: string, blurb: string, cadence: string, entryId: string, topicIds: string[] }>} */
export const TRAIN_PILLARS = [
  {
    id: 'score',
    title: SCORE,
    hook: 'Strength and running together.',
    blurb: `Train both sides, then retest the composite.`,
    cadence: '4 days / week',
    featured: true,
    entryId: 'score',
    topicIds: ['score'],
  },
  {
    id: 'strength',
    title: 'Strength',
    hook: 'Squat, bench, deadlift.',
    blurb: 'Templates for the three lifts, using estimated 1RM as a ceiling.',
    cadence: '4 days / week',
    featured: true,
    entryId: 'strength',
    topicIds: ['strength', 'squat', 'bench', 'deadlift'],
  },
  {
    id: 'endurance',
    title: 'Endurance',
    hook: 'Easy miles first.',
    blurb: 'Mostly easy running, then retest the same distance.',
    cadence: '3–4 days / week',
    featured: true,
    entryId: 'running',
    topicIds: ['running', 'vo2'],
  },
  {
    id: 'assessments',
    title: 'Tests & WODs',
    hook: 'Practice how you test.',
    blurb: 'Push-ups, pull-ups, Fran, Murph, and Cindy.',
    cadence: '2–4 days / week',
    featured: true,
    entryId: 'pushups',
    topicIds: ['pushups', 'pullups', 'fran', 'murph', 'cindy'],
  },
  {
    id: 'military',
    title: 'Military',
    hook: 'Unofficial event practice.',
    blurb: 'AFT, PFRA, PFT, and PRT — not official PT.',
    cadence: '3–5 days / week',
    entryId: 'army-aft',
    topicIds: ['army-aft', 'air-force-pfra', 'marine-pft', 'navy-prt'],
  },
  {
    id: 'body',
    title: 'Fuel',
    hook: 'Eat to train, not crash.',
    blurb: 'BMR and TDEE as fuel context — not a diet plan.',
    cadence: 'Daily habits',
    entryId: 'body',
    topicIds: ['body'],
  },
]

const RELATED_WODS = [
  { tab: 'train-pushups', label: 'Push-ups' },
  { tab: 'train-pullups', label: 'Pull-ups' },
  { tab: 'train-fran', label: 'Fran' },
  { tab: 'train-murph', label: 'Murph' },
  { tab: 'train-cindy', label: 'Cindy' },
]

const RELATED_MILITARY = [
  { tab: 'train-army-aft', label: 'Army AFT' },
  { tab: 'train-air-force-pfra', label: 'Air Force PFRA' },
  { tab: 'train-marine-pft', label: 'Marine PFT' },
  { tab: 'train-navy-prt', label: 'Navy PRT' },
]

function relatedExcept(selfTab, rows, extra = []) {
  return [...rows.filter((row) => row.tab !== selfTab), ...extra]
}

function plan(name, days, who, week) {
  return { name, days, who, week }
}

const WARMUP_LIFT =
  '5–8 min easy (walk, bike, or empty bar), then 2–3 lighter ramp-up sets. New to the lift? Empty bar until 3 × 5 is clean, then add the smallest plates.'
const WARMUP_RUN =
  '3–5 min walk, then a few minutes easy jogging before any faster work. Finish faster sessions with 3–5 min easy.'
const PROGRESS_LIFT =
  'When every prescribed rep is clean with about 2 reps in reserve, add 2.5–5 lb next time. If you grind or miss twice, keep the same load or drop 5–10% for a week. Retest a 3–5RM in week 5 or 6 — not a grind max.'
const PROGRESS_RUN =
  'Keep most minutes conversational. Add about 5–10 min to the longest easy run each week, or ~10% more weekly time — not both. If easy runs stop feeling easy, hold the time for a week. Retest the same course in week 5 or 6.'
const PROGRESS_CALI =
  'Most sets stay at about 40–60% of your last test (or 2+ reps in reserve). Add 1–2 reps or one set per week. Daily pull-up or push-up volume should stay near 5× your current best strict set, not a new max. Retest in week 5 or 6.'

function session(day, title, items = []) {
  return { day, title, items: items || [] }
}

function item(name, work, rest = '', notes = '') {
  return { name, work, rest, notes }
}

export const TRAIN_TOPICS = [
  {
    id: 'score',
    slug: 'score',
    tab: 'train-score',
    title: SCORE,
    lead: `The composite averages recreational strength and running percentiles. Neither side can hide the other — so the plan always includes both.`,
    calculatorTab: 'scoring',
    calculatorLabel: `Open ${SCORE}`,
    guideTab: 'fitness-score',
    guideLabel: `How ${SCORE} works`,
    sourceIds: [
      'fpc-score',
      'epley',
      'riegel',
      'recreational-strength',
      'runrepeat',
      'acsm-resistance',
      'seiler-polarized',
      'concurrent-training',
    ],
    teaching: [
      'Treat the score as a retest, not a daily grade. Most people should retest every 4–6 weeks with the same lifts and the same run distance.',
      'If strength percentile lags, bias the week toward squat/bench/deadlift quality (ACSM progression). If running lags, protect easy conversational mileage before adding intensity (Seiler).',
      'Hard running can blunt strength gains when both are high (Wilson et al.). Keep same-day runs easy, and keep intervals off deadlift days.',
      'Bodyweight is in the strength model — large weight changes move relative scores even if the bar stays the same.',
    ],
    warmup: WARMUP_LIFT,
    progress: `${PROGRESS_LIFT} Keep same-day runs easy. Add ~5 min to easy running each week, not interval volume.`,
    block: '5 weeks of training, then retest the same lifts and the same run in week 6.',
    plans: [
      plan(
        'Foundation',
        '4 days / week · 5-week block',
        'Newer trainees, or anyone rebuilding consistency.',
        [
          session('Day 1', 'Squat + easy', [
            item('Squat', '3 × 5', '3 min', 'Leave ~2 reps in reserve.'),
            item('Easy run or walk-run', '20–30 min', '', 'Conversational. Full sentences.'),
          ]),
          session('Day 2', 'Bench + pull', [
            item('Bench press', '3 × 5', '3 min', 'Leave ~2 reps in reserve.'),
            item('Row or pull-up practice', '3 × 6–10', '2 min'),
          ]),
          session('Day 3', 'Deadlift + easy', [
            item('Deadlift', '3 × 3 (or 1 × 5 if recovery is poor)', '3 min', 'Stop if the back rounds.'),
            item('Easy run', '30–40 min', '', 'Last 10 minutes no faster than the first.'),
          ]),
          session('Day 4', 'Squat (lighter) + strides', [
            item('Squat', '3 × 5 @ a little less than Day 1', '3 min', 'Same depth. Practice, not a PR.'),
            item('Strides', '4 × 15 s', '', 'Walk back. Not intervals.'),
          ]),
        ],
      ),
      plan(
        'Build',
        '4 days / week · 5-week block',
        'When Foundation feels repeatable for 3+ weeks.',
        [
          session('Day 1', 'Squat', [
            item('Squat', '4 × 5', '3 min', 'Leave ~2 reps in reserve. No running today.'),
          ]),
          session('Day 2', 'Bench + easy run', [
            item('Bench press', '3 × 5 then 1 × 8', '3 min / 2 min', 'The 8 is easier. Leave reps in reserve.'),
            item('Easy run', '30–40 min', '', 'Conversational.'),
          ]),
          session('Day 3', 'Deadlift', [
            item('Deadlift', '3 × 3', '3 min', 'Quality over extra sets.'),
          ]),
          session('Day 4', 'Squat + run quality', [
            item('Squat', '3 × 5 @ a bit under Day 1', '3 min'),
            item('Run', '5 × 3 min at recent 5K effort / 3 min easy', '', 'Hard but controlled. Not a race.'),
          ]),
        ],
      ),
    ],
    retest:
      'Retest squat, bench, deadlift, and a 5K (or the same run you used last time) in the same week. Open the calculator before changing the plan.',
    related: [
      { tab: 'train-strength', label: 'Strength plans' },
      { tab: 'train-running', label: 'Running plans' },
      { tab: 'train-squat', label: 'Squat' },
    ],
  },
  {
    id: 'strength',
    slug: 'strength',
    tab: 'train-strength',
    title: 'Strength',
    lead: 'Estimate 1RM from a hard-but-clean set. Use that number as a ceiling — not something to max every session.',
    calculatorTab: 'strength',
    calculatorLabel: 'Open Strength calculator',
    guideTab: 'one-rep-max',
    guideLabel: 'Epley 1RM explained',
    sourceIds: [
      'epley',
      'recreational-strength',
      'strength-level-context',
      'strength-age-decline',
      'acsm-resistance',
      'rpe-rir',
    ],
    teaching: [
      'Add load when every prescribed rep is clean (progressive overload). Leave about 2 reps in reserve so form holds (Zourdos RPE/RIR).',
      'Rest ~3 minutes on squat, bench, and deadlift. ACSM strength work on multi-joint lifts uses longer rests than isolation circuits.',
      'Age-related strength decline is documented — older lifters should bias recovery (sleep, rest days) over extra volume.',
      'SBD total is the sum of the three lifts. Weakest lift usually deserves the first extra set, not a fourth day of the strongest lift.',
    ],
    warmup: WARMUP_LIFT,
    progress: PROGRESS_LIFT,
    block: '5 weeks of training, then a 3–5RM in week 6 on the Strength calculator.',
    plans: [
      plan(
        'Foundation',
        '4 days / week · 5-week block',
        'Learn the three lifts. Squat and bench twice; deadlift once.',
        [
          session('Day 1', 'Squat + bench', [
            item('Squat', '3 × 5', '3 min', 'Full depth you can own. Leave ~2 reps in reserve.'),
            item('Bench press', '3 × 5', '3 min', 'Leave ~2 reps in reserve.'),
          ]),
          session('Day 2', 'Deadlift + row', [
            item('Deadlift', '3 × 3', '3 min', 'Reset each rep if the back rounds.'),
            item('Row', '3 × 8–12', '2 min'),
          ]),
          session('Day 3', 'Rest or walk', [
            item('Easy walk', '20–40 min', '', 'Optional. Not a workout PR.'),
          ]),
          session('Day 4', 'Squat + bench (repeat)', [
            item('Squat', '3 × 5', '3 min', 'Match Day 1 depth. Add load only if Day 1 was clean.'),
            item('Bench press', '3 × 5', '3 min'),
            item('Optional split squat', '2 × 8/side', '2 min'),
          ]),
        ],
      ),
      plan(
        'Build / test prep',
        '4 days / week · 5-week block',
        'When 3 × 5 is stable. Week 6 is a 3–5RM, not a grind max.',
        [
          session('Days 1 and 4', 'Squat + bench', [
            item('Squat', '4 × 5 @ ~70–75% estimated 1RM', '3 min', 'Epley is a ceiling.'),
            item('Bench press', '4 × 5 @ ~70–75%', '3 min'),
          ]),
          session('Day 2', 'Deadlift', [
            item('Deadlift', '5 × 3 @ ~70–75%', '3 min', 'Stop if the back rounds.'),
            item('Row', '3 × 8–12', '2 min'),
          ]),
          session('Week 5', 'Heavier singles/triples', [
            item('Each lift', 'Work up to a clean 3, not a miss', '3–4 min', 'No missed reps.'),
          ]),
          session('Week 6', 'Retest', [
            item('3–5RM each lift', 'Then estimate 1RM with Epley', '', 'Stop a set before form breaks.'),
          ]),
        ],
      ),
    ],
    retest: 'Use the Strength calculator after a 3–5 RM or a conservative single. Compare to recreational percentile bands, not meet records.',
    related: [
      { tab: 'train-squat', label: 'Squat' },
      { tab: 'train-bench', label: 'Bench' },
      { tab: 'train-deadlift', label: 'Deadlift' },
    ],
  },
  {
    id: 'squat',
    slug: 'squat',
    tab: 'train-squat',
    title: 'Squat',
    lead: 'A squat that you can repeat with the same depth is worth more than a bounced PR. Percentiles on this site use bodyweight-ratio standards.',
    calculatorTab: 'strength',
    calculatorLabel: 'Log a squat set',
    guideTab: 'one-rep-max',
    guideLabel: '1RM / Epley',
    sourceIds: [
      'epley',
      'recreational-strength',
      'strength-level-context',
      'acsm-resistance',
      'rpe-rir',
    ],
    teaching: [
      'Brace before you descend. Knees track over mid-foot. Stand all the way up — no short hip lockout.',
      'If depth changes session to session, the 1RM estimate is off. Pick a depth and film from the side once a week.',
      'High-bar, low-bar, and goblet squat all count as training. Use the same style you will test (specificity).',
      'Leave ~2 reps in reserve. Add load only when every rep at that depth is clean.',
    ],
    warmup: WARMUP_LIFT,
    progress: PROGRESS_LIFT,
    block: '5 weeks, then a 3–5RM squat in week 6.',
    plans: [
      plan('Foundation', '2 days / week · 5-week block', 'A repeatable depth, twice a week.', [
        session('A', 'Primary', [
          item('Squat', '3 × 5', '3 min', 'Same depth every set.'),
          item('Split squat or step-up', '2 × 8/side', '2 min'),
        ]),
        session('B', 'Second squat day', [
          item('Squat', '3 × 5 @ a little less than A', '3 min'),
          item('Pause squat or goblet squat', '3 × 5–8', '2–3 min', '2-second pause if using a bar.'),
        ]),
      ]),
      plan('Build', '2 days / week · 5-week block', 'When 3 × 5 is stable. Not 5 × 5 every session.', [
        session('A', 'Strength', [
          item('Squat', '4 × 5 @ ~70–80% estimated 1RM', '3 min', 'Leave ~2 reps in reserve.'),
        ]),
        session('B', 'Speed / control', [
          item('Lighter squat', '5 × 3 explosive but controlled', '2 min', 'About 60–65% estimated 1RM.'),
          item('Split squat', '2 × 8/side', '2 min'),
        ]),
      ]),
    ],
    retest: 'A 5RM or 3RM, then Epley. Retest the same variation.',
    related: [
      { tab: 'train-strength', label: 'Strength' },
      { tab: 'train-deadlift', label: 'Deadlift' },
    ],
  },
  {
    id: 'bench',
    slug: 'bench',
    tab: 'train-bench',
    title: 'Bench press',
    lead: 'Touch the chest (or the same board) every rep. Unstable elbows and bouncing inflate Epley estimates.',
    calculatorTab: 'strength',
    calculatorLabel: 'Log a bench set',
    guideTab: 'one-rep-max',
    guideLabel: '1RM / Epley',
    sourceIds: [
      'epley',
      'recreational-strength',
      'strength-level-context',
      'acsm-resistance',
      'rpe-rir',
    ],
    teaching: [
      'Plant feet, squeeze the bar, lower with control, press back toward the rack — not toward the feet.',
      'If shoulders complain, lower volume before lowering range of motion. Dumbbell press is a valid substitute for training days.',
      'Pulling (rows, pull-ups) keeps the shoulder girdle honest. Pair bench days with a pull.',
      'Leave ~2 reps in reserve on the main sets. 3 × 5 and 5 × 5 are strength-range work, not a burnout.',
    ],
    warmup: WARMUP_LIFT,
    progress: PROGRESS_LIFT,
    block: '5 weeks, then a 3–5RM bench in week 6.',
    plans: [
      plan('Foundation', '2 days / week · 5-week block', 'Full-range press, twice a week, always with a pull.', [
        session('A', 'Primary', [
          item('Bench press', '3 × 5', '3 min', 'Touch the same point every rep.'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
        session('B', 'Volume', [
          item('Bench or dumbbell press', '3 × 8', '2 min', 'Leave ~2 reps in reserve.'),
          item('Push-ups', '2 sets of ~50% of your last max', '90 s'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
      ]),
      plan('Build', '2 days / week · 5-week block', 'When 3 × 5 is crisp.', [
        session('A', 'Heavy', [
          item('Bench press', '4 × 5 @ ~70–80% estimated 1RM', '3 min'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
        session('B', 'Reps', [
          item('Bench press', '3 × 8 @ easier than A', '2 min'),
          item('Push-ups', '3 sets short of failure', '90 s'),
        ]),
      ]),
    ],
    retest: '3–5 RM on the same bar path. Convert with Epley; do not chase a gym-max every week.',
    related: [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'train-strength', label: 'Strength' },
    ],
  },
  {
    id: 'deadlift',
    slug: 'deadlift',
    tab: 'train-deadlift',
    title: 'Deadlift',
    lead: 'A deadlift is a hinge you pick up and put down. Rounding under load is not a personality trait — it is a stop signal.',
    calculatorTab: 'strength',
    calculatorLabel: 'Log a deadlift set',
    guideTab: 'one-rep-max',
    guideLabel: '1RM / Epley',
    sourceIds: [
      'epley',
      'recreational-strength',
      'strength-age-decline',
      'acsm-resistance',
      'rpe-rir',
    ],
    teaching: [
      'Bar over mid-foot, shins close, back set, push the floor away. Lock the hips and knees together at the top.',
      'Conventional and sumo are both valid. Test the stance you train (specificity).',
      'Deadlifts are expensive. Three quality sets beat six sloppy ones. Age-related recovery costs are documented — take them seriously.',
    ],
    warmup: WARMUP_LIFT,
    progress:
      'Add 5–10 lb to the top set when all reps are clean. Prefer 3 × 3 over 3 × 5 once the bar is heavy. If the back rounds, it is a miss — drop load. Retest a conservative 3RM in week 6.',
    block: '5 weeks, then a conservative 3RM in week 6.',
    plans: [
      plan('Foundation', '1–2 days / week · 5-week block', 'Groove without frying the back.', [
        session('A', 'Primary', [
          item('Deadlift', '3 × 3', '3 min', 'Reset each rep. Leave ~2 reps in reserve.'),
        ]),
        session('B (optional, lighter)', 'Light hinge', [
          item('Romanian deadlift', '3 × 6–8', '2 min', 'Much lighter than day A. Not a second max.'),
        ]),
      ]),
      plan('Build', '1–2 days / week · 5-week block', 'When 3 × 3 is locked in.', [
        session('A', 'Strength', [
          item('Deadlift', '5 × 3 @ ~70–80% estimated 1RM', '3 min'),
        ]),
        session('B', 'Speed / light', [
          item('Deadlift', '5 × 2 @ ~60%', '2 min', 'Crisp lockouts. Stop fresh.'),
        ]),
      ]),
    ],
    retest: 'A conservative 3RM or 1RM. If the back rounds, it is not a test — it is a miss.',
    related: [
      { tab: 'train-squat', label: 'Squat' },
      { tab: 'train-strength', label: 'Strength' },
    ],
  },
  {
    id: 'running',
    slug: 'running',
    tab: 'train-running',
    title: 'Running',
    lead: 'Race predictions on this site use the Riegel model. Training should mostly be easy enough that those predictions can come true.',
    calculatorTab: 'running',
    calculatorLabel: 'Open Running calculator',
    guideTab: null,
    guideLabel: '',
    sourceIds: [
      'riegel',
      'runrepeat',
      'age-band-medians',
      'seiler-polarized',
      'acsm-quantity',
      'tanaka-seals',
    ],
    teaching: [
      'Most weekly time should be conversational — roughly four easy minutes for every hard minute (Seiler). ACSM also wants a mix of moderate work plus a little vigorous work, not a weekly race.',
      'Convert a recent 5K with Riegel before writing paces for 10K or half marathon. If you have not raced, use an honest time trial, not a hope.',
      'Increase weekly running time by a little, not a leap. If easy runs get faster without trying, you are adapting — do not immediately add intervals.',
      'Endurance declines with age even in trained people (Tanaka & Seals). Older runners should protect recovery more than they protect interval volume.',
    ],
    warmup: WARMUP_RUN,
    progress: PROGRESS_RUN,
    block: '5 weeks of training, then the same 5K (or time trial) in week 6.',
    plans: [
      plan('Foundation', '3 days / week · 5-week block', 'Aerobic base. Walk-run is valid.', [
        session('Day 1', 'Easy', [
          item('Easy run or walk-run', '20–30 min', '', 'Talk in full sentences.'),
        ]),
        session('Day 2', 'Easy + strides', [
          item('Easy run', '25–35 min'),
          item('Strides', '4 × 15 s', '', 'Walk back. Form, not a sprint session.'),
        ]),
        session('Day 3', 'Longest easy', [
          item('Easy run or walk-run', '35–50 min', '', 'Add ~5 min each week if the last run felt easy.'),
        ]),
      ]),
      plan('5K block', '4 days / week · 5-week block', 'After Foundation feels ordinary. One quality day only.', [
        session('Day 1', 'Easy', [item('Easy', '30–40 min', '', 'Conversational.')]),
        session('Day 2', 'Quality (5K effort)', [
          item(
            'Intervals',
            '5 × 3 min at recent 5K effort / 3 min easy jog',
            '',
            'Hard but controlled. If you cannot talk a few words, it is too fast.',
          ),
        ]),
        session('Day 3', 'Easy', [item('Easy', '30–40 min')]),
        session('Day 4', 'Long easy', [
          item('Easy', '45–60 min', '', 'Still conversational. This is the volume that makes the 5K possible.'),
        ]),
      ]),
    ],
    retest: 'Race or time-trial the same course. Then open the Running calculator for equivalent distances.',
    related: [
      { tab: 'train-vo2', label: 'VO₂ / Fitness Age' },
      { tab: 'train-score', label: SCORE },
    ],
  },
  {
    id: 'vo2',
    slug: 'vo2',
    tab: 'train-vo2',
    title: 'VO₂ max',
    lead: 'Cooper (12-minute run/walk) and Rockport (1-mile walk) estimate VO₂. ACSM/Cooper Institute tables then place that number among age–sex norms. Fitness Age is that comparison, not a diagnosis.',
    calculatorTab: 'vo2max',
    calculatorLabel: 'Open VO₂ calculator',
    guideTab: 'vo2max-guide',
    guideLabel: 'VO₂ max explained',
    sourceIds: [
      'cooper-vo2',
      'rockport-vo2',
      'vo2-norms',
      'acsm-quantity',
      'seiler-polarized',
      'helgerud-vo2',
    ],
    teaching: [
      'You do not train VO₂ by repeating the Cooper test every week. You train it with easy volume plus a little hard work (ACSM + Seiler), then retest the same protocol.',
      'Rockport is the better field test if running intervals are not yet appropriate. Walk honestly; do not jog the test and still call it Rockport.',
      'Fitness Age uses the same ACSM/Cooper Institute cardiorespiratory norms. Improving VO₂ is how that number moves.',
      'Longer hard intervals (about 4 × 4 min) raise VO₂ more than easy jogging or tiny sprints alone (Helgerud et al.). Use them after a base, once a week.',
    ],
    warmup: WARMUP_RUN,
    progress:
      'Weeks 1–3: only easy work, add ~5 min to a session if it felt easy. Weeks 4–8: keep easy days easy, and complete all interval recoveries — if you cannot, shorten the hard bouts, not the rest. Cooper or Rockport in week 8, not every week.',
    block: '3 weeks easy base, 4 weeks with one VO₂ session, then retest the same field test.',
    plans: [
      plan('Base', '3 days / week · 3 weeks', 'Do this first. Strides are form, not the VO₂ workout.', [
        session('Days 1 and 2', 'Easy', [
          item('Easy run or brisk walk', '25–40 min', '', 'Conversational. Nose breathing if you can.'),
        ]),
        session('Day 3', 'Easy + strides', [
          item('Easy', '30 min'),
          item('Strides', '6 × 20 s slightly quicker', '', 'Full easy recoveries.'),
        ]),
      ]),
      plan('VO₂ block', '3 days / week · 4 weeks', 'One hard day. Then Cooper or Rockport.', [
        session('Day 1', 'Easy', [item('Easy run or walk', '30–40 min')]),
        session('Day 2', 'VO₂ intervals', [
          item(
            'Hard bouts',
            '4 × 4 min hard / 3 min easy jog or walk',
            '',
            'Hard = “a few words only.” If form or breathing falls apart, 4 × 3 min is enough.',
          ),
        ]),
        session('Day 3', 'Easy', [item('Easy', '30–45 min', '', 'Must feel easier than Day 2.')]),
        session('After week 4', 'Retest', [
          item('Cooper 12-min or Rockport mile', 'Same protocol as last time', '', 'Easy 20 min two days before. Sleep like a training day.'),
        ]),
      ]),
    ],
    retest: 'Same protocol as last time. Open VO₂, then Fitness Age if you want the age comparison.',
    related: [
      { tab: 'train-running', label: 'Running' },
      { tab: 'fitness-age', label: 'Fitness Age calculator' },
    ],
  },
  {
    id: 'body',
    slug: 'body',
    tab: 'train-body',
    title: 'Fuel',
    lead: 'Mifflin–St Jeor estimates resting burn. TDEE multiplies by activity. BMI is a population screening tool. None of these is a meal plan.',
    calculatorTab: 'bmr',
    calculatorLabel: 'Open BMR calculator',
    guideTab: null,
    guideLabel: '',
    sourceIds: ['mifflin-st-jeor', 'tdee-activity', 'issn-protein'],
    teaching: [
      'Fuel the training you actually do. Chronic low intake plus heavy lifting or running is how people stall and get hurt.',
      'If you lift, research summaries (ISSN) often land near ~1.4–2.0 g of protein per kg bodyweight per day. That is context, not a personal meal plan.',
      'If bodyweight changes, relative strength scores on this site will move even when the bar does not.',
      'BMI categories are blunt screening bands. Use them as context, then train.',
    ],
    warmup: 'Nothing to warm up. Eat and sleep like they are part of the session.',
    progress:
      'If the bar is not going up and runs feel empty, eat at TDEE or a little above for a few weeks. Protein around ~1.6 g/kg/day is a research average, not a personal prescription. Recalculate TDEE when bodyweight or activity changes a lot.',
    block: 'Follow this whenever you are in a 5–6 week training block.',
    plans: [
      plan('Training fuel', 'Daily · during a 5-week block', 'Support the work. Not a crash diet.', [
        session('Each training day', 'Eat for the session', [
          item(
            'Protein-containing meal',
            'Near training, a normal plate with protein',
            '',
            'ISSN range ~1.4–2.0 g/kg/day is context, not a meal plan.',
          ),
          item('Carbs around harder days', 'Rice, fruit, bread, potatoes — whatever you tolerate', '', 'Especially before VO₂ or 5K quality days.'),
          item('Sleep', '7–9 hours, same window most nights', '', 'This is recovery, not a bonus.'),
        ]),
        session('If strength is the goal', 'Do not cut hard', [
          item('Aim near TDEE or a small surplus', 'From the BMR calculator', '', 'A deficit plus heavy lifting is how people stall.'),
        ]),
      ]),
    ],
    retest: 'Recalculate BMR/TDEE if bodyweight or activity level changes a lot. Do not retest BMI weekly as a score.',
    related: [
      { tab: 'bmi', label: 'BMI calculator' },
      { tab: 'train-score', label: SCORE },
    ],
  },
  {
    id: 'pushups',
    slug: 'push-ups',
    tab: 'train-pushups',
    title: 'Max push-ups',
    lead: 'The on-site test is max reps in one minute. Training is frequent submaximal sets, not a daily minute-to-failure.',
    calculatorTab: 'max-pushups',
    calculatorLabel: 'Open Max Push-ups',
    guideTab: null,
    guideLabel: '',
    sourceIds: ['acsm-resistance', 'acsm-quantity', 'rpe-rir'],
    teaching: [
      'Keep a rigid body line. Chest to the standard you will test (depth, lockout). Knee push-ups are valid training if they keep that line — specificity.',
      'Muscular endurance improves with frequent submaximal sets, not a daily minute-to-failure (ACSM). Stop ~2+ reps before form breaks.',
      'Pair with pulling so the shoulders last.',
    ],
    warmup: '2 min easy plank or wall push-ups, then 1 easy set at half volume.',
    progress: PROGRESS_CALI,
    block: '5 weeks, then the same 1-minute test in week 6.',
    plans: [
      plan('Foundation', '4 days / week · 5-week block', 'Submax practice plus a pull. Not a daily max.', [
        session('Days 1, 2, 4', 'Practice', [
          item('Push-ups', '5 sets at ~40–60% of your last 1-minute test', '1–2 min', 'Last rep still looks like the first.'),
          item('Row or band pull-apart', '3 × 10–15', '90 s', 'Shoulders last longer with a pull.'),
        ]),
        session('Day 3', 'Slightly harder', [
          item('Push-ups', '3 easy sets, then 1 set a bit closer to the test', '2 min', 'Still stop before form breaks. Add 1–2 reps here each week.'),
        ]),
      ]),
      plan('Test week', '1 week', 'After 5 weeks of Foundation.', [
        session('Early week', 'Normal volume', [
          item('Push-ups', '3–4 submax sets', '', 'No test today.'),
        ]),
        session('2 days out', 'Light', [item('Push-ups', '2 easy sets', '')]),
        session('Test day', '1-minute max', [
          item('Same standard as last time', 'Log it on Max Push-ups', ''),
        ]),
      ]),
    ],
    retest: 'Same 1-minute protocol. Do not test on a wrecked shoulder day.',
    related: relatedExcept('train-pushups', RELATED_WODS),
  },
  {
    id: 'pullups',
    slug: 'pull-ups',
    tab: 'train-pullups',
    title: 'Max pull-ups',
    lead: 'The on-site test is max reps in one minute. Dead hangs and half reps do not count in training if they will not count on test day.',
    calculatorTab: 'max-pullups',
    calculatorLabel: 'Open Max Pull-ups',
    guideTab: null,
    guideLabel: '',
    sourceIds: ['acsm-resistance', 'rpe-rir', 'recreational-strength'],
    teaching: [
      'Chin over bar, full hang between reps if that is your standard. Strict first; kipping only if your test allows it (this site’s test is a capacity test — train strict).',
      'If you cannot do one, use rows, negatives, or band-assisted reps. Strength is specific — get to one clean rep before you chase a minute test.',
      'Grip and elbows need rest. Three quality days beat seven junk days. Leave 2+ reps in reserve on training sets.',
    ],
    warmup: 'Dead hangs 10–20 s, then 1 easy set of rows or assisted pull-ups.',
    progress: `${PROGRESS_CALI} If you cannot do one strict pull-up, add a rep of negatives or reduce band assistance every week.`,
    block: '5 weeks, then the same 1-minute test in week 6.',
    plans: [
      plan('Foundation', '3 days / week · 5-week block', 'From zero toward sets of 5. Total reps ~5× your best set.', [
        session('Each day', 'Practice', [
          item('Pull-ups or assisted', '5 × 2–6', '2 min', 'Leave 2+ reps in reserve. Stop at ~5× your current best set for the day.'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
      ]),
      plan('Build', '3 days / week · 5-week block', 'When you have 5+ strict. Density, not endless long sets.', [
        session('A', 'Volume', [
          item('Pull-ups', '6 × 3–5', '2 min', 'Add a rep to a set when all sets are clean.'),
        ]),
        session('B', 'Density (closer to the 1-minute test)', [
          item('Pull-ups', '4 × half your last test, 60–90 s rest', '', 'Shorter rest over the block, not more grinding.'),
        ]),
        session('C', 'Easy', [
          item('Pull-ups', '5 × 2–4', '2 min', 'Must feel easier than A and B.'),
        ]),
      ]),
    ],
    retest: '1-minute max, same hang standard. Log it on Max Pull-ups.',
    related: relatedExcept('train-pullups', RELATED_WODS),
  },
  {
    id: 'fran',
    slug: 'fran',
    tab: 'train-fran',
    title: 'Fran',
    lead: '21-15-9 thrusters and pull-ups for time. Rx standards live on the calculator. Training is cycling a barbell and pulling — not a weekly Fran.',
    calculatorTab: 'fran',
    calculatorLabel: 'Open Fran calculator',
    guideTab: 'fran-guide',
    guideLabel: 'What is Fran?',
    sourceIds: ['acsm-quantity', 'acsm-resistance', 'rpe-rir'],
    teaching: [
      'Fran is a short, hard glycolytic test. ACSM treats that as vigorous work — a retest, not a weekly workout.',
      'Thruster load should be something you can cycle unbroken at 21 when fresh if you want a serious Rx attempt. Otherwise scale the bar.',
      'Practice partitions (e.g. 7-7-7) before you try a hero pace. Redlining in week one teaches panic, not pacing.',
      'Pull-up capacity is often the limiter. Train strict volume on other days, leaving reps in reserve.',
    ],
    warmup: WARMUP_LIFT,
    progress:
      'Scale the bar so 7 thrusters are crisp. Add 5 lb only when 5 × 7 is easy. Pull-up volume ≤ 5× your best strict set. One couplet day, not a weekly Fran. Timed Fran in week 6.',
    block: '5 weeks of pieces, then one timed Fran in week 6.',
    plans: [
      plan('Foundation', '3 days / week · 5-week block', 'Strength + density + easy engine. Not a weekly Fran.', [
        session('A', 'Thruster strength', [
          item('Thrusters or front squat + press', '5 × 5 at a load you could do 8', '2 min', 'Leave reps in reserve.'),
        ]),
        session('B', 'Pull-up density', [
          item('Pull-ups', '5 × 3–6', '2 min', 'Stop ~2 reps early. Total ≤ 5× your best set.'),
          item('Easy bike or run', '15–25 min'),
        ]),
        session('C', 'Couplet (not Fran)', [
          item('7 thrusters + 7 pull-ups', '4–6 rounds, 2 min rest', '', 'Sustainable. If you redline, scale the bar or jump pull-ups.'),
        ]),
      ]),
      plan('Test prep', '2 weeks', 'After Foundation. One timed attempt.', [
        session('Week 1', 'Longer couplet', [
          item('12 thrusters + 12 pull-ups', '4 rounds easy-moderate', '2 min'),
        ]),
        session('Week 2', 'Test', [
          item('Fran for time', 'Same Rx or Scaled you will log', '', 'One attempt. Then open the calculator.'),
        ]),
      ]),
    ],
    retest: 'One timed Fran. Log Rx or Scaled on the calculator — do not mix standards.',
    related: relatedExcept('train-fran', RELATED_WODS),
  },
  {
    id: 'murph',
    slug: 'murph',
    tab: 'train-murph',
    title: 'Murph',
    lead: 'Mile, 100 pull-ups, 200 push-ups, 300 squats, mile. Vest is Rx. Partition (Cindy-style 20 rounds of 5/10/15) is how most people finish.',
    calculatorTab: 'murph',
    calculatorLabel: 'Open Murph calculator',
    guideTab: 'murph-guide',
    guideLabel: 'What is Murph?',
    sourceIds: ['acsm-quantity', 'seiler-polarized', 'riegel', 'acsm-resistance'],
    teaching: [
      'The miles are running. If you cannot run two easy miles in training, do not add a vest on test day. Most running minutes stay conversational (Seiler / ACSM).',
      'Partition the middle. Unbroken “chipper” style is a choice, not a requirement.',
      'Push-up volume is the usual breakdown. Train submaximal push-ups across the week — muscular endurance, not daily failure.',
    ],
    warmup: WARMUP_RUN,
    progress:
      'Cap a calisthenics day at about 5× your current best strict set per movement. Add 1–2 mixed rounds per week, not a surprise 20. Vest only if two easy miles and 10 partitioned rounds already feel repeatable. Full Murph in week 6, same standard you trained.',
    block: '5 weeks of pieces, then one partitioned Murph in week 6.',
    plans: [
      plan('Foundation', '3 days / week · 5-week block', 'Pieces, scaled to you — not 50–80 pull-ups on day one.', [
        session('A', 'Run', [
          item('Easy', '25–40 min', '', 'You need two miles on test day. Build this first.'),
        ]),
        session('B', 'Calisthenics (capped)', [
          item('Pull-ups', 'Total ~3–5× your best strict set, in easy sets', '90 s', 'Assisted is valid.'),
          item('Push-ups', 'Total ~3–5× your best set', '90 s'),
          item('Squats', '50–100 easy', '60 s'),
        ]),
        session('C', 'Partitioned mixed', [
          item('5 pull-ups / 10 push-ups / 15 squats', 'Start at 4–8 rounds you can sustain', '', 'Add 1–2 rounds next week if form held.'),
        ]),
      ]),
      plan('Test prep', '4 weeks', 'One longer mixed piece plus running. Vest last, if at all.', [
        session('Weekly running', 'Two easy runs', [
          item('Easy', '30–45 min twice', '', 'At least one run should approach 2 miles continuous.'),
        ]),
        session('Weekly mixed', 'Toward 20 rounds', [
          item('Cindy-style 5/10/15', 'Add rounds toward 12–20', '', 'No vest until 10+ rounds feel repeatable.'),
        ]),
        session('Week 4', 'Dress rehearsal or test', [
          item('Partitioned Murph', 'Same vest standard you will log', '', 'Stop the calisthenics if form collapses; finish the miles easy.'),
        ]),
      ]),
    ],
    retest: 'Full Murph, vest or not — log the same standard you trained.',
    related: relatedExcept('train-murph', RELATED_WODS, [
      { tab: 'train-running', label: 'Running' },
    ]),
  },
  {
    id: 'cindy',
    slug: 'cindy',
    tab: 'train-cindy',
    title: 'Cindy',
    lead: 'AMRAP 20 minutes: 5 pull-ups, 10 push-ups, 15 squats. Leftover reps matter on this site — log them.',
    calculatorTab: 'cindy',
    calculatorLabel: 'Open Cindy calculator',
    guideTab: 'cindy-guide',
    guideLabel: 'What is Cindy?',
    sourceIds: ['acsm-quantity', 'acsm-resistance'],
    teaching: [
      'Pace the first 5 minutes like you can still talk. Cindy rewards even rounds, not a sprint and a collapse. The 20-minute test is vigorous work — train shorter pieces most days (ACSM).',
      'Push-ups usually go first. Break them early on purpose.',
      'This is also Murph’s middle. Cindy fitness transfers (specificity).',
    ],
    warmup: '2 min easy jumping jacks or row, then 1 slow round of 5/10/15.',
    progress:
      'Push-ups usually die first — break them early. Add 1–2 min to the practice AMRAP each week, or 1 extra easy set of push-ups. 20-minute test in week 6.',
    block: '5 weeks of shorter pieces, then a 20-minute Cindy in week 6.',
    plans: [
      plan('Foundation', '3 days / week · 5-week block', 'Push-up capacity + short AMRAPs.', [
        session('A', '10–12 min Cindy', [
          item('5 pull-ups / 10 push-ups / 15 squats', '10–12 min even pace', '', 'Talk a little in round 1. Break push-ups before you have to.'),
        ]),
        session('B', 'Push-ups + pull-ups', [
          item('Push-ups', '5 sets at ~40–60% of last max', '90 s'),
          item('Pull-ups', '5 × 2–6 submax', '2 min'),
        ]),
        session('C', 'Easy engine', [
          item('Easy bike or run', '20–30 min'),
        ]),
      ]),
      plan('Test prep', '2 weeks', 'After Foundation.', [
        session('Once', '15 min Cindy', [
          item('Same 5/10/15', '15 minutes', '', 'Even rounds. Stop if form fails.'),
        ]),
        session('Test', '20 min', [
          item('Cindy', '20-minute AMRAP', '', 'Log rounds and leftover reps.'),
        ]),
      ]),
    ],
    retest: '20-minute AMRAP. Enter rounds and leftover reps on the calculator.',
    related: relatedExcept('train-cindy', RELATED_WODS),
  },
  {
    id: 'army-aft',
    slug: 'army-aft',
    tab: 'train-army-aft',
    title: 'Army AFT',
    lead: 'Deadlift, hand-release push-ups, sprint-drag-carry, plank, 2-mile. Our calculator is unofficial. This plan is event practice, not Army doctrine.',
    calculatorTab: 'army-aft',
    calculatorLabel: 'Open Army AFT calculator',
    guideTab: 'army-aft-guide',
    guideLabel: 'Army AFT explained',
    sourceIds: [
      'epley',
      'riegel',
      'acsm-resistance',
      'acsm-quantity',
      'seiler-polarized',
      'tactical-training',
    ],
    teaching: [
      'This is unofficial event practice, not Army doctrine. Train the tasks you will be scored on (Nindl et al. on job-related standards).',
      'Train each event at a quality you could repeat. Maxing the deadlift every session is how backs fail, not how scores rise — leave reps in reserve.',
      'Sprint-drag-carry is a skill. Practice the pattern at sub-race intensity.',
      'Two-mile pace should come from easy running plus a little faster work, not from one panicked test.',
    ],
    warmup: WARMUP_LIFT,
    progress:
      'Deadlift: add 5–10 lb when 3 × 3 is clean. Plank: add 5–10 s to holds that stay at ~70% of your last test. Running: add ~5 min easy / week. SDC: add 1 shuttle when form stays tidy. Practice test in week 6. Unofficial.',
    block: '5 weeks of event practice, then a practice AFT in week 6.',
    plans: [
      plan('Foundation', '4 days / week · 5-week block', 'Each event twice-ish. Quality, not a weekly max.', [
        session('Day 1', 'Deadlift + plank', [
          item('Deadlift', '4 × 3', '3 min', 'Leave ~2 reps in reserve. Not a 1RM.'),
          item('Plank', '3 holds at ~60–70% of last test time', '90 s', 'Clock it. Stop before the hips drop.'),
        ]),
        session('Day 2', 'Easy run', [
          item('Easy run', '25–40 min', '', 'Conversational. Build toward 2 miles continuous.'),
        ]),
        session('Day 3', 'Push-ups + SDC', [
          item('Hand-release push-ups', '5 sets at ~40–60% of last test', '90 s'),
          item('Sprint-drag-carry', '4–6 × 25 m shuttle at ~80% effort', 'Full easy walk back', 'Practice the pattern. Not a race.'),
        ]),
        session('Day 4', '2-mile support', [
          item('Easy run', '30–45 min'),
          item('Optional: 4 × 2 min a bit quicker / 2 min easy', '', 'Only if easy days still feel easy.'),
        ]),
      ]),
    ],
    retest: 'Simulate events with honest rest, then enter scores on the AFT calculator.',
    related: relatedExcept('train-army-aft', RELATED_MILITARY, [
      { tab: 'train-deadlift', label: 'Deadlift' },
      { tab: 'train-running', label: 'Running' },
    ]),
  },
  {
    id: 'air-force-pfra',
    slug: 'air-force-pfra',
    tab: 'train-air-force-pfra',
    title: 'Air Force PFRA',
    lead: 'Unofficial event prep. Use the PFRA calculator for scoring context; use this page for sustainable practice.',
    calculatorTab: 'air-force-pfra',
    calculatorLabel: 'Open PFRA calculator',
    guideTab: 'air-force-pfra-guide',
    guideLabel: 'PFRA explained',
    sourceIds: [
      'riegel',
      'epley',
      'acsm-quantity',
      'acsm-resistance',
      'tactical-training',
    ],
    teaching: [
      'Unofficial. Match the events you will actually be tested on. Do not add extra hard sessions the week of a test.',
      'Aerobic work plus push/core volume covers most of the test. Strength work should stay submaximal.',
    ],
    warmup: WARMUP_RUN,
    progress:
      'Add ~5 min easy running per week. Add 1–2 push-up reps per set when form holds. Time plank holds at ~70% of last test and add 5–10 s. Practice test in week 6. Unofficial.',
    block: '5 weeks, then a practice PFRA in week 6.',
    plans: [
      plan('Foundation', '4 days / week · 5-week block', 'Aerobic + the events you will actually take.', [
        session('A', 'Easy run/walk', [item('Easy', '30–40 min', '', 'Conversational.')]),
        session('B', 'Push and core', [
          item('Push-ups', '5 sets at ~40–60% of last test', '90 s'),
          item('Plank or the core event you will be scored on', '3 timed holds at ~70% of last test', '90 s'),
        ]),
        session('C', 'Easy run', [item('Easy', '25–35 min')]),
        session('D', 'Pace (optional)', [
          item('After 10 min easy', '4 × 2 min a bit quicker / 2 min easy', '', 'Skip this day if easy runs already feel hard.'),
        ]),
      ]),
    ],
    retest: 'Use the PFRA calculator after a practice test with the same events.',
    related: relatedExcept('train-air-force-pfra', RELATED_MILITARY, [
      { tab: 'train-pushups', label: 'Push-ups' },
    ]),
  },
  {
    id: 'marine-pft',
    slug: 'marine-pft',
    tab: 'train-marine-pft',
    title: 'Marine Corps PFT',
    lead: 'Pull-ups or push-ups, plank, 3-mile. Unofficial. Pull-up strength and aerobic base decide most scores.',
    calculatorTab: 'marine-pft',
    calculatorLabel: 'Open PFT calculator',
    guideTab: 'marine-pft-guide',
    guideLabel: 'PFT explained',
    sourceIds: [
      'riegel',
      'recreational-strength',
      'acsm-quantity',
      'acsm-resistance',
      'seiler-polarized',
      'tactical-training',
    ],
    teaching: [
      'Unofficial. Pull-ups: see the Max Pull-ups plan. Do not test max every session.',
      'Three miles is still running. Easy volume first (Seiler / ACSM).',
      'Plank: frequent submaximal holds beat one weekly collapse.',
    ],
    warmup: WARMUP_RUN,
    progress: `${PROGRESS_CALI} For the 3-mile: add ~5 min easy per week; one day of 4 × 3 min at a bit-quicker than easy. Practice PFT in week 6. Unofficial.`,
    block: '5 weeks, then a practice PFT in week 6.',
    plans: [
      plan('Foundation', '4 days / week · 5-week block', 'Pull-ups, plank, and enough easy miles for 3 miles.', [
        session('Day 1', 'Pull-ups', [
          item('Pull-ups or assisted', '5 × 2–6', '2 min', 'Leave 2+ reps in reserve. Total ~5× your best set.'),
        ]),
        session('Day 2', 'Easy run', [
          item('Easy run', '30–45 min', '', 'Conversational. Build toward 3 miles over the block.'),
        ]),
        session('Day 3', 'Plank + push', [
          item('Plank', '3 timed holds at ~70% of last test', '90 s'),
          item('Push-ups if that is your PFT option', '5 submax sets', '90 s'),
        ]),
        session('Day 4', 'Easy or light pace', [
          item('Easy run', '35–50 min', '', 'Keep most of it easy.'),
          item('Optional', '4 × 3 min a bit quicker / 2 min easy', '', 'Only if Day 2 still felt easy.'),
        ]),
      ]),
    ],
    retest: 'Practice PFT with honest standards, then log on the calculator.',
    related: relatedExcept('train-marine-pft', RELATED_MILITARY, [
      { tab: 'train-pullups', label: 'Pull-ups' },
      { tab: 'train-running', label: 'Running' },
    ]),
  },
  {
    id: 'navy-prt',
    slug: 'navy-prt',
    tab: 'train-navy-prt',
    title: 'Navy PRT',
    lead: 'Push-ups, forearm plank, 1.5-mile (or approved cardio alternate). Unofficial. This is practice, not a Navy instruction.',
    calculatorTab: 'navy-prt',
    calculatorLabel: 'Open PRT calculator',
    guideTab: 'navy-prt-guide',
    guideLabel: 'PRT explained',
    sourceIds: [
      'riegel',
      'acsm-quantity',
      'acsm-resistance',
      'seiler-polarized',
      'tactical-training',
    ],
    teaching: [
      'Unofficial. 1.5-mile pace comes from easy running plus a little faster work — same as the Running page.',
      'Push-ups and plank: submax frequency. See Max Push-ups.',
      'If you will test on an alternate cardio event, train that event. Specificity still wins.',
    ],
    warmup: WARMUP_RUN,
    progress:
      'Push-ups: add 1–2 reps per set when form holds. Plank: add 5–10 s at ~70% of last test. 1.5-mile: add ~5 min easy per week; one day of 5 × 2 min near 1.5-mile effort. If you will use a cardio alternate, train that event instead of the run. Practice PRT in week 6. Unofficial.',
    block: '5 weeks, then a practice PRT in week 6.',
    plans: [
      plan('Foundation', '4 days / week · 5-week block', 'Run + the exact events you will be scored on.', [
        session('A', 'Easy run', [item('Easy run', '25–40 min', '', 'Or the approved cardio alternate, easy.')]),
        session('B', 'Push-ups + plank', [
          item('Push-ups', '5 sets at ~40–60% of last test', '90 s'),
          item('Forearm plank', '3 timed holds at ~70% of last test', '90 s'),
        ]),
        session('C', 'Easy run', [item('Easy', '30–40 min')]),
        session('D', '1.5-mile support', [
          item('After 8 min easy', '5 × 2 min near 1.5-mile effort / 2 min easy', '', 'Skip if easy days already feel hard.'),
        ]),
      ]),
    ],
    retest: 'Practice the events you will be scored on. Enter them on the PRT calculator.',
    related: relatedExcept('train-navy-prt', RELATED_MILITARY, [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'train-running', label: 'Running' },
    ]),
  },
]

/**
 * Unique art only. Drop files in /public/train/ — never reuse Habits photos.
 * Empty string = labeled color slot until a unique image exists.
 */
export const TRAIN_PHOTOS = {
  score: '',
  strength: '',
  squat: '',
  bench: '',
  deadlift: '',
  running: '',
  vo2: '',
  body: '',
  pushups: '',
  pullups: '',
  fran: '',
  murph: '',
  cindy: '',
  'army-aft': '',
  'air-force-pfra': '',
  'marine-pft': '',
  'navy-prt': '',
}

export const TRAIN_PILLAR_PHOTOS = {
  score: '/train/score.jpg',
  strength: '/train/strength.jpg',
  endurance: '/train/endurance.jpg',
  assessments: '/train/assessments.jpg',
  military: '/train/military.jpg',
  body: '/train/body.jpg',
}

export function photoForTrainTopic(id) {
  if (TRAIN_PHOTOS[id]) return TRAIN_PHOTOS[id]
  const pillar = TRAIN_PILLARS.find(
    (row) => row.entryId === id || row.topicIds.includes(id),
  )
  return pillar ? photoForTrainPillar(pillar.id) : ''
}

export function photoForTrainPillar(id) {
  return TRAIN_PILLAR_PHOTOS[id] || ''
}

/** Tasteful Train links shown on matching calculators. */
export const TRAIN_CALCULATOR_LINKS = {
  scoring: {
    tab: 'train-score',
    label: 'Train for this score',
    hint: '4-day strength + run templates, then retest here.',
  },
  strength: {
    tab: 'train-strength',
    label: 'Train these lifts',
    hint: '4-day squat, bench, and deadlift templates.',
  },
  running: {
    tab: 'train-running',
    label: 'Train this race',
    hint: 'Easy miles, one 5K session, then retest.',
  },
  vo2max: {
    tab: 'train-vo2',
    label: 'Train this VO₂ test',
    hint: 'Easy base, then 4×4, then the same field test.',
  },
  'fitness-age': {
    tab: 'train-vo2',
    label: 'Train the engine behind Fitness Age',
    hint: 'Easy aerobic work, then retest VO₂.',
  },
  bmr: {
    tab: 'train-body',
    label: 'Training fuel notes',
    hint: 'Use TDEE as context, not a crash diet.',
  },
  bmi: {
    tab: 'train-body',
    label: 'Training context for BMI',
    hint: 'BMI is a screening number, not a program.',
  },
  'max-pushups': {
    tab: 'train-pushups',
    label: 'Train max push-ups',
    hint: 'Frequent easy sets, then a test day.',
  },
  'max-pullups': {
    tab: 'train-pullups',
    label: 'Train max pull-ups',
    hint: 'Submax sets, then a test day.',
  },
  fran: {
    tab: 'train-fran',
    label: 'Train Fran',
    hint: 'Thruster + pull-up capacity.',
  },
  murph: {
    tab: 'train-murph',
    label: 'Train Murph',
    hint: 'Partitioned volume, then the test.',
  },
  cindy: {
    tab: 'train-cindy',
    label: 'Train Cindy',
    hint: 'AMRAP pacing practice.',
  },
  'army-aft': {
    tab: 'train-army-aft',
    label: 'Train AFT events',
    hint: 'Unofficial templates — not doctrine.',
  },
  'air-force-pfra': {
    tab: 'train-air-force-pfra',
    label: 'Train PFRA events',
    hint: 'Unofficial templates — not doctrine.',
  },
  'marine-pft': {
    tab: 'train-marine-pft',
    label: 'Train PFT events',
    hint: 'Unofficial templates — not doctrine.',
  },
  'navy-prt': {
    tab: 'train-navy-prt',
    label: 'Train PRT events',
    hint: 'Unofficial templates — not doctrine.',
  },
}

export function trainLinkForCalculator(calculatorId) {
  return TRAIN_CALCULATOR_LINKS[calculatorId] || null
}

const BY_SLUG = Object.fromEntries(TRAIN_TOPICS.map((t) => [t.slug, t]))
const BY_TAB = Object.fromEntries(TRAIN_TOPICS.map((t) => [t.tab, t]))

export function getTrainTopicBySlug(slug) {
  return BY_SLUG[String(slug || '')] || null
}

export function getTrainTopicByTab(tab) {
  if (tab === 'train') return null
  return BY_TAB[tab] || null
}

export function isTrainTab(tabId) {
  return tabId === 'train' || String(tabId || '').startsWith('train-')
}

export function parseTrainPath(pathname) {
  const normalized = String(pathname || '').replace(/\/+$/, '') || '/'
  if (normalized === '/train') return { hub: true, slug: null }
  const match = normalized.match(/^\/train\/([^/]+)$/)
  if (!match) return { hub: false, slug: null, invalid: true }
  const slug = decodeURIComponent(match[1])
  const topic = getTrainTopicBySlug(slug)
  if (!topic) return { hub: false, slug, invalid: true }
  return { hub: false, slug, topic, invalid: false }
}

export const TRAIN_HUB_SEO = {
  tab: 'train',
  path: '/train',
  title: 'Train | Strength, Running & Test Prep | KinesoScore',
  description:
    'Evidence-based training templates for KinesoScore lifts, running, VO₂, WODs, and military assessments — then retest on the same calculators.',
  robots: 'index,follow',
  ogType: 'website',
  heading: 'Train',
  breadcrumb: [
    { name: 'Home', path: '/' },
    { name: 'Train', path: '/train' },
  ],
}

export function buildTrainTopicSeo() {
  const entries = {}
  for (const topic of TRAIN_TOPICS) {
    entries[topic.tab] = {
      tab: topic.tab,
      renderTab: 'train',
      path: `/train/${topic.slug}`,
      title: `${topic.title} | Train | KinesoScore`,
      description: topic.lead.slice(0, 155),
      robots: 'index,follow',
      ogType: 'article',
      heading: topic.title,
      breadcrumb: [
        { name: 'Home', path: '/' },
        { name: 'Train', path: '/train' },
        { name: topic.title, path: `/train/${topic.slug}` },
      ],
    }
  }
  return entries
}

export const TRAIN_HUB_FAQS = [
  {
    question: 'What is Train on KinesoScore?',
    answer:
      'Train is a public library of short, sourced training templates that match KinesoScore calculators — strength, running, VO₂, fitness assessments, and unofficial military event prep. It is not medical advice or official PT.',
  },
  {
    question: 'Do I need an account to use Train?',
    answer:
      'No. Plans and teaching are public. Sign in if you want to save scores, use Habits, or pin a plan on this device.',
  },
  {
    question: 'How should I use a plan with the calculators?',
    answer:
      'Read How to run this, follow the week for 4–6 weeks, then retest on the same calculator with the same standard (same lift, same race distance, Rx vs Scaled).'
  },
]

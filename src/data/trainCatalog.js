import { BRAND } from './brand.js'

export const TRAIN_DISCLAIMER =
  'Training plans here are educational templates, not medical advice, personal coaching, or official military PT. Progress only with loads and distances you can complete with solid form. Stop for sharp pain, dizziness, or chest pain and seek qualified care.'

const SCORE = BRAND.scoreName

/** @type {Array<{ id: string, title: string, blurb: string, topicIds: string[] }>} */
export const TRAIN_PILLARS = [
  {
    id: 'score',
    title: SCORE,
    blurb: `Raise the composite by training both sides — strength and running — then retest on the same calculator.`,
    topicIds: ['score'],
  },
  {
    id: 'strength',
    title: 'Strength',
    blurb:
      'Squat, bench, and deadlift templates built around Epley 1RM estimates and recreational standards.',
    topicIds: ['strength', 'squat', 'bench', 'deadlift'],
  },
  {
    id: 'endurance',
    title: 'Running & VO₂',
    blurb:
      'Easy aerobic work, threshold, and field-test practice tied to race prediction and ACSM norms.',
    topicIds: ['running', 'vo2'],
  },
  {
    id: 'assessments',
    title: 'Fitness assessments',
    blurb:
      'Push-ups, pull-ups, Fran, Murph, and Cindy — capacity work that matches how you test on the site.',
    topicIds: ['pushups', 'pullups', 'fran', 'murph', 'cindy'],
  },
  {
    id: 'military',
    title: 'Military assessments',
    blurb:
      'Unofficial event prep for AFT, PFRA, PFT, and PRT. Score on the calculator; do not treat this as doctrine.',
    topicIds: ['army-aft', 'air-force-pfra', 'marine-pft', 'navy-prt'],
  },
  {
    id: 'body',
    title: 'Energy & body metrics',
    blurb:
      'Use BMR/TDEE as context for training fuel — not a crash diet. BMI is a screening number, not a program.',
    topicIds: ['body'],
  },
]

function plan(name, days, who, week) {
  return { name, days, who, week }
}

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
    title: `Train for ${SCORE}`,
    lead: `The composite averages recreational strength and running percentiles. Neither side can hide the other — so the plan always includes both.`,
    calculatorTab: 'scoring',
    calculatorLabel: `Open ${SCORE}`,
    guideTab: 'fitness-score',
    guideLabel: `How ${SCORE} works`,
    sourceIds: ['fpc-score', 'epley', 'riegel', 'recreational-strength', 'runrepeat'],
    teaching: [
      'Treat the score as a retest, not a daily grade. Most people should retest every 4–6 weeks with the same lifts and the same run distance.',
      'If strength percentile lags, bias the week toward squat/bench/deadlift quality. If running lags, protect easy mileage before adding intensity.',
      'Bodyweight is in the strength model — large weight changes move relative scores even if the bar stays the same.',
    ],
    plans: [
      plan(
        'Foundation',
        '3 days / week',
        'Newer trainees, or anyone rebuilding consistency.',
        [
          session('Day 1', 'Lower + easy run', [
            item('Squat', '3 × 5 @ hard-but-clean', '3 min', 'Stop 2–3 reps before failure.'),
            item('Easy run or brisk walk-run', '20–30 min', '', 'Conversational pace.'),
          ]),
          session('Day 2', 'Press + pull', [
            item('Bench press', '3 × 5', '3 min'),
            item('Row or pull-up practice', '3 × 6–10', '2 min'),
          ]),
          session('Day 3', 'Hinge + longer easy', [
            item('Deadlift', '3 × 5 (or 1 × 5 if recovery is poor)', '3 min'),
            item('Easy run', '30–40 min', '', 'Keep the last 10 minutes no faster than the first.'),
          ]),
        ],
      ),
      plan(
        'Build',
        '4 days / week',
        'When Foundation sessions feel repeatable for 3+ weeks.',
        [
          session('Day 1', 'Squat + short intervals', [
            item('Squat', '4 × 5', '3 min'),
            item('Run', '6 × 1 min brisk / 1 min easy', '', 'Not an all-out track session.'),
          ]),
          session('Day 2', 'Bench', [
            item('Bench press', '4 × 5', '3 min'),
            item('Optional accessories', '2–3 sets', '2 min', 'Push-ups or rows.'),
          ]),
          session('Day 3', 'Deadlift + easy', [
            item('Deadlift', '3 × 3–5', '3 min'),
            item('Easy run', '35–45 min'),
          ]),
          session('Day 4', 'Optional upper + strides', [
            item('Press variation', '3 × 6–8', '2 min'),
            item('Strides', '4–6 × 15 seconds', '', 'On grass or a quiet path.'),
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
    title: 'Train strength (SBD)',
    lead: 'One-rep max estimates use Epley from submaximal sets. Programming below uses those estimates as a ceiling, not a daily max-out.',
    calculatorTab: 'strength',
    calculatorLabel: 'Open Strength calculator',
    guideTab: 'one-rep-max',
    guideLabel: 'Epley 1RM explained',
    sourceIds: ['epley', 'recreational-strength', 'strength-level-context', 'strength-age-decline'],
    teaching: [
      'Add load when every prescribed rep is clean. If a set grinds or form breaks, repeat the weight next time.',
      'Age-related strength decline is real in the literature we cite — older lifters should bias recovery (sleep, rest days) over extra volume.',
      'SBD total is the sum of the three lifts. Weakest lift usually deserves the first extra set, not a fourth day of the strongest lift.',
    ],
    plans: [
      plan(
        'Foundation',
        '3 days / week',
        'Learning the three competition-style lifts.',
        [
          session('Day 1', 'Squat focus', [
            item('Squat', '3 × 5', '3 min', 'Full depth you can own.'),
            item('Optional split squat', '2 × 8/side', '2 min'),
          ]),
          session('Day 2', 'Bench focus', [
            item('Bench press', '3 × 5', '3 min'),
            item('Row', '3 × 8–12', '2 min'),
          ]),
          session('Day 3', 'Deadlift focus', [
            item('Deadlift', '3 × 5', '3 min', 'Reset each rep if the back rounds.'),
            item('Optional back extension or RDL light', '2 × 8', '2 min'),
          ]),
        ],
      ),
      plan(
        'Test prep',
        '4 weeks',
        'Before a 1RM retest week.',
        [
          session('Weeks 1–2', 'Volume', [
            item('Each lift', '4 × 5 @ ~70–75% estimated 1RM', '3 min'),
          ]),
          session('Week 3', 'Heavier', [
            item('Each lift', '5, 3, 1 @ climbing effort', '3–4 min', 'No missed reps.'),
          ]),
          session('Week 4', 'Retest', [
            item('Work up to a single or a 3–5 RM', 'Then estimate 1RM with Epley', '', 'Do not grind a true max if you are under-recovered.'),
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
    sourceIds: ['epley', 'recreational-strength', 'strength-level-context'],
    teaching: [
      'Brace before you descend. Knees track over mid-foot. Stand all the way up — no short hip lockout.',
      'If depth varies session to session, the 1RM estimate is lying to you. Pick a depth and film from the side once a week.',
      'High-bar, low-bar, and goblet squat all count as training. Use the same style you will test.',
    ],
    plans: [
      plan('Foundation', '2 days / week', 'Building a repeatable pattern.', [
        session('A', 'Primary', [
          item('Squat', '3 × 5', '3 min'),
          item('Split squat or step-up', '2 × 8/side', '2 min'),
        ]),
        session('B', 'Variation', [
          item('Pause squat or goblet squat', '3 × 5–8', '2–3 min', '2-second pause if using a bar.'),
        ]),
      ]),
      plan('Build', '2–3 days / week', 'When 3 × 5 is stable.', [
        session('A', 'Strength', [item('Squat', '5 × 5', '3 min')]),
        session('B', 'Speed / control', [
          item('Lighter squat', '6 × 2–3 explosive but controlled', '2 min'),
        ]),
      ]),
    ],
    retest: 'A 5RM or 3RM, then Epley. Retest the same variation.',
    related: [
      { tab: 'train-strength', label: 'SBD overview' },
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
    sourceIds: ['epley', 'recreational-strength', 'strength-level-context'],
    teaching: [
      'Plant feet, squeeze the bar, lower with control, press back toward the rack — not toward the feet.',
      'If shoulders complain, lower volume before lowering range of motion. Dumbbell press is a valid substitute for training days.',
      'Pulling (rows, pull-ups) keeps the shoulder girdle honest. Pair bench days with a pull.',
    ],
    plans: [
      plan('Foundation', '2 days / week', 'Owning a full-range press.', [
        session('A', 'Primary', [
          item('Bench press', '3 × 5', '3 min'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
        session('B', 'Volume', [
          item('Bench or dumbbell press', '3 × 8', '2 min'),
          item('Push-ups', '2 sets short of failure', '90 s'),
        ]),
      ]),
      plan('Build', '2 days / week', 'When 3 × 5 is crisp.', [
        session('A', 'Heavy', [item('Bench press', '5 × 5', '3 min')]),
        session('B', 'Reps', [item('Bench press', '3 × 8–10', '2 min')]),
      ]),
    ],
    retest: '3–5 RM on the same bar path. Convert with Epley; do not chase a gym-max every week.',
    related: [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'train-strength', label: 'SBD overview' },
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
    sourceIds: ['epley', 'recreational-strength', 'strength-age-decline'],
    teaching: [
      'Bar over mid-foot, shins close, back set, push the floor away. Lock the hips and knees together at the top.',
      'Conventional and sumo are both valid. Test the stance you train.',
      'Deadlifts are expensive. Three hard sets beat six sloppy ones. Age-related recovery costs are documented — take them seriously.',
    ],
    plans: [
      plan('Foundation', '1–2 days / week', 'Groove without frying the back.', [
        session('A', 'Primary', [
          item('Deadlift', '3 × 5', '3 min', 'Reset each rep if needed.'),
        ]),
        session('B (optional)', 'Light hinge', [
          item('Romanian deadlift', '3 × 6–8', '2 min', 'Much lighter than day A.'),
        ]),
      ]),
      plan('Build', '1–2 days / week', 'When 3 × 5 is locked in.', [
        session('A', 'Strength', [item('Deadlift', '5 × 3', '3 min')]),
        session('B', 'Speed', [item('Deadlift', '6 × 2 @ lighter', '2 min')]),
      ]),
    ],
    retest: 'A conservative 3RM or 1RM. If the back rounds, it is not a test — it is a miss.',
    related: [
      { tab: 'train-squat', label: 'Squat' },
      { tab: 'train-strength', label: 'SBD overview' },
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
    sourceIds: ['riegel', 'runrepeat', 'age-band-medians'],
    teaching: [
      'Most weekly time should be conversational. Intensity is a condiment. Age-group race data we cite already assume you can finish — training should make finishing repeatable.',
      'Convert a recent 5K with Riegel before writing paces for 10K or half marathon. If you have not raced, use an honest time trial, not a hope.',
      'Increase weekly running time by a little, not a leap. If easy runs get faster without trying, you are adapting — do not immediately add intervals.',
    ],
    plans: [
      plan('Foundation', '3 days / week', 'Building an aerobic base.', [
        session('Day 1', 'Easy', [item('Easy run', '20–30 min', '', 'Talk in full sentences.')]),
        session('Day 2', 'Easy + strides', [
          item('Easy run', '25–35 min'),
          item('Strides', '4 × 15 s', '', 'Walk back to recover.'),
        ]),
        session('Day 3', 'Longest easy', [item('Easy run or walk-run', '35–50 min')]),
      ]),
      plan('Test prep (5K)', '4 weeks', 'After Foundation feels ordinary.', [
        session('Weekly', 'Keep 2 easy days', [
          item('Easy', '30–40 min twice', ''),
          item('Quality', '6–8 × 2 min brisk / 2 min easy', '', 'Quality is “comfortably hard,” not a race.'),
          item('Long', '45–60 min easy', ''),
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
    title: 'VO₂ max & Fitness Age',
    lead: 'Cooper (12-minute run/walk) and Rockport (1-mile walk) estimate VO₂. ACSM/Cooper Institute tables then place that number among age–sex norms. Fitness Age is that comparison, not a diagnosis.',
    calculatorTab: 'vo2max',
    calculatorLabel: 'Open VO₂ calculator',
    guideTab: 'vo2max-guide',
    guideLabel: 'VO₂ max explained',
    sourceIds: ['cooper-vo2', 'rockport-vo2', 'vo2-norms'],
    teaching: [
      'You do not train VO₂ by repeating the Cooper test every week. You train it with easy volume plus a little hard work, then retest.',
      'Rockport is the better field test if running intervals are not yet appropriate. Walk honestly; do not jog the test and still call it Rockport.',
      'Fitness Age uses the same cardiorespiratory norms. Improving VO₂ is how that number moves.',
    ],
    plans: [
      plan('Foundation', '3 days / week', 'Aerobic base first.', [
        session('Most days', 'Easy', [
          item('Easy run or brisk walk', '25–40 min', '', 'Nose breathing if you can.'),
        ]),
        session('Once a week', 'Strides or hills', [
          item('6 × 20 s slightly quicker', '', 'Full easy recoveries.'),
        ]),
      ]),
      plan('Test prep', '1 week', 'Before Cooper or Rockport.', [
        session('3–4 days out', 'Short easy', [item('20 min easy', '')]),
        session('Test day', 'Field test', [
          item('Cooper 12-min or Rockport mile', 'Then enter the result', '', 'Sleep and eat like a training day, not a stunt.'),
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
    title: 'Energy, BMR, and BMI',
    lead: 'Mifflin–St Jeor estimates resting burn. TDEE multiplies by activity. BMI is a population screening tool. None of these is a meal plan.',
    calculatorTab: 'bmr',
    calculatorLabel: 'Open BMR calculator',
    guideTab: null,
    guideLabel: '',
    sourceIds: ['mifflin-st-jeor', 'tdee-activity'],
    teaching: [
      'Fuel the training you actually do. Chronic low intake plus heavy lifting or running is how people stall and get hurt.',
      'If bodyweight changes, relative strength scores on this site will move even when the bar does not.',
      'BMI categories are blunt. Use them as context, then train. Open BMI if you need the number; come back here for what to do with training.',
    ],
    plans: [
      plan('Foundation', 'Daily habits', 'Support training, don’t replace it.', [
        session('Each training day', 'Simple fuel', [
          item('Protein-containing meal near training', 'Practical, not a gram-target cult', '', 'Enough that sessions don’t feel empty.'),
          item('Sleep', 'Aim for a consistent window', '', 'Recovery is part of the plan, not a bonus.'),
        ]),
      ]),
    ],
    retest: 'Recalculate BMR/TDEE if bodyweight or activity level changes a lot. Do not retest BMI weekly as a score.',
    related: [
      { tab: 'bmi', label: 'BMI calculator' },
      { tab: 'train-score', label: SCORE },
      { tab: 'habits', label: 'Habits' },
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
    sourceIds: ['vo2-norms', 'epley'],
    teaching: [
      'Keep a rigid body line. Chest to the standard you will test (depth, lockout). Knee push-ups are valid training if they keep that line.',
      'Grease-the-groove: several sets well short of failure across the week beats one wrecked set.',
      'Pair with pulling so the shoulders last.',
    ],
    plans: [
      plan('Foundation', '4–5 days / week', 'Submaximal practice.', [
        session('Most days', 'Practice', [
          item('Push-ups', '5 sets of ~40–60% of your last test', '1–2 min', 'Stop while the last rep still looks like the first.'),
        ]),
      ]),
      plan('Test prep', '1 week', 'Before a 1-minute test.', [
        session('Early week', 'Normal volume'),
        session('2 days out', 'Light', [item('2 easy sets', '')]),
        session('Test day', '1-minute max', [item('Enter the score on Max Push-ups', '')]),
      ]),
    ],
    retest: 'Same 1-minute protocol. Do not test on a wrecked shoulder day.',
    related: [
      { tab: 'train-bench', label: 'Bench' },
      { tab: 'train-pullups', label: 'Pull-ups' },
    ],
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
    sourceIds: ['vo2-norms', 'recreational-strength'],
    teaching: [
      'Chin over bar, full hang between reps if that is your standard. Strict first; kipping only if your test allows it (this site’s test is a capacity test — train strict).',
      'If you cannot do one, use rows, negatives, or band-assisted reps. Strength is specific — get to one clean rep before you chase a minute test.',
      'Grip and elbows need rest. Three quality days beat seven junk days.',
    ],
    plans: [
      plan('Foundation', '3 days / week', 'From zero to sets of 5.', [
        session('Each day', 'Practice', [
          item('Pull-ups or assisted', '5 × 2–6', '2 min', 'Leave 2+ reps in reserve.'),
          item('Row', '3 × 8–12', '2 min'),
        ]),
      ]),
      plan('Build', '3 days / week', 'When you have 5+ strict.', [
        session('A', 'Volume', [item('Pull-ups', '6 × 3–5', '2 min')]),
        session('B', 'Near-test', [item('Sets of 8–12 submax', '3 sets', '2 min')]),
      ]),
    ],
    retest: '1-minute max, same hang standard. Log it on Max Pull-ups.',
    related: [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'train-fran', label: 'Fran' },
    ],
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
    sourceIds: ['vo2-norms', 'epley'],
    teaching: [
      'Thruster load should be something you can cycle unbroken at 21 when fresh if you want a serious Rx attempt. Otherwise scale the bar.',
      'Practice partitions (e.g. 7-7-7) before you try a hero pace. Redlining in week one teaches panic, not pacing.',
      'Pull-up capacity is often the limiter. Train strict volume on other days.',
    ],
    plans: [
      plan('Foundation', '2 days / week', 'Engine + skill, not a full Fran.', [
        session('A', 'Thruster density', [
          item('Thrusters', '5 × 7 at scaled or Rx load', '2 min'),
        ]),
        session('B', 'Pull-up density', [
          item('Pull-ups', '5 × 5–8', '2 min'),
          item('Easy bike or run', '10 min'),
        ]),
      ]),
      plan('Test prep', '3 weeks', 'Before a timed attempt.', [
        session('Week 1–2', 'Couplets', [
          item('12 thrusters + 12 pull-ups', '4 rounds easy-moderate', '2 min'),
        ]),
        session('Week 3', 'Test', [item('Fran for time', 'Then log it', '')]),
      ]),
    ],
    retest: 'One timed Fran. Log Rx or Scaled on the calculator — do not mix standards.',
    related: [
      { tab: 'train-cindy', label: 'Cindy' },
      { tab: 'train-pullups', label: 'Pull-ups' },
    ],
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
    sourceIds: ['vo2-norms', 'riegel'],
    teaching: [
      'The miles are running. If you cannot run two easy miles in training, do not add a vest on test day.',
      'Partition the middle. Unbroken “chipper” style is a choice, not a requirement.',
      'Push-up volume is the usual breakdown. Train submaximal push-ups across the week (see Max Push-ups).',
    ],
    plans: [
      plan('Foundation', '3 days / week', 'Pieces, not the whole Hero WOD.', [
        session('A', 'Run', [item('Easy', '20–40 min')]),
        session('B', 'Calisthenics', [
          item('Pull-ups', '50–80 total submax', ''),
          item('Push-ups', '80–120 total submax', ''),
          item('Squats', '100–150', ''),
        ]),
        session('C', 'Mixed', [
          item('5–10 rounds of 5 pull-ups / 10 push-ups / 15 squats', 'Sustainable pace', ''),
        ]),
      ]),
      plan('Test prep', '4 weeks', 'Build to a partitioned Murph.', [
        session('Weekly', 'One longer mixed piece', [
          item('Increase rounds toward 20', 'No vest until the last week if at all', ''),
        ]),
      ]),
    ],
    retest: 'Full Murph, vest or not — log the same standard you trained.',
    related: [
      { tab: 'train-cindy', label: 'Cindy' },
      { tab: 'train-running', label: 'Running' },
    ],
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
    sourceIds: ['vo2-norms'],
    teaching: [
      'Pace the first 5 minutes like you can still talk. Cindy rewards even rounds, not a sprint and a collapse.',
      'Push-ups usually go first. Break them early on purpose.',
      'This is also Murph’s middle. Cindy fitness transfers.',
    ],
    plans: [
      plan('Foundation', '2 days / week', 'Shorter AMRAPs.', [
        session('A', '10–12 min Cindy', [
          item('Same 5/10/15', 'Stop while form holds', ''),
        ]),
        session('B', 'Skill', [
          item('Pull-ups and push-ups', 'Submax sets', 'See those Train pages'),
        ]),
      ]),
      plan('Test prep', '2 weeks', 'Before a 20-minute test.', [
        session('Once', '15 min Cindy'),
        session('Test', '20 min', [item('Log rounds + leftover reps', '')]),
      ]),
    ],
    retest: '20-minute AMRAP. Enter rounds and leftover reps on the calculator.',
    related: [
      { tab: 'train-fran', label: 'Fran' },
      { tab: 'train-murph', label: 'Murph' },
    ],
  },
  {
    id: 'army-aft',
    slug: 'army-aft',
    tab: 'train-army-aft',
    title: 'Army AFT prep',
    lead: 'Deadlift, hand-release push-ups, sprint-drag-carry, plank, 2-mile. Our calculator is unofficial. This plan is event practice, not Army doctrine.',
    calculatorTab: 'army-aft',
    calculatorLabel: 'Open Army AFT calculator',
    guideTab: 'army-aft-guide',
    guideLabel: 'Army AFT explained',
    sourceIds: ['epley', 'vo2-norms', 'riegel'],
    teaching: [
      'Train each event at a quality you could repeat. Maxing the deadlift every session is how backs fail, not how scores rise.',
      'Sprint-drag-carry is a skill. Practice the pattern at sub-race intensity.',
      'Two-mile pace should come from running training, not from one panicked test.',
    ],
    plans: [
      plan('Foundation', '4 days / week', 'Rotate events.', [
        session('Day 1', 'Hinge + plank', [
          item('Deadlift practice', '3–5 sets of 3', '3 min'),
          item('Plank', '3 holds short of failure', '90 s'),
        ]),
        session('Day 2', 'Run', [item('Easy + strides', '25–40 min')]),
        session('Day 3', 'Push-ups + SDC drills', [
          item('Hand-release push-ups', 'Submax sets', ''),
          item('Carry / shuttle practice', 'Short quality bouts', ''),
        ]),
        session('Day 4', '2-mile supporting', [item('Easy run', '30–45 min')]),
      ]),
    ],
    retest: 'Simulate events with honest rest, then enter scores on the AFT calculator.',
    related: [
      { tab: 'train-deadlift', label: 'Deadlift' },
      { tab: 'train-running', label: 'Running' },
    ],
  },
  {
    id: 'air-force-pfra',
    slug: 'air-force-pfra',
    tab: 'train-air-force-pfra',
    title: 'Air Force PFRA prep',
    lead: 'Unofficial event prep. Use the PFRA calculator for scoring context; use this page for sustainable practice.',
    calculatorTab: 'air-force-pfra',
    calculatorLabel: 'Open PFRA calculator',
    guideTab: 'air-force-pfra-guide',
    guideLabel: 'PFRA explained',
    sourceIds: ['vo2-norms', 'riegel', 'epley'],
    teaching: [
      'Match the events you will actually be tested on. Do not invent extra hero work the week of a test.',
      'Aerobic work plus push/core volume covers most of the test. Strength work should stay submaximal.',
    ],
    plans: [
      plan('Foundation', '3–4 days / week', 'Aerobic + calisthenics.', [
        session('A', 'Run/walk', [item('Easy', '25–40 min')]),
        session('B', 'Push and core', [
          item('Push-ups', 'Submax sets totaling a bit under test volume', ''),
          item('Plank or sit variation as required', 'Quality holds', ''),
        ]),
        session('C', 'Optional intervals', [
          item('Short faster running', 'After a warm easy jog', 'Not a race.'),
        ]),
      ]),
    ],
    retest: 'Use the PFRA calculator after a practice test with the same events.',
    related: [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'air-force-pfa', label: 'PFA (legacy) calculator' },
    ],
  },
  {
    id: 'marine-pft',
    slug: 'marine-pft',
    tab: 'train-marine-pft',
    title: 'Marine Corps PFT prep',
    lead: 'Pull-ups or push-ups, plank, 3-mile. Unofficial. Pull-up strength and aerobic base decide most scores.',
    calculatorTab: 'marine-pft',
    calculatorLabel: 'Open PFT calculator',
    guideTab: 'marine-pft-guide',
    guideLabel: 'PFT explained',
    sourceIds: ['vo2-norms', 'riegel', 'recreational-strength'],
    teaching: [
      'Pull-ups: see the Max Pull-ups plan. Do not test max every session.',
      'Three miles is still running. Easy volume first.',
      'Plank: frequent submaximal holds beat one weekly collapse.',
    ],
    plans: [
      plan('Foundation', '4 days / week', 'Pull, plank, run.', [
        session('Day 1', 'Pull-ups', [item('Submax sets', 'See Pull-ups Train page')]),
        session('Day 2', 'Easy run', [item('30–45 min')]),
        session('Day 3', 'Plank + push', [item('Holds and push-ups', 'Quality')]),
        session('Day 4', 'Longer easy or light intervals', [item('Running', 'Keep most of it easy')]),
      ]),
    ],
    retest: 'Practice PFT with honest standards, then log on the calculator.',
    related: [
      { tab: 'train-pullups', label: 'Pull-ups' },
      { tab: 'train-running', label: 'Running' },
    ],
  },
  {
    id: 'navy-prt',
    slug: 'navy-prt',
    tab: 'train-navy-prt',
    title: 'Navy PRT prep',
    lead: 'Push-ups, forearm plank, 1.5-mile (or approved cardio alternate). Unofficial. This is practice, not a Navy instruction.',
    calculatorTab: 'navy-prt',
    calculatorLabel: 'Open PRT calculator',
    guideTab: 'navy-prt-guide',
    guideLabel: 'PRT explained',
    sourceIds: ['vo2-norms', 'riegel'],
    teaching: [
      '1.5-mile pace comes from easy running plus a little faster work — same as the Running page.',
      'Push-ups and plank: submax frequency. See Max Push-ups.',
      'If you will test on an alternate cardio event, train that event. Specificity still wins.',
    ],
    plans: [
      plan('Foundation', '3–4 days / week', 'Run + calisthenics.', [
        session('A', 'Easy run', [item('25–40 min')]),
        session('B', 'Push-ups + plank', [item('Submax', '')]),
        session('C', 'Optional quality run', [item('Short brisk repeats', 'After easy warmup')]),
      ]),
    ],
    retest: 'Practice the events you will be scored on. Enter them on the PRT calculator.',
    related: [
      { tab: 'train-pushups', label: 'Push-ups' },
      { tab: 'train-running', label: 'Running' },
    ],
  },
]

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
      'Follow a Foundation block, then retest on the same calculator with the same standard (same lift, same race distance, Rx vs Scaled). Sources & Methodology lists the formulas behind those tests.',
  },
]

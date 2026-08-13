// 15 Comprehensive French Tenses & Moods with Formation Rules, Usage Guides, and Differentiators
export const TENSES = [
    // Indicative Simple Tenses
    {
        id: 'present',
        name: 'Le Présent',
        category: 'indicative_simple',
        tag: 'Present Indicative',
        badgeColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
        cardAccent: 'from-violet-50 via-white to-purple-50',
        ruleSummary: 'Drop infinitive ending (-er, -ir, -re) and add tense endings.',
        usage: '• Used for current actions happening right now ("I am eating"), habitual actions ("I study every day"), general truths ("Water boils at 100°C"), or near-future plans.\n• Key Differentiator: Unlike English, French does not use an auxiliary "to be" for present continuous. "Je mange" means both "I eat" AND "I am eating".',
        endings: {
            er: 'e, es, e, ons, ez, ent',
            ir: 'is, is, it, issons, issez, issent',
            re: 's, s, --, ons, ez, ent'
        },
        formula: 'Verb Stem + Present Endings',
        tip: 'High frequency in French 101–202 exams. Watch out for stem-changers like manger (nous mangeons) and préférer (je préfère).'
    },
    {
        id: 'imparfait',
        name: "L'Imparfait",
        category: 'indicative_simple',
        tag: 'Imperfect (Past)',
        badgeColor: 'bg-rose-100 text-rose-700 border-rose-200',
        cardAccent: 'from-rose-50 via-white to-pink-50',
        ruleSummary: 'Take the NOUS form of Present Tense, drop -ons, and add imperfect endings.',
        usage: '• Used for background descriptions, ongoing past states/feelings, weather, age, or habitual "used to" / "was doing" past actions.\n• Key Differentiator vs Passé Composé: Imparfait sets the stage ("It was raining, I was hungry"), while Passé Composé describes the specific completed event that interrupted it ("suddenly the telephone rang").',
        endings: {
            all: 'ais, ais, ait, ions, iez, aient'
        },
        formula: '(Present Nous Form - ons) + ais, ais, ait, ions, iez, aient',
        tip: 'Only ONE irregular stem exists in all of French for Imparfait: être → ét- (j\'étais).'
    },
    {
        id: 'futur_simple',
        name: 'Le Futur Simple',
        category: 'indicative_simple',
        tag: 'Future Simple',
        badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        cardAccent: 'from-emerald-50 via-white to-teal-50',
        ruleSummary: 'Use full infinitive (drop -e for -re verbs) and add avoir present endings.',
        usage: '• Used for formal predictions, long-term future plans, or events dependent on a condition ("I will travel").\n• Key Differentiator vs Futur Proche: Futur Simple is more formal/written and typically used for general or distant future ("In 10 years, I will be a doctor"), whereas Futur Proche is immediate/spoken ("I am going to eat now").',
        endings: {
            all: 'ai, as, a, ons, ez, ont'
        },
        formula: 'Infinitive Stem + ai, as, a, ons, ez, ont',
        tip: 'Common irregular stems: être (ser-), avoir (aur-), aller (ir-), faire (fer-), venir (viendr-), pouvoir (pourr-).'
    },
    {
        id: 'passe_simple',
        name: 'Le Passé Simple',
        category: 'indicative_simple',
        tag: 'Past Historic (Literary)',
        badgeColor: 'bg-amber-100 text-amber-700 border-amber-200',
        cardAccent: 'from-amber-50 via-white to-orange-50',
        ruleSummary: 'Literary past tense used in written texts and literature.',
        usage: '• Used exclusively in written narrative French (novels, fairy tales, history books, formal journalism) to describe single, completed past actions.\n• Key Differentiator vs Passé Composé: Passé Simple is NEVER spoken in modern conversation. It completely replaces Passé Composé in literature to maintain a formal literary style.',
        endings: {
            er: 'ai, as, a, âmes, âtes, èrent',
            ir_re: 'is, is, it, îmes, îtes, irent',
            u_type: 'us, us, ut, ûmes, ûtes, urent'
        },
        formula: 'Stem + Literary Endings (ai/is/us)',
        tip: 'Tested on reading comprehension exams. Recognize the circumflex accents on nous/vous forms!'
    },

    // Indicative Compound & Periphrastic Tenses
    {
        id: 'passe_compose',
        name: 'Le Passé Composé',
        category: 'indicative_compound',
        tag: 'Compound Past',
        badgeColor: 'bg-sky-100 text-sky-700 border-sky-200',
        cardAccent: 'from-sky-50 via-white to-blue-50',
        ruleSummary: 'Present of Avoir or Être + Past Participle of main verb.',
        usage: '• Used for specific, completed past events that happened once or a set number of times ("I studied for 2 hours", "She left at 8:00").\n• Key Differentiator vs Imparfait: Passé Composé advances the plot line of a narrative, while Imparfait describes the ongoing conditions/background.',
        endings: {
            regular_participles: '-er → é | -ir → i | -re → u'
        },
        formula: '[Avoir / Être in Present] + Past Participle',
        tip: 'DR & MRS VANDERTRAMPP verbs use ÊTRE and require gender/plural agreement on past participle.'
    },
    {
        id: 'futur_proche',
        name: 'Le Futur Proche',
        category: 'indicative_compound',
        tag: 'Near Future',
        badgeColor: 'bg-teal-100 text-teal-700 border-teal-200',
        cardAccent: 'from-teal-50 via-white to-cyan-50',
        ruleSummary: 'Present tense of ALLER + Infinitive verb.',
        usage: '• Used for immediate, intended, or certainty-driven future actions ("going to do something").\n• Key Differentiator vs Futur Simple: Futur Proche is dominant in spoken everyday conversation and emphasizes immediate intent ("Je vais manger" vs "Je mangerai").',
        endings: {
            formula: 'vais, vas, va, allons, allez, vont + Infinitive'
        },
        formula: '[ALLER in Present] + Full Infinitive',
        tip: 'Very common in spoken French and college introductory dialogues (e.g., je vais étudier).'
    },
    {
        id: 'passe_recent',
        name: 'Le Passé Récent',
        category: 'indicative_compound',
        tag: 'Recent Past',
        badgeColor: 'bg-purple-100 text-purple-700 border-purple-200',
        cardAccent: 'from-purple-50 via-white to-fuchsia-50',
        ruleSummary: 'Present tense of VENIR + DE + Infinitive verb.',
        endings: {
            formula: 'viens, viens, vient, venons, venez, viennent + de + Infinitive'
        },
        usage: '• Used to state that an action was completed moments ago ("just did something").\n• Key Differentiator: Translates directly to "just + [verb]" in English (e.g., "Je viens d\'arriver" = I just arrived). Always uses "de" before the infinitive.',
        formula: '[VENIR in Present] + de/d\' + Full Infinitive',
        tip: 'Translates to "just did something" (e.g., je viens de finir = I just finished).'
    },
    {
        id: 'plus_que_parfait',
        name: 'Le Plus-que-parfait',
        category: 'indicative_compound',
        tag: 'Pluperfect (Past of the Past)',
        badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        cardAccent: 'from-indigo-50 via-white to-blue-50',
        ruleSummary: 'Imparfait of Avoir or Être + Past Participle.',
        usage: '• Used to express an action that took place BEFORE another past event ("had already done something").\n• Key Differentiator: Establishes chronological sequence in the past ("When he arrived [passé composé], I had already eaten [plus-que-parfait]").',
        endings: {
            auxiliary: 'avais/étais, avais/étais, avait/était, avions/étions, aviez/étiez, avaient/étaient'
        },
        formula: '[Avoir / Être in Imparfait] + Past Participle',
        tip: 'Expresses an action completed before another past event (e.g., j\'avais déjà mangé).'
    },
    {
        id: 'futur_anterieur',
        name: 'Le Futur Antérieur',
        category: 'indicative_compound',
        tag: 'Future Perfect',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        cardAccent: 'from-emerald-50 via-white to-green-50',
        ruleSummary: 'Futur Simple of Avoir or Être + Past Participle.',
        usage: '• Used for actions that WILL HAVE BEEN completed before another future action or specified future deadline ("will have done").\n• Key Differentiator: Commonly triggered by time words like "quand" (when), "dès que" (as soon as), or "aussitôt que" in compound future sentences.',
        endings: {
            auxiliary: 'aurai/serai, auras/seras, aura/sera, aurons/serons, aurez/serez, auront/seront'
        },
        formula: '[Avoir / Être in Futur Simple] + Past Participle',
        tip: 'Expresses an action that will have been completed by a future point.'
    },

    // Moods
    {
        id: 'conditionnel_present',
        name: 'Le Conditionnel Présent',
        category: 'moods',
        tag: 'Present Conditional',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
        cardAccent: 'from-amber-50 via-white to-yellow-50',
        ruleSummary: 'Futur Simple stem + Imparfait endings.',
        usage: '• Used for hypothetical "would" situations, polite requests ("Je voudrais..."), advice ("Tu devrais..."), or unconfirmed news.\n• Key Differentiator: Used in "Si" clauses with Imparfait: "Si j\'avais le temps [Imparfait], j\'étudierais [Conditionnel Présent]".',
        endings: {
            all: 'ais, ais, ait, ions, iez, aient'
        },
        formula: 'Future Stem + ais, ais, ait, ions, iez, aient',
        tip: 'Used for polite requests, advice, or hypothetical "would" scenarios.'
    },
    {
        id: 'conditionnel_passe',
        name: 'Le Conditionnel Passé',
        category: 'moods',
        tag: 'Past Conditional',
        badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
        cardAccent: 'from-orange-50 via-white to-amber-50',
        ruleSummary: 'Conditionnel Présent of Avoir or Être + Past Participle.',
        usage: '• Used for past regrets, unfulfilled conditions, or past hypotheticals ("would have done something").\n• Key Differentiator: Used in past "Si" clauses: "Si j\'avais su [Plus-que-parfait], je serais venu [Conditionnel Passé]".',
        endings: {
            auxiliary: 'aurais/serais, aurais/serais, aurait/serait, aurions/serions, auriez/seriez, auraient/seraient'
        },
        formula: '[Avoir / Être in Conditionnel] + Past Participle',
        tip: 'Expresses regrets or past hypotheticals ("would have done something").'
    },
    {
        id: 'subjonctif_present',
        name: 'Le Subjonctif Présent',
        category: 'moods',
        tag: 'Present Subjunctive',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
        cardAccent: 'from-pink-50 via-white to-rose-50',
        ruleSummary: 'Take NOUS/ILS form of present, drop stem ending, add e, es, e, ions, iez, ent.',
        usage: '• Used to express subjectivity: desires, necessity, doubts, emotions, or possibilities after dependent clauses ("que").\n• Key Differentiator: Requires TWO subjects + trigger phrase (WEIRD: Wishes, Emotions, Impersonal expressions, Requests, Doubt). E.g., "Il faut que TU fasses les devoirs".',
        endings: {
            all: 'e, es, e, ions, iez, ent'
        },
        formula: 'Que + Subject + [Subjunctive Stem] + e, es, e, ions, iez, ent',
        tip: 'Triggered by expressions of necessity, desire, emotion, or doubt (e.g. Il faut que...).'
    },
    {
        id: 'subjonctif_passe',
        name: 'Le Subjonctif Passé',
        category: 'moods',
        tag: 'Past Subjunctive',
        badgeColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
        cardAccent: 'from-fuchsia-50 via-white to-purple-50',
        ruleSummary: 'Subjonctif Présent of Avoir or Être + Past Participle.',
        usage: '• Used when a subjunctive trigger is present AND the action in the dependent clause took place BEFORE the main verb.\n• Key Differentiator: E.g., "Je suis content [Present] que tu sois venu [Subjonctif Passé - completed action]".',
        endings: {
            auxiliary: 'aie/sois, aies/sois, ait/soit, ayons/soyons, ayez/soyez, aient/soient'
        },
        formula: 'Que + Subject + [Avoir/Être in Subjonctif] + Past Participle',
        tip: 'Used when the action in the subjunctive clause occurred prior to the main clause.'
    },
    {
        id: 'imperatif',
        name: "L'Impératif",
        category: 'moods',
        tag: 'Imperative (Commands)',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
        cardAccent: 'from-blue-50 via-white to-sky-50',
        ruleSummary: 'Used for commands/requests. Only exists for Tu, Nous, and Vous without pronouns.',
        usage: '• Used for direct commands, advice, warnings, or invitations ("Ecoute !", "Allons-y !").\n• Key Differentiator: Has no subject pronouns (je, tu, etc.). For -er verbs, drop the final -s in the "tu" form (e.g. "Parle !" instead of "Tu parles").',
        endings: {
            er: 'drop final -s for Tu form (-e)'
        },
        formula: '[Present Form without Subject Pronoun]',
        tip: 'Irregulars to memorize: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache, sachons, sachez).'
    }
];

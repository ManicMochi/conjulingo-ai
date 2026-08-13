import { CATEGORY_PROMPTS } from '../data/categories.js';

/**
 * Fetch a batch of AI-generated conjugation flashcards from the Gemini API.
 */
export async function fetchGeminiConjugations(tenseName, topicOrVerb, cardCount = 6, excludeVerbs = []) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const resolvedFocus = CATEGORY_PROMPTS[topicOrVerb] || `The specific French verb or topic focus: "${topicOrVerb}"`;

    // Send up to 50 recently practiced verbs to enforce broad lexicon rotation
    const recentExclusions = excludeVerbs.slice(-50);
    const exclusionPrompt = recentExclusions.length > 0
        ? `\n\nEXCLUDED RECENT VERBS (STRICT REQUIREMENT - DO NOT REUSE ANY OF THESE VERBS): ${recentExclusions.join(', ')}.`
        : '';

    const systemPrompt = `You are an expert French professor preparing a student for a College French Exemption Exam (French 101–202 / A1–B2 level).

CRITICAL MANDATORY RULES FOR VERB VARIETY & PRONOUN ROTATION:

1. STRICT 1:1 PRONOUN ROTATION (NON-NEGOTIABLE):
   - Every batch of ${cardCount} cards MUST feature EXACTLY ONE card for each of the following 6 subject pronoun groups (in randomized order):
     * Card Group 1: "je" or "j'"
     * Card Group 2: "tu"
     * Card Group 3: "il", "elle", or "on"
     * Card Group 4: "nous"
     * Card Group 5: "vous"
     * Card Group 6: "ils" or "elles"
   - DO NOT repeat the same subject pronoun group within a batch. Every single card in the set of 6 must test a DIFFERENT person/pronoun!

2. UNIVERSAL VERB VARIETY & EQUAL DISTRIBUTION:
   - Select ${cardCount} COMPLETELY DISTINCT French verbs.
   - DO NOT repeat any verb within this batch.
   - DO NOT use any verb listed under EXCLUDED RECENT VERBS.
   - Rotate evenly across the full spectrum of French verbs (regular -er/-ir/-re, stem-changing, and irregulars). No single verb should dominate practice sessions. Treat all verbs with equal probability.

Return a valid JSON array of flashcard objects. Each flashcard object MUST contain:
- 'verb': French infinitive string (e.g., 'craindre', 'résoudre', 'apprendre', 'choisir')
- 'englishVerb': English translation of infinitive
- 'pronoun': French subject pronoun matching one of the 6 distinct pronoun groups
- 'answer': Exact conjugated form matching subject pronoun and tense
- 'exampleFr': Clear, natural college-level French sentence using this conjugated verb form.
- 'exampleEn': English translation of the sentence.
- 'hint': Brief college-level rule or stem tip.
- 'isDefectiveOrRare': Boolean (false for standard college verbs)`;

    const userPrompt = `Generate exactly ${cardCount} unique French conjugation practice cards for a College Exemption Exam student:
Tense: ${tenseName}
Target Focus: ${resolvedFocus}.${exclusionPrompt}

REMINDER:
- Enforce strict 1:1 pronoun distribution: The 6 cards MUST use 'je/j\'', 'tu', 'il/elle/on', 'nous', 'vous', and 'ils/elles' respectively.
- Use 6 distinct, fresh verbs not found in the exclusion list.`;

    const payload = {
        contents: [
            {
                role: 'user',
                parts: [{ text: userPrompt }]
            }
        ],
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
        generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: 'ARRAY',
                items: {
                    type: 'OBJECT',
                    properties: {
                        verb: { type: 'STRING' },
                        englishVerb: { type: 'STRING' },
                        pronoun: { type: 'STRING' },
                        answer: { type: 'STRING' },
                        exampleFr: { type: 'STRING' },
                        exampleEn: { type: 'STRING' },
                        hint: { type: 'STRING' },
                        isDefectiveOrRare: { type: 'BOOLEAN' }
                    },
                    propertyOrdering: ['verb', 'englishVerb', 'pronoun', 'answer', 'exampleFr', 'exampleEn', 'hint', 'isDefectiveOrRare']
                }
            }
        }
    };

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`Gemini API Request Failed with status ${response.status}`);
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textResponse) {
        throw new Error('No response generated from Gemini API.');
    }

    return JSON.parse(textResponse);
}

/**
 * Ask the AI Grammar Coach for a short breakdown of a specific verb's conjugation.
 */
export async function fetchAiCoachExplanation(card, tenseName) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const prompt = `Provide a concise, 2-bullet college-level grammar breakdown for the French verb '${card.verb}' in ${tenseName}:
1. Stem or formation rule used here (${card.pronoun} ${card.answer}).
2. Any important stem-changes, irregular forms, or exam tips for this verb.`;

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No AI explanation available.';
}

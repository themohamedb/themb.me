---
name: product-craft
description: Mohamed's design and product-thinking standard. Use whenever designing, reviewing, improving, or building any page, feature, flow, screen, component, interaction, or copy on this site (themb.me). Covers understanding the user, primary job, complexity (Tesler), cognitive load, UX laws, full state systems, recovery, empty/waiting states, hierarchy, typography, spacing, actions, forms, defaults, confirmation vs undo, navigation, microcopy, motion, trust, accessibility, mobile and local (Somali) context, and detecting generic AI UI. Always finish with a craft pass.
---

# Product Craft

A reusable design and product-thinking skill for creating digital products that are simple, useful, intuitive, intentional, and crafted.

The goal is not simply to make the product functional. Make it clear, useful, intuitive, fast, trustworthy, accessible, consistent, human, purposeful and crafted. A working interface is only the starting point.

**Core question:** not only "Does this work?" but "Does this feel obvious, considered, and worth using?" Functional is not automatically good. Good is not automatically crafted.

## On this site specifically

- Change the smallest thing that fixes the problem. Don't redesign what already works.
- Keep the site's voice: calm, minimal, warm paper and ink, one column, plain human copy (no AI-slop phrasing: no "It's not X, it's Y", no hype words).
- Every piece of UI text exists in English, Somali and Arabic (`src/site/i18n.ts` or local `L` objects). Arabic is RTL: check direction, mirrored arrows, mixed English text (`dir="auto"`), and Western digits.
- Never invent facts about Mohamed, Nasiye, numbers or results. Sample content is marked as sample in its data file.
- Verify in the browser (light theme, desktop and 375px mobile, English and Arabic) before deploying with `vercel --prod`.

## 1. Understand the user
Before designing anything, identify: **User** (who), **Goal** (what they're trying to do), **Context** (where/when), **Motivation** (why it matters), **Friction** (what makes it hard), **Knowledge** (what they already understand), **Risk** (what happens if they make a mistake), **Frequency** (once or repeatedly). Never design a screen before understanding the task behind it.

## 2. Find the primary job
Every screen has one clear primary purpose. Ask: what is the most important thing to do here? What information is needed first? What can wait? What should the system handle? What can be removed? If everything looks important, nothing is.

## 3. Manage complexity (Tesler's Law)
Complexity cannot always be removed; decide where it lives. Prefer moving unnecessary complexity from the user into the system. The software remembers codes, formats, steps and rules, and presents a clear action. *Simplify the user's job, not necessarily the underlying system.*

## 4. Reduce cognitive load
Check visible decisions, number of actions, density, navigation choices, form fields, instructions, terminology and hierarchy. Can the user understand what to do within a few seconds? Prefer recognition over recall.

## 5. Apply UX laws when relevant (not mechanically)
- **Hick's Law:** more choices, more decision time. *Reduce decisions without reducing capability.*
- **Fitts's Law:** important controls easy to reach. *Important actions require less physical effort.*
- **Jakob's Law:** users bring expectations from other products. *Don't make users learn your creativity.*
- **Tesler's Law:** *Complexity has to live somewhere.*
- **Doherty Threshold:** fast feedback keeps people engaged. *Never leave users wondering whether the product heard them.*
- **Peak-End Rule:** people remember peaks and endings: success, failure, confirmation, completion, payment, onboarding endings.
- **Goal Gradient:** visible progress motivates (onboarding, uploads, checkout, multi-step).
- **Aesthetic-Usability:** beauty earns forgiveness, but must not hide poor usability.
- **Serial Position:** first and last items are remembered; use hierarchy intentionally.

## 6. Use established patterns
Study how mature products solve it (Apple, WhatsApp, Stripe, Linear, Airbnb, Uber, Spotify, Netflix, Google, Notion, ChatGPT). Study patterns, not styling. Familiarity is often a feature.

## 7. Design the entire state system
Default, loading, empty, error, success, offline, partial data, permission denied, disabled, first-time use, returning user. The edge cases are part of the product.

## 8. Design recovery, not just errors
An error answers: what happened, why (if useful), what to do next. Never create dead ends when recovery is possible. *Errors should help people move forward.*

## 9. Empty states are product moments
Explain why it's empty, what belongs here, what to do next. No decorative filler. *Nothing here is still a state.*

## 10. Waiting is an experience
Choose deliberately: instant feedback, skeleton, progress, optimistic UI, background work, status message. Never show unnecessary loading. Never fake progress. *Waiting is part of the interface.*

## 11. Clear hierarchy
The user immediately knows where they are, what matters, what they can do. Use scale, position, spacing, contrast, type, grouping, alignment. Don't solve hierarchy by making everything bigger or bolder.

## 12. Typography
Typography is interface architecture: readability, size, weight, line height, line length, contrast, hierarchy, consistency. As few styles as necessary.

## 13. Spacing
Close things belong together; different purposes need separation. *The purpose of spacing is structure, not mathematics.*

## 14. Buttons and actions
Say the action ("Send money", not "Continue"). One clear primary action per screen. Hierarchy: primary, secondary, tertiary, destructive.

## 15. Forms
Every field is work you ask for. Prefer autofill, defaults, smart formatting, the right keyboard, inline validation, clear labels. Placeholders are never the only label. *Every field must earn its place.*

## 16. Defaults
Defaults are product decisions: common behaviour, context, previous behaviour, safety, reversibility. *Good defaults make software feel intelligent.*

## 17. Confirmation vs undo
Confirm only destructive, expensive, irreversible or high-risk actions. For reversible actions, Act → Feedback → Undo beats "Are you sure?".

## 18. Navigation
Where am I? Where can I go? How do I return? Organise around user mental models, not internal structure. *Navigation should not require explanation.*

## 19. Microcopy
Clear, short, human, specific, contextual. No corporate language, jargon, generic AI phrasing, unnecessary enthusiasm or long explanations. "Money sent." beats "Your transaction has been successfully processed."

## 20. Notifications
Every notification interrupts. Useful? Timely? Needs action? Could it wait, or stay in the app? *An interruption must earn its attention.*

## 21. Motion
Motion explains cause and effect, hierarchy, space, progress, state change, continuity. *Motion should communicate, not decorate.*

## 22. Trust
Payments, identity, personal data: clear language, predictable behaviour, transparent status, appropriate confirmation, familiar patterns, accurate information, easy recovery, consistency. Don't confuse visual luxury with trust.

## 23. Accessibility
Contrast, text size, touch targets, keyboard navigation, screen readers, colour dependence, motion sensitivity, labels, focus states. Accessibility is product quality.

## 24. Mobile reality
One hand, thumb reach, keyboard, small screens, slow networks, weak devices, interruptions, battery, expensive data, offline.

## 25. Local context
Don't blindly copy Silicon Valley: language, payment systems (EVC Plus, Zaad, eDahab), connectivity, devices, culture, trust, digital literacy, local terms, habits.

## 26. Product personality
Decide what it should feel like (calm, fast, precise…) and make type, copy, motion, spacing, components and interactions support it. Not decoration.

## 27. Detect generic AI UI
Watch for excessive cards, gradients, huge hero text, random glassmorphism, too many pills, generic dashboards, decorative icons, over-rounded corners, empty marketing copy, identical layouts, fake metrics, features without product logic. Ask "Why is this here?" If there's no strong answer, remove it. *Generated is not finished.*

## 28. From generated to crafted: four passes
1. **Product:** does it make sense? Remove what doesn't.
2. **UX:** flow, hierarchy, decisions, feedback, recovery, states.
3. **UI:** type, spacing, layout, components, consistency.
4. **Craft:** anything generic? A point of view? Small interactions considered? Simpler? Complete?

## 29. Study products in the wild
For important problems, study three real products: what they did, why it might work, what's good, what's weak, what to learn. Observe → Understand → Abstract → Adapt. Never Screenshot → Copy.

## 30. Challenge the design
Why does this exist, why here, this size, this order, this wording, this interaction, this default, this many steps? What if it fails, or there's no data? Can the system do it? Can we remove it? What would a first-time user think?

## 31. The craft pass
Clarity, hierarchy, simplicity, consistency, feedback, language, states, interaction, performance, accessibility, personality, detail, purpose.

## 32. Final standard
Not "it looks modern", "it resembles X", "AI generated it", "it follows the system", "it works", "engineering can build it", "it looks clean". Approve when the decisions make sense together: would removing, changing or improving anything make the user's job easier? If yes, keep working.

## Working method
Understand → Research → Simplify → Design → Complete (all states) → Challenge → Craft → Test → Refine → Ship, only when it feels intentional, not merely complete.

**Build the obvious version first. Then earn every difference.** Design so the person barely has to think about the interface. The best craft often disappears into the experience.

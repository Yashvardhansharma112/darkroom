# YK PRODUCE Inc.

## Mission
Create implementation-ready, token-driven UI guidance for YK PRODUCE Inc. that is optimized for consistency, accessibility, and fast delivery across content site.

## Brand
- Product/brand: YK PRODUCE Inc.
- URL: https://ykproduce.co.jp/
- Audience: readers and knowledge seekers
- Product surface: content site

## Style Foundations
- Visual style: minimal, utility-first, accessibility-prioritized
- Main font style: `font.family.primary=Noto Sans JP`, `font.family.stack=Noto Sans JP, sans-serif`, `font.size.base=11.2445px`, `font.weight.base=400`, `font.lineHeight.base=12.9312px`
- Typography scale: `font.size.xs=9.37px`, `font.size.sm=10px`, `font.size.md=11.24px`, `font.size.lg=12.18px`, `font.size.xl=13.12px`, `font.size.2xl=14.99px`, `font.size.3xl=16px`, `font.size.4xl=18.74px`
- Color palette: `color.surface.base=#000000`, `color.text.secondary=#ffffff`, `color.text.tertiary=#888888`, `color.surface.muted=#e1e2e4`
- Spacing scale: `space.1=1.87px`, `space.2=4.69px`, `space.3=6.56px`, `space.4=9.37px`, `space.5=13.12px`, `space.6=18.74px`, `space.7=24.36px`, `space.8=26.24px`
- Radius/shadow/motion tokens: `radius.xs=2.81px`, `radius.sm=7.5px` | `motion.duration.instant=200ms`, `motion.duration.fast=300ms`, `motion.duration.normal=400ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: cards (241), links (39), buttons (9), lists (8), navigation (2).

- Extraction diagnostics: Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.

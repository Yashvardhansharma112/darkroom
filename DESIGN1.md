# Home

## Mission
Create implementation-ready, token-driven UI guidance for Home that is optimized for consistency, accessibility, and fast delivery across documentation site.

## Brand
- Product/brand: Home
- URL: https://www.codebyjesse.com/
- Audience: developers and technical teams
- Product surface: documentation site

## Style Foundations
- Visual style: clean, functional, implementation-oriented
- Main font style: `font.family.primary=PP Neue Montreal`, `font.family.stack=PP Neue Montreal, Verdana, sans-serif`, `font.size.base=14.0556px`, `font.weight.base=400`, `font.lineHeight.base=15.4611px`
- Typography scale: `font.size.xs=14.06px`, `font.size.sm=28.11px`, `font.size.md=31.63px`, `font.size.lg=42.17px`, `font.size.xl=84.33px`
- Color palette: `color.text.primary=#eaeaea`, `color.text.secondary=#131313`, `color.text.tertiary=#ffffff`, `color.surface.base=#000000`, `color.surface.raised=#d9d9d9`
- Spacing scale: `space.1=3.51px`, `space.2=7.03px`, `space.3=10px`, `space.4=14.06px`, `space.5=20px`, `space.6=28.11px`
- Radius/shadow/motion tokens: `radius.xs=3.51px`, `radius.sm=70.28px` | `motion.duration.instant=200ms`, `motion.duration.fast=400ms`, `motion.duration.normal=600ms`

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
- Include known page component density: links (27), buttons (12), navigation (3).

- Extraction diagnostics: Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.

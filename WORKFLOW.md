# AI-Assisted Development Workflow

## Experiment Overview

I built the same settings form twice using Cursor to compare a vague AI-assisted workflow with a specification-driven workflow. The purpose was to evaluate how prompt quality affects correctness, accessibility, edge-case handling, and the amount of human review required.

## Round One: Vague Prompt

For the first round, I used a deliberately minimal prompt:

> “Build a settings form for my capstone project.”

I allowed Cursor to decide the implementation details without providing requirements for fields, validation, accessibility, testing, or file structure. The result was produced quickly, but it required more human review because several implementation decisions were left to the AI. In particular, the generated form did not have sufficiently explicit validation and accessibility requirements.

One AI mistake I caught during review was that the email input did not provide strong enough validation for invalid email values. This demonstrated that accepting AI-generated code without reviewing its behavior can allow incorrect or incomplete functionality into the project.

## Round Two: Specification-Driven Prompt

For the second round, I started from the main branch in a fresh Cursor session. I provided a detailed specification including the required fields, validation rules, accessibility requirements, expected behavior, project constraints, and verification steps. I also instructed Cursor to follow an explore/plan → implement → test → fix workflow.

The second implementation was more structured and predictable. The prompt explicitly required field validation, accessible labels, appropriate input types, error messages, successful submission behavior, and tests. Cursor also had clear instructions about avoiding unnecessary dependencies and unrelated changes.

## Comparison

The main difference between the two branches was the amount of guidance given to the AI. Round One was faster to initiate but required more review to determine whether important requirements had been implemented. Round Two took more effort in prompt preparation but reduced ambiguity and made the expected result easier to verify.

The second workflow also addressed edge cases such as empty fields, invalid email addresses, short passwords, mismatched confirmation passwords, and unsuccessful submission. Accessibility was treated as an explicit requirement instead of something to check only after implementation.

## Lesson Learned

The experiment showed that AI-assisted development is more reliable when the developer provides clear requirements, constraints, examples, and a verification step. My preferred workflow going forward is to inspect the existing project, create a short implementation plan, provide precise requirements, let the AI implement the feature, require tests, review the changes, and verify the final result before committing.

---
title: AI-Powered Assessment Grading Lab
---

# AI-Powered Assessment Grading Lab

Try a short grading exercise, compare your proposed score with a reference, and turn the decision into student feedback.

**Workshop materials.** Open **03 Library Exercise** in the workshop folder and start with `inputs.md`. The exercise uses an invented response. Keep the worked example closed until you have saved your own grade. [Open the workshop materials in Google Drive](https://drive.google.com/drive/folders/128GmeVXb71GWdPG0baF_kiuFxNOUsHdF)

## Start with plain-language grading

Use the question, practice key, and synthetic response in `inputs.md`. The question is worth **1 point**.

> Grade this response using the question and answer key. Give a score out of 1, explain it using the student’s words, and flag anything that needs teacher review.

Save the response. Open a fresh session, add `rubric.md` to the same inputs, and repeat the prompt. Compare how each run scores the student’s explanation. Then open `rubric-writing-guide.md` in **02 Rubric Guides** to see how a teacher turns that decision into a scoring rule.

## 1. Draft a rubric

Use the library question and its practice key.

> Draft a one-point rubric for the library question. Explain what the headcounts establish. Give two reasonable responses a student could write and ask me which deserve credit.

**Output:** A draft rubric and one decision to discuss. After the discussion, open `rubric.md` to see the criteria used in the worked example. The three guides in **02 Rubric Guides** show how the classroom and AP Precalculus approaches informed the combined guide.

## 2. Propose a grade

Open a fresh grading context. Provide the question, practice key, synthetic response, and rubric. Keep the worked example in a separate context.

> Grade this response using the rubric. Return the part ID, maximum points, provisional score, an exact quote from the response, and a short scoring reason. Flag anything you cannot resolve from the evidence.

**Output:** One provisional grading row. Save it before opening the reference.

## 3. Verify the evidence and write feedback

Now open `worked-example.md` and compare it with your saved grade.

> Compare my proposed score with the reference. Identify the evidence that settles the award. Write one sentence of feedback for the student.

**Output:** A reviewed score and a student-facing comment. The worked example shows what those look like for this exercise.

## 4. Try margin annotations · optional

Use a synthetic handwritten response when the facilitator supplies one.

> Use the saved grades and page images to make an annotated PDF. Place scores and short comments in an added margin. Highlight only the exact work being discussed. Keep the original writing readable and label unresolved parts for teacher review.

**Output:** An annotated feedback PDF. Check one note against the score report and its location on the page.

## 5. Measure the baseline · project checkpoint upcoming

Use the same synthetic response, quiz, answer key, model, and settings for two fresh grading sessions. Run B0 with those inputs, then run B1 with the rubric added. Use the same prompt in each session.

> Grade this response in one pass using the supplied materials. Give the part ID, maximum points, provisional score or review flag, exact visible evidence, and a short reason. Return results in a table.

Save both predictions. Then use a separate evaluator context with the verified reference.

> Compare both predictions with the verified scores. Report exact agreement, point error, and any items left for review. Show one difference I can check against the evidence.

**Output:** A paired comparison. The project’s measured baseline results are pending.

## 6. Improve one step · after the baseline

> Pick one failure from the baseline evidence. Change one step that could address it. Keep the other grading conditions fixed and show what changed in the next comparison.

**Output:** A testable change and a before-and-after comparison. Test the chosen workflow on separate examples after the design is fixed.

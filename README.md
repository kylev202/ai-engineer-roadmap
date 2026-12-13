# AI Engineer Roadmap

**▶ Start learning: https://kylev202.github.io/ai-engineer-roadmap/**

Works on phone and desktop, installs like an app, and keeps working offline after the first visit.

[![AI Engineer Roadmap](icons/social.png)](https://kylev202.github.io/ai-engineer-roadmap/)

A free, self-paced roadmap of the concepts behind AI engineering: Python, data and maths,
machine learning, how LLMs work, embeddings and RAG, evaluation, deployment, PyTorch and agents.

It's 89 short lessons in 31 modules and 10 units. Every lesson teaches with cards and quick checks,
asks you to explain the idea back in your own words, and ends with a short quiz. Build lessons open a
Python editor that runs in your browser. Along the way you build two real projects.

**There are no dates and no deadlines.** You go at your own pace: the app simply shows the first
module you haven't finished.

## Who it's for

Anyone who wants to understand how AI systems are built, not just use them: students, career
changers, and developers moving into AI. You need a computer and some time. No maths degree or prior
machine learning is expected; Unit 1 starts from Python basics.

It's a study plan, not a job-hunting plan: every step is there to help you understand a concept
well enough to explain it and build with it.

## Use it

Open the site and press **Start lesson**. That's it: no sign-up, no account, no cost.

- **Roadmap**: the path through every unit and module, with where you are.
- **Skills**: rate yourself on each concept (learning, can explain it, proven) and link your evidence.
- **Projects**: the two projects, their stages, targets and a responsible AI checklist.
- **Progress**: how far along you are, and a progress report you can copy and share.

Your progress is saved in your own browser (localStorage). Nothing is sent anywhere, so progress on
one device doesn't follow you to another.

## What's in it

| Unit | Theme | Modules |
|---|---|---|
| 1 | Python foundations | Python core, by hand · How Python really works · The concepts AI uses without explaining · Vectors, and a rewrite from memory · Review Unit 1 |
| 2 | Data tools and maths | NumPy · pandas · Probability and statistics · Derivatives and Project 1 plan |
| 3 | Machine learning and how LLMs work | Start machine learning · Gradient descent and how LLMs work · Classification and FastAPI · Your first LLM endpoint |
| 4 | Neural networks and RAG | Neural networks and embeddings · Vector database · Full RAG flow |
| 5 | Make Project 1 solid | Chat history · Test your AI · Docker |
| 6 | Ship Project 1 | Deploy · Write it up |
| 7 | More machine learning | Clustering · Recommender systems |
| 8 | PyTorch and agents | PyTorch basics · Tool use and agents |
| 9 | Project 2: a bigger system | Start Project 2 · Test Project 2 · Accounts, permissions and audit log · Deploy Project 2 · Write it up |
| 10 | Keep practising | Keep practising |

Lessons link to free, official material wherever possible: the Python docs, NumPy and pandas guides,
Andrew Ng's Machine Learning Specialization, NeetCode, FastAPI, PyTorch and the main LLM providers' docs.

### The two projects

1. **An assistant that answers only from official sources.** RAG over official pages you choose,
   with a cited link for every answer and a refusal when the sources don't cover the question.
2. **Search and answers over long, connected documents.** Section-level retrieval, measured accuracy,
   accounts and an audit log. The lessons use Australian legislation as the worked example; any large
   document set (your country's laws, technical standards, a big project's docs) works the same way.

## How a lesson works

1. **Warm-up**: up to 3 questions from earlier lessons, so you keep what you learned (missed
   questions come back after 1, 3, 7 and 21 days).
2. **Cards**: one idea at a time, with code, diagrams and a quick check after each.
3. **Explain it back**: write the idea in your own words, then compare with the key points.
4. **Quiz**: a few questions to finish.

Build lessons open a small code editor instead, with a brief, hints and tests. Python runs in
your browser (Pyodide), so there is nothing to install.

## Tips

- Finish a module before you start the next one. There's no rush and no deadline.
- If you're stuck on a problem for 25 minutes, read the solution, then solve it again yourself a few days later.
- Write the code yourself. Use AI to explain things, not to write your answers.
- Use **Skills** honestly: "proven" means you have something to show for it, like a repo or a notebook.

## Run it locally

It's a static site with no build step.

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish it with GitHub Pages

This repo is published at https://kylev202.github.io/ai-engineer-roadmap/ from the `main` branch.
To publish your own fork: Settings → Pages → Build and deployment → Deploy from a branch → `main`,
folder `/ (root)`. It appears at `https://<your-user>.github.io/ai-engineer-roadmap/`.

## Change the content

- `data/plan.json`: units (`months/…`), modules (`weeks/…`), lessons (`tasks/…`), skills, projects and checkpoints.
- `lessons/<unit>.json`: the lesson content (cards, checks, quiz, and the editor projects for build lessons).
- After changing any file the app caches, bump `CACHE` in `sw.js` so returning visitors get the update.

## Contributing

Corrections and improvements are welcome. [Open an issue](https://github.com/kylev202/ai-engineer-roadmap/issues/new)
for a mistake in a lesson, a broken link or an idea for a new module, or send a pull request. Please run `node test/run.js` before you do.

## Tests

```sh
npm i -D playwright
node test/run.js          # the self-paced flow, every tab, and that every lesson has content
node test/lab.js <dir>    # the in-browser Python editor; <dir> holds an unpacked pyodide npm package
```

## License

- Code: [MIT](LICENSE)
- Roadmap and lesson content: [CC BY 4.0](LICENSE-CONTENT.md). Share and adapt it freely, with credit.

Linked courses, documentation and practice sites belong to their owners. Nothing here is
affiliated with or endorsed by them.

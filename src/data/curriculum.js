// AUTO-GENERATED. Python/ML/NLP from the curriculum design; SQL = real company interview questions (source-linked).
export const sections = [
  {
    "id": "python",
    "title": "Python",
    "emoji": "🐍",
    "blurb": "From reading code to writing long, structured programs — plus coding-interview patterns.",
    "overview": "A from-scratch programming-fluency section for an analyst who is strong in SQL but weak at WRITING code and functions and freezes when asked to build a long program from a blank file. It deliberately separates three skills she conflates: (1) raw Python control flow + function authoring + building a multi-function PROGRAM end-to-end (the core gap — she can read code but can't compose 100 lines from scratch), (2) the pandas analyst workflow she half-knows, refactored into reusable functions instead of one-off cells, and (3) the analyst-flavored coding-interview pattern set (string/array/dict, counting, two-pointer, hashing, sorting, recursion, Big-O) she'll be quizzed on live. Every lesson follows her Teach->Show->micro->Do->Visualize loop with a runnable micro-example BEFORE any real-data TODO, short one-line hints (no docstring walls), generic fintech/customer-analytics framing, and graduated difficulty (early TODOs nearly complete, later ones open-ended). Interview readiness is built in: each lesson lists the live-coding/whiteboard questions it prepares her to answer, and the Coding Fluency track climbs from tiny snippets to a self-authored ~120-line churn-report program — the concrete proof she can now \"write long structured programs and know how.\"",
    "tracks": [
      {
        "name": "Coding Fluency (write & compose programs from scratch)",
        "lessons": [
          {
            "id": "py-cf-01",
            "title": "Variables, Types & f-strings — Reading vs Writing Code",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "foundational",
            "estMinutes": 25,
            "teaches": "Confidently declare/cast types and format output; close the read-vs-write gap by typing every line yourself.",
            "whatYouDo": "Micro: run a 6-line cell declaring str/int/float/bool and printing each with type(). Do: from a BLANK cell, build a 1-line 'customer summary' that interpolates name, MRR (`${x:,.0f}`), and churn risk (`{r:.1%}`) for a fintech user. Hint: `f\"{rate:.1%}\"` gives one-decimal percent.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What's the difference between `=` and `==`?",
              "How do you convert the string \"42\" to an integer, and what happens on \"42.5\"?",
              "Format 0.0345 as a percentage with two decimals using an f-string.",
              "What does `type()` return and when would you check it?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 1) + notes/cheatsheet_python.py (sections 1-2)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-02",
            "title": "Control Flow — if/elif/else, Boolean Logic & the Ternary",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Branch on conditions, combine with and/or/not, and know when truthiness bites you.",
            "whatYouDo": "Micro: a credit-score -> segment ladder (premium/standard/subprime) using if/elif/else. Do: write `risk_band(tenure, monthly_charges)` returning 'high'/'med'/'low' with compound conditions; then collapse one branch into a ternary. Hint: `label = 'high' if score >= 700 else 'low'`.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Which values are falsy in Python (0, '', [], None, ...)?",
              "Rewrite a 3-branch if/else as nested ternaries — when is that a bad idea?",
              "Why use `is None` instead of `== None`?",
              "How do `and`/`or` short-circuit, and how is that useful?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 1 conditionals) + cheatsheet_python.py (section 6)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-03",
            "title": "Lists & Iteration Patterns — for, enumerate, zip, range",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "foundational",
            "estMinutes": 35,
            "teaches": "The four iteration patterns that cover 90% of loops; build-a-list-in-a-loop muscle memory.",
            "whatYouDo": "Micro: loop a list of channels with plain for, then enumerate, then zip two parallel lists (channel, ctr). Do: given monthly revenue list, build `growth_pct` (a new list of MoM % changes) with a loop + append. Hint: compare `rev[i]` to `rev[i-1]`; start the loop at index 1.",
            "model": "",
            "tools": [
              "python-stdlib",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "When do you use enumerate vs range(len(x))?",
              "How does zip handle lists of unequal length?",
              "Walk through indexing/slicing: what is lst[-1], lst[1:3], lst[::-1]?",
              "Build a running total over a list without using sum()."
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 2) + cheatsheet_python.py (section 5)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-04",
            "title": "Dictionaries, Sets & Tuples — Pick the Right Structure",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "foundational",
            "estMinutes": 35,
            "teaches": "Map keys->values, dedupe with sets, lock data with tuples; the structure-choice instinct interviewers probe.",
            "whatYouDo": "Micro: a quality_map dict (loop .items(), .get with default), a set to dedupe a channel list, a tuple to return two values. Do: from a list of (customer_id, plan) pairs, build a dict counting customers per plan WITHOUT collections.Counter. Hint: `counts[plan] = counts.get(plan, 0) + 1`.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "When would you use a set over a list — what's the lookup complexity?",
              "How do you safely read a possibly-missing dict key two different ways?",
              "Why are tuples used as dict keys but lists can't be?",
              "Count item frequencies in a list using only a dict."
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 3) + cheatsheet_python.py (section 4)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-05",
            "title": "Comprehensions — List, Dict & Set the Pythonic Way",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 30,
            "teaches": "Translate loop+append/filter into comprehensions and back — and know when a loop is clearer.",
            "whatYouDo": "Micro: convert a doubled-list loop into a list comp, add an `if` filter, then a dict comp `{k: v*100 for ...}`. Do: from a customers list-of-dicts, build (a) a list of ids where spend>mean and (b) a dict id->tier via comprehension. Hint: you can put a ternary inside: `[ 'hi' if s>500 else 'lo' for s in spend ]`.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Rewrite this for-loop+append as a list comprehension.",
              "When does a comprehension hurt readability vs a loop?",
              "Write a dict comprehension that inverts a {k:v} mapping.",
              "What's the difference between a list comp and a generator expression?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 2 comp examples) + cheatsheet_python.py (section 3)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-06",
            "title": "Writing Functions I — Parameters, return, and return-vs-print",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "The #1 self-identified gap: author a function from scratch and nail return vs side-effect.",
            "whatYouDo": "Micro: `double(x)`, then a function that PRINTS vs one that RETURNS (show the None trap), then 'return exits immediately'. Do: write `conversion_rate(conversions, visitors, as_pct=True)` from a blank cell; prove `as_pct=False` path. Hint: `return rate*100 if as_pct else rate`.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What's the difference between return and print, and what does a function with no return give back?",
              "What happens to code after a return statement?",
              "Why is `def f(items=[])` a classic bug, and how do you fix it?",
              "Write a function with a default argument and call it three different ways."
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 4, incl. the predict-the-output drills) + cheatsheet_python.py (section 7)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-07",
            "title": "Writing Functions II — *args, **kwargs, Scope & Pure vs Side-Effect",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Variable-arity functions, local vs global scope, and why pure functions are testable.",
            "whatYouDo": "Micro: `total(*amounts)` summing any count; `log_event(event, **details)` collecting kwargs; a scope demo (local shadows global). Do: write a PURE `apply_discount(price, pct)` and a SIDE-EFFECT `record_sale(cart, item)` that mutates a list — explain which you'd unit-test and why. Hint: pure = same inputs -> same output, no outside mutation.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What do *args and **kwargs collect, and what types are they inside the function?",
              "Explain local vs global scope; what does the `global` keyword do?",
              "What is a pure function and why is it easier to test?",
              "If you pass a list into a function and append to it, does the caller's list change? Why?"
            ],
            "source": "cheatsheet_python.py (section 7 *args/**kwargs) + new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-08",
            "title": "Composing Functions — Small Functions That Call Each Other",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 45,
            "teaches": "Decomposition: break a task into helpers, then a top-level function that orchestrates them — the skill behind 'long structured programs'.",
            "whatYouDo": "Micro: `clean(name)` -> `score(row)` -> `summarize(rows)` shown calling each other on 3 dict rows. Do: given raw signup records, write `parse_record`, `is_active`, and a `summary(records)` that uses both and returns a dict of {active, churned, avg_tenure}. Hint: top-level fn loops records and delegates per-row work to helpers.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "How do you decide where to split one big function into smaller ones?",
              "What does 'single responsibility' mean for a function?",
              "Trace the call stack when summary() calls is_active() inside a loop.",
              "How would you test each helper independently?"
            ],
            "source": "new (builds toward capstone)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-09",
            "title": "Files & Error Handling — Reading Input the Real World Gives You",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Open/read files with `with`, parse lines, and guard with try/except (only for cases that actually happen).",
            "whatYouDo": "Micro: write+read a tiny CSV-ish text file with `with open(...)`, split lines, then a try/except around `int('oops')`. Do: read a small transactions file, sum revenue, and skip malformed rows with try/except (count how many you skipped). Hint: wrap only the `float(parts[2])` that can fail — don't blanket try/except the whole loop.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Why use `with open(...)` instead of open/close manually?",
              "Difference between catching `Exception` broadly vs a specific error — which is better and why?",
              "What's the difference between an error you should catch and one you should let crash?",
              "How do you read a file line by line without loading it all into memory?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-10",
            "title": "Classes Intro — When a Dict Isn't Enough",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Read and write a simple class (__init__, attributes, methods); know when an object beats a dict.",
            "whatYouDo": "Micro: a `Customer` class with `__init__(self, id, mrr)`, a `.ltv(months)` method, and `__repr__`. Do: add a `Cohort` class that holds a list of Customers and a `.avg_ltv()` method. Hint: store the list on `self.members` in __init__, then loop it in the method.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What is `self` and why is it the first parameter?",
              "When would you reach for a class instead of a dict or a tuple?",
              "What does `__init__` do, and what's `__repr__` for?",
              "Difference between an instance attribute and a method?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-11",
            "title": "Reading, Refactoring & Debugging Someone Else's Code",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "advanced",
            "estMinutes": 45,
            "teaches": "The interview-and-job reality: trace unfamiliar code, find the bug, and tighten it without breaking behavior.",
            "whatYouDo": "Micro: a 12-line function with an off-by-one + a mutable-default bug; predict output, then fix. Do: take a messy 30-line 'churn report' script (nested loops, repeated code) and refactor it into 3 named functions with identical output. Hint: extract the repeated block first; run before AND after to confirm same result.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Walk me through how you'd debug code that gives a wrong number but no error.",
              "Spot the bug: `for i in range(len(x)): total += x[i+1]`.",
              "How do you refactor safely when there are no tests?",
              "What's an off-by-one error and where do they usually hide?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (predict-the-output cells) + new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-cf-12",
            "title": "CAPSTONE — Write a ~120-Line Churn-Report Program from a Blank File",
            "section": "python",
            "track": "Coding Fluency (write & compose programs from scratch)",
            "difficulty": "advanced",
            "estMinutes": 90,
            "teaches": "Synthesis: turn a blank file into a working, structured, multi-function program — the explicit goal of this whole track.",
            "whatYouDo": "PROJECT: From an empty file, author a multi-function program that ingests the Telco churn CSV (raw text, no pandas), parses rows, computes churn rate overall and by Contract type, flags high-risk customers, and writes a formatted text report. Compose ~6 functions (load, parse, segment, summarize, format_report, main) you wrote in lessons 06-11. Success: runs end-to-end from `python churn_report.py`, output matches a provided reference summary, every function under ~20 lines, no copy-paste duplication. This is the proof she can build a long structured program. Hint: write `main()` last as the orchestrator that calls the others in order.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Already on her disk; small, clean, churn-themed CSV she can parse with pure Python to prove end-to-end program-building without pandas."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "PythonCell"
            ],
            "interviewQuestions": [
              "Walk me through the structure of a program you wrote from scratch — why those functions?",
              "How did you decide what each function should and shouldn't do?",
              "If I asked you to add 'churn by payment method', where in your code would that go?",
              "How would you make this program testable?"
            ],
            "source": "new (capstone; reuses lessons 06-11) + data/WA_Fn-UseC_-Telco-Customer-Churn.csv",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Data with Pandas (the analyst workflow as reusable code)",
        "lessons": [
          {
            "id": "py-pd-01",
            "title": "Load & Inspect — First 5 Minutes With Any DataFrame",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "foundational",
            "estMinutes": 25,
            "teaches": "The reflexive inspect sequence (head/shape/dtypes/info/describe/isna) on real churn data.",
            "whatYouDo": "Micro: build a 5-row DataFrame inline, run the inspect sequence. Do: load the Telco churn CSV in a PythonCell and answer: rows? which columns are object vs numeric? which has nulls? Hint: `df.isna().sum()` and watch TotalCharges (it hides blanks as strings).",
            "model": "",
            "tools": [
              "pandas"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What's your first move when handed an unfamiliar dataset?",
              "Difference between df.describe() and df.info()?",
              "How do you find which columns have missing values and how many?",
              "What does df.shape return and in what order?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 5) + cheatsheet_python.py (section 8) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-02",
            "title": "Select, Filter & Boolean Masks — pandas vs SQL WHERE",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Column selection, single/multi-condition boolean masks, and the `&`/`|`+parentheses gotcha (vs SQL AND/OR she knows).",
            "whatYouDo": "Micro: filter a 5-row df by one then two conditions. Do: on Telco, get month-to-month customers with MonthlyCharges>70 who churned; count them. Hint: `df[(a) & (b)]` — each condition in its own parens, use `&` not `and`.",
            "model": "",
            "tools": [
              "pandas"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "SqlCell"
            ],
            "interviewQuestions": [
              "Translate `WHERE plan='pro' AND logins>30` into pandas.",
              "Why `&` and parentheses instead of `and` in a pandas filter?",
              "How do you select multiple columns and why does df[['a','b']] use double brackets?",
              "Filter rows where a column is in a list of values (pandas isin)."
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 5 filtering) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-03",
            "title": "Derive Columns — apply, np.where & Binning",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Create features: arithmetic columns, binary flags, conditional buckets — the daily analyst move.",
            "whatYouDo": "Micro: add spend_per_login, an is_paying flag, and an engagement bucket on a tiny df. Do: on Telco, add `tenure_bucket` (0-12/13-36/37+), `is_high_value` flag, and `charges_per_month_of_tenure`. Hint: `pd.cut(df['tenure'], bins=[0,12,36,100], labels=[...])`.",
            "model": "",
            "tools": [
              "pandas",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "When do you use .apply() vs vectorized arithmetic — which is faster?",
              "How do you create a binary flag column from a condition?",
              "Bin a continuous column into 3 labeled buckets.",
              "What does np.where(cond, a, b) do?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Part 5 new columns) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-04",
            "title": "groupby & agg — The pandas Equivalent of GROUP BY",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Single and multi-metric aggregation with named outputs; the bridge from her strong SQL GROUP BY.",
            "whatYouDo": "Micro: groupby segment -> mean spend, then multi-agg with named columns. Do: on Telco, churn rate by Contract AND by InternetService using `.agg(churn_rate=('Churn_flag','mean'), n=('customerID','count'))`. Hint: make a 0/1 Churn_flag first so mean = rate.",
            "model": "",
            "tools": [
              "pandas"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "SqlCell"
            ],
            "interviewQuestions": [
              "Write the pandas equivalent of `SELECT seg, AVG(x), COUNT(*) GROUP BY seg`.",
              "How do you produce multiple named aggregations in one groupby?",
              "How do you compute a rate (mean of a 0/1 flag) per group?",
              "groupby vs pivot_table — when each?"
            ],
            "source": "cheatsheet_python.py (section 8 groupby) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-05",
            "title": "Clean Messy Data — Nulls, Types & Duplicates",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Handle the real mess: coerce types, decide fillna vs dropna, dedupe — judgment, not just syntax.",
            "whatYouDo": "Micro: fillna(0), dropna(subset=...), drop_duplicates on a tiny df. Do: fix Telco's TotalCharges (blank strings -> NaN -> numeric), decide and justify fill vs drop, and confirm no dupes on customerID. Hint: `pd.to_numeric(df['TotalCharges'], errors='coerce')` turns bad strings into NaN.",
            "model": "",
            "tools": [
              "pandas"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "When do you fill missing values vs drop the rows?",
              "A numeric column loaded as object/string — how do you diagnose and fix it?",
              "How do you find and remove duplicate records on a key column?",
              "What's the risk of fillna(0) on a charges column?"
            ],
            "source": "cheatsheet_python.py (section 8 missing values) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-06",
            "title": "Merge & Reshape — JOINs and Pivots in pandas",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Combine tables with merge (how= semantics) and reshape with pivot_table — analyst plumbing.",
            "whatYouDo": "Micro: merge two 3-row frames on a key with how='left', then a tiny pivot_table. Do: split Telco into a 'demographics' frame and a 'billing' frame, merge them back, and pivot churn rate by Contract x InternetService. Hint: `how='left'` keeps all left rows; check row count before/after to catch fan-out.",
            "model": "",
            "tools": [
              "pandas"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Explain inner vs left vs outer join with a row-count example.",
              "How do you detect an accidental fan-out (duplicated rows) after a merge?",
              "Reshape long->wide with pivot_table; how do you choose the aggfunc?",
              "When would you use merge vs concat?"
            ],
            "source": "cheatsheet_python.py (section 8 merge) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-07",
            "title": "Visualize the Workflow — One Figure That Tells the Churn Story",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Turn the analysis into a single labeled multi-panel figure AND package it as a callable function (ties pandas to the Coding Fluency track).",
            "whatYouDo": "Micro: the create-fig -> plot -> label -> show pattern (bar + hist) on 5 rows. Do: build a 2x2 figure on Telco — churn rate by Contract (bar), tenure distribution split by churn (hist), MonthlyCharges vs tenure colored by churn (scatter), churn by InternetService (bar) — then wrap it in a reusable `plot_churn_overview(df)` function. Hint: `axes[0,0].axvline(df['x'].mean(), color='red', linestyle='--')` for reference lines.",
            "model": "",
            "tools": [
              "pandas",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "What's the standard matplotlib figure-building pattern?",
              "How do you put four related charts in one figure?",
              "When is a histogram better than a bar chart for telling a story?",
              "How would you turn an ad-hoc plotting cell into a reusable function?"
            ],
            "source": "notebooks/00_python_fundamentals.ipynb (Parts 6-7, incl. the unfinished 7.3 grid) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-pd-08",
            "title": "PROJECT — Reusable Analyst Toolkit (refactor cells into a module)",
            "section": "python",
            "track": "Data with Pandas (the analyst workflow as reusable code)",
            "difficulty": "advanced",
            "estMinutes": 75,
            "teaches": "Promote scattered analysis cells into a clean, reusable module — directly attacks 'I can only write one-off cells'.",
            "whatYouDo": "PROJECT: Collect the pandas steps from pd-01..07 into a small `churn_eda.py` module of functions (load_clean, add_features, churn_by, plot_churn_overview) and call them from a thin notebook that produces a one-screen churn EDA. Success: notebook is <15 lines because the logic lives in tested functions; rerunning on a fresh CSV reproduces the same tables/figure. Bridges 'pandas one-liners' to 'structured reusable code'. Hint: each function takes a df and returns a df (or a fig) — keep them pure so you can chain them.",
            "model": "",
            "tools": [
              "pandas",
              "matplotlib"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Same on-disk churn CSV; reusing it lets her focus on code structure (functions/module) rather than learning new data."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "PythonCell"
            ],
            "interviewQuestions": [
              "How do you turn a messy analysis notebook into reusable code?",
              "Why keep DataFrame-transforming functions pure?",
              "How would you let a teammate run your EDA on a new month's file?",
              "What belongs in a .py module vs the notebook?"
            ],
            "source": "new (capstone for pandas track) + Telco CSV",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Coding-Interview Patterns (analyst-appropriate live-coding)",
        "lessons": [
          {
            "id": "py-ip-01",
            "title": "Big-O Intuition — Why Two Loops Is Often a Hash Away From Fast",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Read time/space complexity well enough to say O(n) vs O(n^2) out loud and justify a data-structure choice.",
            "whatYouDo": "Micro: time a nested-loop 'has duplicate' (O(n^2)) vs a set version (O(n)) on a list. Do: estimate Big-O of three given snippets and explain each in one line. Hint: a dict/set lookup is ~O(1); a list `in` is O(n).",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What's the time complexity of this loop, and how do you know?",
              "Why is a dict lookup faster than scanning a list?",
              "Give an O(n^2) solution and then improve it to O(n).",
              "What's the difference between time and space complexity?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-02",
            "title": "String Manipulation — Counting, Reversing, Palindromes",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "foundational",
            "estMinutes": 35,
            "teaches": "Core string ops without reaching for libraries: index, slice, build, count chars.",
            "whatYouDo": "Micro: reverse a string with slicing and with a loop; count vowels with a dict. Do: (1) is-palindrome ignoring case/spaces, (2) first non-repeating character. Hint: `s[::-1]` reverses; build a char->count dict then scan for the first count==1.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Reverse a string two different ways.",
              "Check if a string is a palindrome (ignore case and spaces).",
              "Find the first non-repeating character in a string.",
              "Count character frequencies without collections.Counter."
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-03",
            "title": "Hashing Patterns — Two-Sum, Frequency Counts, Anagrams",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "The single most-tested idea: use a dict/set to trade space for speed (the O(n^2)->O(n) move).",
            "whatYouDo": "Micro: build a frequency dict, then a 'seen' set demo. Do: (1) Two-Sum returning indices via a value->index dict, (2) group two strings as anagrams via sorted-key or count-dict. Hint: for two-sum store `seen[value]=index` and check `target-value` each step.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Solve Two-Sum in O(n) — what does the hash map store?",
              "Determine if two strings are anagrams.",
              "Find the most frequent element in a list.",
              "How does a hash map turn an O(n^2) loop into O(n)?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-04",
            "title": "Array & Two-Pointer — Dedupe, Pair-Sum, Merge Sorted",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "The two-pointer technique on sorted arrays and in-place array edits.",
            "whatYouDo": "Micro: a left/right pointer summing toward a target on a sorted list. Do: (1) pair-sum on a sorted array with two pointers, (2) merge two sorted lists into one sorted list. Hint: move `left` up when sum is too small, `right` down when too big.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Find a pair summing to target in a sorted array using two pointers.",
              "Merge two sorted lists without using sorted().",
              "Remove duplicates from a sorted array in place.",
              "When does two-pointer beat a hash map, and vice versa?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-05",
            "title": "Sorting & Custom Keys — sorted(), key=, Top-N",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Sort by custom keys/lambdas, sort lists of tuples/dicts, and get Top-N — the most analyst-relevant pattern.",
            "whatYouDo": "Micro: sort a list of tuples by 2nd element with `key=lambda t: t[1]`. Do: given customers as dicts, return the top-3 by spend, then break ties by tenure. Hint: `sorted(rows, key=lambda r: (-r['spend'], -r['tenure']))[:3]` sorts descending on both.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Sort a list of dicts by a field, descending.",
              "Sort by two keys with a tie-breaker.",
              "Get the top-N elements — sorted() vs heapq, when each?",
              "What's the time complexity of Python's sort?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-06",
            "title": "Recursion Basics — Factorial, Fibonacci & the Call Stack",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Read and write a simple recursive function, identify base/recursive cases, and recognize when iteration is better.",
            "whatYouDo": "Micro: factorial recursively, trace the call stack on paper/print. Do: (1) recursive sum of a nested list, (2) Fibonacci recursively then memoized with a dict — compare call counts. Hint: every recursion needs a base case that returns WITHOUT recursing.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Write factorial recursively and identify the base case.",
              "What's the downside of naive recursive Fibonacci, and how does memoization fix it?",
              "Sum a nested/irregular list recursively.",
              "When would you choose iteration over recursion?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "py-ip-07",
            "title": "Mock Interview — A Timed Analyst-Flavored Problem Set",
            "section": "python",
            "track": "Coding-Interview Patterns (analyst-appropriate live-coding)",
            "difficulty": "advanced",
            "estMinutes": 60,
            "teaches": "Integrate all patterns under time pressure and practice talking through approach + complexity like a live interview.",
            "whatYouDo": "TIMED SET (no peeking): 4 problems in 45 min, framed in customer-analytics terms — (1) churn-rate from a list of 0/1 flags [counting], (2) top-3 segments by revenue [sort+dict], (3) find two campaigns whose budgets sum to a cap [hashing], (4) detect a palindrome customer-ID [strings]. Then narrate Big-O for each. Success: all 4 pass given tests AND she states complexity out loud. Hint: pick the pattern FIRST (count? hash? sort? two-pointer?) before writing code.",
            "model": "",
            "tools": [
              "python-stdlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Talk me through your approach before you start coding.",
              "What's the time and space complexity of your solution?",
              "Can you make it faster, and what would you trade?",
              "How would you test this with edge cases (empty input, ties, one element)?"
            ],
            "source": "new (synthesis of ip-01..06)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      }
    ]
  },
  {
    "id": "ml",
    "title": "Machine Learning",
    "emoji": "🤖",
    "blurb": "Concepts in-browser, a classic-model zoo you build in VS Code on real Kaggle data.",
    "overview": "A three-track ML curriculum that keeps Iris's concept foundations and bolts on a hands-on classic-model zoo plus an interview-prep layer. FOUNDATIONS (in-browser <PythonCell>) makes the workflow, leakage, CV, metrics, threshold economics, gradient descent, bias-variance, feature engineering, and tuning visual and runnable. MODEL ZOO is one lesson per classic algorithm — intuition + when-to-use + a VS Code project on a specific real Kaggle dataset (heavy training that can't run in Pyodide) + interview Q&A. APPLIED/INTERVIEW gives a model-selection cheat, the live <ChurnDemo>, an end-to-end capstone, and a pure ML-interview Q&A drill. Every lesson follows her two hard rules: (1) a runnable micro-example FIRST, then do-it-on-real-data; (2) no bloat — short comments, one-line hints, no docstring walls (a fix vs. her current notebooks, which she flagged as over-scaffolded). Framing is generic fintech/customer-analytics (churn, LTV, segmentation), not Amex-specific. Concrete metrics are pulled from her own notebooks so numbers feel familiar (churn 27% base rate, LogReg acc 0.81/recall 0.56, balanced recall 0.80, XGB recall 0.66, AUC 0.82–0.84; California housing GB R²=0.82; Ames log-skew 1.88→0.12). Interview readiness is the through-line: each lesson lists the interview questions it lets her answer cold.",
    "tracks": [
      {
        "name": "Foundations (in-browser concepts)",
        "lessons": [
          {
            "id": "ml-f01",
            "title": "The ML Workflow End-to-End",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 25,
            "teaches": "The 7-step loop (EDA → clean → feature-eng → split → train → evaluate → iterate) as one mental model every project reuses.",
            "whatYouDo": "In a <PythonCell>, run a 5-row fintech mini-frame end-to-end (load → split → fit LinearRegression → score), then re-run the identical 6 lines on the in-hub Telco frame. Hint: the sklearn loop is always model = X(); model.fit(X_train,y_train); model.predict(X_test).",
            "model": "",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Walk me through your end-to-end ML process.",
              "Where do you spend the most time on a real project, and why?"
            ],
            "source": "01_first_ml_project.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f02",
            "title": "Train/Test Split & Data Leakage",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Why we hold out test data, stratify for imbalance, and how leakage (fitting the scaler on all data) silently inflates scores.",
            "whatYouDo": "Micro-example: fit StandardScaler on train-only vs. on all-data and compare a 6-row leak. Then on Telco, do the correct stratified 70/30 split and confirm churn rate stays 26.5% in both halves (her own number). Hint: scaler.fit_transform(X_train) then scaler.transform(X_test) — never fit on test.",
            "model": "",
            "tools": [
              "pandas",
              "sklearn"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What is data leakage and how do you prevent it?",
              "Why stratify a split? When does a random split go wrong?",
              "Should you fit the scaler before or after the split?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f03",
            "title": "Cross-Validation Done Right",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "K-fold gives a mean AND a variance of performance; a single split is noisy. cross_val_score sign convention (neg MSE).",
            "whatYouDo": "Micro-example: 5-fold CV on a tiny LTV frame, print per-fold RMSE + std. Then 5-fold CV a logistic model on Telco and compare the spread to her single-split 0.81 accuracy. Hint: rmse = np.sqrt(-cross_val_score(m, X, y, scoring='neg_mean_squared_error', cv=5)).",
            "model": "",
            "tools": [
              "sklearn",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "Why cross-validate instead of one train/test split?",
              "What does the std across folds tell you?",
              "When would you use stratified K-fold or group K-fold?"
            ],
            "source": "02_house_prices_kaggle.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f04",
            "title": "Regression Metrics: RMSE, MAE, R²",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 25,
            "teaches": "What each regression metric means, when RMSE punishes outliers more than MAE, and how to read R².",
            "whatYouDo": "Micro-example: compute MSE/RMSE/MAE/R² by hand on 5 predictions, then verify with sklearn. Reproduce her California-housing LinReg R²=0.576 / RMSE=0.746 and explain what 0.576 means to a stakeholder. Hint: rmse = np.sqrt(mean_squared_error(y, yhat)).",
            "model": "",
            "tools": [
              "sklearn",
              "numpy",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "RMSE vs MAE — when do you prefer each?",
              "What does R²=0.58 actually mean?",
              "Can R² be negative?"
            ],
            "source": "01_first_ml_project.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f05",
            "title": "Classification Metrics & the Confusion Matrix",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 35,
            "teaches": "Why accuracy lies on imbalanced data; precision vs recall vs F1 vs AUC, read straight off the confusion matrix.",
            "whatYouDo": "Micro-example: build a 2x2 confusion matrix by hand and derive precision/recall. Then on Telco reproduce her LogReg report (acc 0.81 but churn recall only 0.56) and contrast with the 73% lazy baseline. Hint: precision = TP/(TP+FP), recall = TP/(TP+FN).",
            "model": "",
            "tools": [
              "sklearn",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Why is accuracy misleading for churn/fraud?",
              "Precision vs recall — give a business example of each mattering more.",
              "What is AUC and what does 0.83 mean?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f06",
            "title": "Threshold Economics: Where to Draw the Line",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "The decision threshold — not the algorithm — sets the catch-rate; pick it by expected value (save value vs offer cost).",
            "whatYouDo": "Micro-example: sweep thresholds 0.1→0.9 on predicted churn probabilities and plot precision/recall trade-off. Then compute Net value = caught×save − false_alarms×offer for 3 thresholds on Telco and pick the profit-max point. Hint: y_pred = (proba >= t).astype(int).",
            "model": "",
            "tools": [
              "sklearn",
              "numpy",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "How do you choose a classification threshold?",
              "Two models have the same AUC — how do you pick between them?",
              "How do you turn a probability model into a business decision?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f07",
            "title": "Gradient Descent, Visually",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "The optimizer behind linear/logistic regression and neural nets: gradient direction, learning rate, convergence, divergence.",
            "whatYouDo": "Re-run her J(x)=(x-5)²+3 descent in a <PythonCell>, then compare learning rates 0.01/0.1/0.5/0.95 and watch lr>1.0 diverge. Hint: x = x - lr * gradient(x), looped until the cost stops changing.",
            "model": "",
            "tools": [
              "numpy",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Explain gradient descent in one minute.",
              "What happens if the learning rate is too large? Too small?",
              "Batch vs stochastic vs mini-batch gradient descent?"
            ],
            "source": "01_gradient_descent.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f08",
            "title": "Bias–Variance & Overfitting (Slider)",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Underfit vs overfit as a tunable trade-off; train-vs-test gap is the tell; how complexity moves it.",
            "whatYouDo": "Interactive: fit polynomials of degree 1→15 to noisy data and slide degree to watch train error fall while test error U-turns. Hint: PolynomialFeatures(degree=d) into LinearRegression, plot train vs test RMSE per degree.",
            "model": "",
            "tools": [
              "sklearn",
              "numpy",
              "matplotlib"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Define bias and variance.",
              "How do you detect overfitting? How do you fix it?",
              "Why does more model complexity eventually hurt?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f09",
            "title": "Feature Engineering & Scaling",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Log transforms for skew, one-hot vs label encoding, when scaling matters (KNN/SVM/logistic) vs when it doesn't (trees).",
            "whatYouDo": "Micro-example: log1p a skewed spend column and one-hot a 3-category column on a tiny frame. Then reproduce the Ames log-transform that drops SalePrice skew from 1.88 to 0.12, and one-hot Telco's text columns. Hint: np.log1p() handles zeros; pd.get_dummies(drop_first=True).",
            "model": "",
            "tools": [
              "pandas",
              "numpy",
              "sklearn"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Why log-transform a skewed target?",
              "One-hot vs label encoding — when each?",
              "Which models need feature scaling and which don't?"
            ],
            "source": "02_house_prices_kaggle.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-f10",
            "title": "Hyperparameter Tuning with GridSearchCV",
            "section": "ml",
            "track": "Foundations (in-browser concepts)",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Systematic search over a param grid with CV baked in; train/val/test discipline; Grid vs Randomized search.",
            "whatYouDo": "Micro-example: GridSearchCV over Ridge alphas on a tiny frame, read best_params_/best_score_. Then tune a RandomForest (n_estimators × max_depth) on Telco and report the CV-best. Hint: GridSearchCV(model, param_grid, cv=5, scoring='roc_auc').fit(X,y).",
            "model": "",
            "tools": [
              "sklearn"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "How do you tune hyperparameters without leaking the test set?",
              "Grid vs random search — trade-offs?",
              "What's a validation set for if you already cross-validate?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Classic-Model Zoo (VS Code + Kaggle)",
        "lessons": [
          {
            "id": "ml-z01",
            "title": "Linear Regression — Predicting Sale Price",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "foundational",
            "estMinutes": 90,
            "teaches": "OLS intuition (best-fit line, coefficients as weights), assumptions, residual diagnostics, and the log-target trick — the regression baseline every other model is judged against.",
            "whatYouDo": "VS Code project: predict house sale price on the Ames dataset (1460×81). Build the full pipeline — log-transform target, impute, encode, fit LinearRegression + Ridge + Lasso, CV-RMSE in log space. Success: beat 0.15 log-RMSE and read the residual plot. Hint: y = np.log1p(SalePrice); predict then np.expm1 back.",
            "model": "Linear Regression (+ Ridge/Lasso)",
            "tools": [
              "pandas",
              "sklearn",
              "numpy",
              "matplotlib"
            ],
            "dataset": {
              "name": "House Prices - Advanced Regression Techniques",
              "slug": "house-prices-advanced-regression-techniques",
              "url": "https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques",
              "why": "The canonical beginner regression competition; she already has it on disk and a half-built notebook to finish."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "What assumptions does linear regression make?",
              "How do you interpret a coefficient?",
              "Ridge vs Lasso vs plain OLS?"
            ],
            "source": "02_house_prices_kaggle.ipynb",
            "addressesGap": "",
            "category": "Regression",
            "status": "ready"
          },
          {
            "id": "ml-z02",
            "title": "Logistic Regression — Churn & Survival",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "foundational",
            "estMinutes": 75,
            "teaches": "The sigmoid, log-odds, why it's a classifier not a regressor, coefficient interpretation as odds ratios, class_weight for imbalance — the interpretable classification baseline.",
            "whatYouDo": "VS Code project: predict survival on Titanic (encode sex/embarked, impute age), then port the same pipeline to Telco churn. Success: match her churn AUC ~0.83 and explain top odds-ratio drivers. Hint: model.predict_proba(X)[:,1] gives P(class=1); exp(coef_) gives odds ratios.",
            "model": "Logistic Regression",
            "tools": [
              "pandas",
              "sklearn",
              "numpy"
            ],
            "dataset": {
              "name": "Titanic - Machine Learning from Disaster",
              "slug": "titanic",
              "url": "https://www.kaggle.com/competitions/titanic",
              "why": "The universal intro classification dataset — small, clean enough, and the #1 thing interviewers reference."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "How is logistic regression different from linear regression?",
              "What does a logistic coefficient mean?",
              "How do you handle class imbalance in logistic regression?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z03",
            "title": "K-Nearest Neighbors — Lazy Learning",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "foundational",
            "estMinutes": 70,
            "teaches": "Distance-based prediction, why k and scaling are everything, the curse of dimensionality, lazy (no-train) learners.",
            "whatYouDo": "VS Code project: classify Iris species with KNN, sweep k=1→25 and plot the accuracy curve; show how StandardScaler changes results. Success: pick k by CV and explain the bias-variance of small vs large k. Hint: KNeighborsClassifier(n_neighbors=k) — always scale first.",
            "model": "K-Nearest Neighbors",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Iris Species",
              "slug": "uciml/iris",
              "url": "https://www.kaggle.com/datasets/uciml/iris",
              "why": "The textbook small, scaled, multi-class dataset — perfect for seeing how k and distance behave."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "How does KNN make a prediction?",
              "Why must you scale features for KNN?",
              "How do you choose k, and what does small vs large k do?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z04",
            "title": "KNN on Images — MNIST Digits",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "intermediate",
            "estMinutes": 80,
            "teaches": "How a pixel vector becomes features, why KNN is slow at predict time on big data, and a bridge from tabular to image data before NLP/DL.",
            "whatYouDo": "VS Code project: classify handwritten digits with KNN on a pixel-flattened MNIST sample; time the predict step and compare k values. Success: >95% accuracy on a subset and articulate why KNN doesn't scale. Hint: each 28x28 image is a 784-length feature vector; subsample to keep predict tractable.",
            "model": "K-Nearest Neighbors",
            "tools": [
              "pandas",
              "sklearn",
              "numpy",
              "matplotlib"
            ],
            "dataset": {
              "name": "Digit Recognizer (MNIST)",
              "slug": "digit-recognizer",
              "url": "https://www.kaggle.com/competitions/digit-recognizer",
              "why": "The canonical first image dataset; lets her see KNN on pixels and sets up the DL/NLP track's tensor thinking."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "Why is KNN expensive at prediction time?",
              "How do images become model features?",
              "What would you use instead of KNN for images, and why?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z05",
            "title": "Naive Bayes — Spam & Text Baselines",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "intermediate",
            "estMinutes": 70,
            "teaches": "Bayes' theorem, the (naive) independence assumption, why it's a strong fast text baseline, and bag-of-words/TF-IDF features.",
            "whatYouDo": "VS Code project: build a spam classifier on the SMS Spam Collection with CountVectorizer/TF-IDF + MultinomialNB. Success: >97% accuracy and explain why precision matters more than recall for spam. Hint: TfidfVectorizer().fit_transform(texts) then MultinomialNB().",
            "model": "Naive Bayes",
            "tools": [
              "pandas",
              "sklearn"
            ],
            "dataset": {
              "name": "SMS Spam Collection Dataset",
              "slug": "uciml/sms-spam-collection-dataset",
              "url": "https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset",
              "why": "The classic small text-classification set — ideal for Naive Bayes and a gentle on-ramp to the NLP track."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "State Bayes' theorem and what 'naive' refers to.",
              "Why is Naive Bayes good for text?",
              "When does the independence assumption hurt you?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z06",
            "title": "Decision Tree — Rules You Can Read",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "foundational",
            "estMinutes": 70,
            "teaches": "Recursive splits, Gini/entropy, why a single deep tree overfits (her unpruned Telco tree: churn recall only 0.46), and pruning via max_depth.",
            "whatYouDo": "VS Code project: fit and VISUALIZE a decision tree on Titanic, then prune via max_depth and watch the train/test gap close. Success: plot the tree, read the top split, beat the unpruned baseline. Hint: plot_tree(model, max_depth=3) and tune max_depth by CV.",
            "model": "Decision Tree",
            "tools": [
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Titanic - Machine Learning from Disaster",
              "slug": "titanic",
              "url": "https://www.kaggle.com/competitions/titanic",
              "why": "Few features make the tree small enough to draw and read split-by-split — best for building tree intuition."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "How does a decision tree decide where to split?",
              "Gini vs entropy?",
              "Why do single trees overfit and how do you control it?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z07",
            "title": "Random Forest — Bagging Trees",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "intermediate",
            "estMinutes": 80,
            "teaches": "Bagging + feature randomness to cut variance, out-of-bag scoring, and feature importance — the strong no-fuss tabular default.",
            "whatYouDo": "VS Code project: predict churn on Telco with RandomForest, pull feature_importances_, and compare to her single-tree and logistic results. Success: reproduce ~0.78 accuracy, rank top churn drivers, explain why the forest beats one tree. Hint: pd.Series(model.feature_importances_, index=X.columns).sort_values().",
            "model": "Random Forest",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Her own churn dataset (already on disk) — lets her directly compare RF to the logistic/tree results she already has."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "What is bagging and how does it reduce variance?",
              "Why is a random forest better than one tree?",
              "How does a random forest compute feature importance?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z08",
            "title": "Gradient Boosting & XGBoost — The Tabular Winner",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "advanced",
            "estMinutes": 100,
            "teaches": "Sequential error-correcting trees, learning_rate/n_estimators/max_depth, early stopping, scale_pos_weight for imbalance, and why boosting wins most tabular comps (LightGBM as the faster cousin).",
            "whatYouDo": "VS Code project: tune an XGBoost churn model on Telco, reproduce her scale_pos_weight=2.8 recall ~0.66, then push recall higher and watch precision fall. Success: a tuned model + an early-stopping curve + a clear bagging-vs-boosting writeup. Hint: XGBClassifier(scale_pos_weight=ratio, eval_metric='logloss') with early_stopping_rounds.",
            "model": "XGBoost / Gradient Boosting (LightGBM mention)",
            "tools": [
              "pandas",
              "xgboost",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Continues her churn thread so XGBoost numbers are directly comparable to her notebook's 0.66 recall."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "Bagging vs boosting — explain the difference.",
              "What do learning_rate and n_estimators trade off?",
              "How does XGBoost handle imbalanced classes?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z09",
            "title": "Gradient Boosting on Imbalance — Credit Card Fraud",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "advanced",
            "estMinutes": 95,
            "teaches": "Extreme imbalance (0.17% positives), why accuracy/AUC mislead and PR-AUC is the right metric, SMOTE vs class weights, and threshold choice under asymmetric cost.",
            "whatYouDo": "VS Code project: detect fraud on the Credit Card Fraud dataset with XGBoost; compare class_weight, scale_pos_weight, and SMOTE; report precision-recall AUC not accuracy. Success: a PR curve + a cost-aware threshold recommendation. Hint: average_precision_score and precision_recall_curve, not just roc_auc.",
            "model": "XGBoost (imbalance)",
            "tools": [
              "pandas",
              "xgboost",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Credit Card Fraud Detection",
              "slug": "mlg-ulb/creditcardfraud",
              "url": "https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud",
              "why": "The canonical extreme-imbalance dataset — exactly the fintech fraud/risk scenario interviewers probe."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "How do you evaluate a model when 0.2% of cases are positive?",
              "SMOTE vs class weights vs undersampling — trade-offs?",
              "Why prefer PR-AUC over ROC-AUC under heavy imbalance?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z10",
            "title": "Support Vector Machines — Margins & Kernels",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "advanced",
            "estMinutes": 80,
            "teaches": "Maximum-margin separation, support vectors, the kernel trick (linear vs RBF), C and gamma, and why SVMs need scaling.",
            "whatYouDo": "VS Code project: classify Wine cultivars with SVM; compare linear vs RBF kernel and grid-search C/gamma; visualize a 2-feature decision boundary. Success: tuned RBF beats linear and she can explain support vectors. Hint: SVC(kernel='rbf', C=…, gamma=…) on StandardScaler-ed features.",
            "model": "Support Vector Machine",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Wine cultivars (sklearn load_wine)",
              "slug": "sklearn:load_wine",
              "url": "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html",
              "why": "Clean 3-class cultivar set, ideal for SVM margins & kernels — no download.",
              "builtin": true
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "What is the margin and what are support vectors?",
              "Explain the kernel trick.",
              "What do C and gamma control in an RBF SVM?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "Classification",
            "status": "ready"
          },
          {
            "id": "ml-z11",
            "title": "K-Means Clustering — Customer Segments",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "intermediate",
            "estMinutes": 75,
            "teaches": "Unsupervised learning, centroids, choosing k via the elbow/silhouette, why scaling matters, and reading segments as personas.",
            "whatYouDo": "VS Code project: segment shoppers on the Mall Customers dataset with K-Means; pick k by elbow + silhouette; name the segments (high-spend/low-income etc.). Success: a labeled 2D segment plot + a one-line persona per cluster. Hint: KMeans(n_clusters=k).fit(X_scaled); loop inertia_ for the elbow.",
            "model": "K-Means",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Mall Customer Segmentation Data",
              "slug": "vjchoudhary7/customer-segmentation-tutorial-in-python",
              "url": "https://www.kaggle.com/datasets/vjchoudhary7/customer-segmentation-tutorial-in-python",
              "why": "The classic 2-feature segmentation set — clusters are visible and map cleanly to marketing personas."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "How does K-Means assign and update clusters?",
              "How do you choose the number of clusters?",
              "Why scale features before clustering?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "Clustering",
            "status": "ready"
          },
          {
            "id": "ml-z12",
            "title": "PCA & Dimensionality Reduction",
            "section": "ml",
            "track": "Classic-Model Zoo (VS Code + Kaggle)",
            "difficulty": "advanced",
            "estMinutes": 80,
            "teaches": "Principal components, explained-variance ratio, when to reduce dimensions (speed, viz, multicollinearity), and PCA-then-model pipelines.",
            "whatYouDo": "VS Code project: PCA the Wine/Breast-Cancer features to 2D, plot the variance-explained curve, then feed components into a classifier and compare to the full-feature model. Success: capture ~90% variance in few components and explain the speed/accuracy trade. Hint: PCA(n_components=0.9).fit_transform(X_scaled).",
            "model": "PCA",
            "tools": [
              "pandas",
              "sklearn",
              "matplotlib"
            ],
            "dataset": {
              "name": "Breast Cancer Wisconsin (Diagnostic)",
              "slug": "uciml/breast-cancer-wisconsin-data",
              "url": "https://www.kaggle.com/datasets/uciml/breast-cancer-wisconsin-data",
              "why": "30 correlated numeric features — a clean case where PCA visibly compresses dimensions without losing signal."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "What does PCA actually compute?",
              "How do you decide how many components to keep?",
              "When does PCA help and when does it hurt interpretability?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "Dim. Reduction",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Applied & ML-Interview Readiness",
        "lessons": [
          {
            "id": "ml-a01",
            "title": "Model Selection Cheat: Which Model When",
            "section": "ml",
            "track": "Applied & ML-Interview Readiness",
            "difficulty": "intermediate",
            "estMinutes": 30,
            "teaches": "A decision framework: problem type × data size × interpretability need → the right starting model, with baselines-first discipline.",
            "whatYouDo": "Study + apply a one-page decision table (regression vs classification vs clustering; small/clean vs big/messy; need-to-explain vs max-accuracy), then justify a model pick for 5 fintech prompts (churn, fraud, LTV, segmentation, spam). Hint: always name your baseline before your fancy model.",
            "model": "",
            "tools": [
              "none"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "chart"
            ],
            "interviewQuestions": [
              "Given problem X, which model would you start with and why?",
              "When would you NOT use XGBoost?",
              "How do you justify model choice to a non-technical stakeholder?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-a02",
            "title": "The Live Churn Predictor (ChurnDemo)",
            "section": "ml",
            "track": "Applied & ML-Interview Readiness",
            "difficulty": "foundational",
            "estMinutes": 20,
            "teaches": "How feature inputs move a churn probability in real time, and how the threshold turns a probability into an action.",
            "whatYouDo": "Use the <ChurnDemo> slider to push tenure, contract, and charges and watch P(churn) move; then set a threshold and narrate the retention decision. Hint: connect each slider move back to the odds-ratio drivers from the logistic lesson.",
            "model": "Logistic Regression",
            "tools": [
              "none"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "ChurnDemo"
            ],
            "interviewQuestions": [
              "Walk me through how your churn model would be used in production.",
              "Which inputs move the prediction most, and does that make business sense?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-a03",
            "title": "End-to-End Capstone: Churn → Retention Plan",
            "section": "ml",
            "track": "Applied & ML-Interview Readiness",
            "difficulty": "advanced",
            "estMinutes": 150,
            "teaches": "Stitching the whole curriculum into one deliverable: EDA → features → model bake-off → threshold economics → stakeholder recommendation.",
            "whatYouDo": "VS Code capstone on Telco: bake off logistic/RF/XGBoost, pick by churn recall + expected value, and write a 1-page retention recommendation with the profit-max threshold. Success: a reproducible repo + a results table + a business memo. Hint: reuse Net value = caught×save − false_alarms×offer to defend the cutoff.",
            "model": "Logistic Regression / Random Forest / XGBoost",
            "tools": [
              "pandas",
              "sklearn",
              "xgboost",
              "matplotlib"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Her flagship dataset — the capstone becomes a portfolio piece she can walk an interviewer through end-to-end."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "Walk me through a project end to end.",
              "How did you choose your final model and threshold?",
              "What would you do next to improve it?"
            ],
            "source": "03_churn_classification.ipynb",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "ml-a04",
            "title": "ML Interview Q&A Drill",
            "section": "ml",
            "track": "Applied & ML-Interview Readiness",
            "difficulty": "intermediate",
            "estMinutes": 60,
            "teaches": "Crisp spoken answers to the most-asked conceptual questions: bias/variance, regularization, imbalance, bagging vs boosting, how each model works, why scale.",
            "whatYouDo": "Rapid-fire self-quiz: answer 20 cards out loud (drawn from every lesson's interview list), then check against model answers. Hint: every answer should land in 2–3 sentences with one customer-analytics example.",
            "model": "",
            "tools": [
              "none"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "none"
            ],
            "interviewQuestions": [
              "Explain bias vs variance.",
              "What is regularization and how do L1/L2 differ?",
              "Bagging vs boosting.",
              "How would you handle class imbalance?",
              "How does each classic model make a prediction?"
            ],
            "source": "cheatsheet_ml.py",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      }
    ]
  },
  {
    "id": "nlp",
    "title": "NLP & Deep Learning",
    "emoji": "📝",
    "blurb": "Zero to Transformers: text → TF-IDF → embeddings → PyTorch → BERT.",
    "overview": "A from-scratch NLP + deep-learning track for someone who has never touched NLP, taking her from \"what is a token\" to fine-tuning BERT — and able to talk about all of it in an interview. The arc: (1) Text Foundations turns raw text into numbers (tokenization, cleaning, BoW/TF-IDF, n-grams). (2) Classical NLP ships a real working text classifier with sklearn — her first portfolio NLP project, runnable mostly in-browser. (3) Embeddings bridges sparse counts to dense meaning (word2vec/GloVe, cosine similarity, visualization) — the conceptual hinge into deep learning. (4) Deep Learning with PyTorch is built brick by brick: tensors, autograd, a training loop written BY HAND, a feed-forward net, then RNN/LSTM for sequences, then attention/Transformers, then a pretrained BERT via HuggingFace. (5) Capstone + Interview consolidates into one end-to-end project plus a dedicated NLP/DL interview Q&A drill. Every concept follows her style: runnable micro-example first (3-row toy data, in-browser PythonCell), then \"do the same on real data,\" graduating from near-complete scaffolds to open-ended. Light work (TF-IDF, sklearn) stays in-browser; heavy training (PyTorch, BERT) is a VS Code project on a real Kaggle dataset with a project brief and success criteria. Interview readiness is wired into every lesson via interviewQuestions, because she is actively job-hunting.",
    "tracks": [
      {
        "name": "Text Foundations",
        "lessons": [
          {
            "id": "nlp-01",
            "title": "What is NLP? From text to numbers",
            "section": "nlp",
            "track": "Text Foundations",
            "difficulty": "foundational",
            "estMinutes": 25,
            "teaches": "Why models can't read text directly and the core NLP pipeline: raw text to tokens to numbers to model.",
            "whatYouDo": "In-browser: take 3 toy customer-review strings and walk the whole pipeline by hand — split into tokens, build a vocabulary dict, map each review to a count vector. Hint: tokens = review.lower().split(); vocab = sorted(set(all_tokens)).",
            "model": "",
            "tools": [
              "python",
              "collections"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "What is NLP and why can't a model take raw text as input?",
              "Walk me through the steps of a basic text-classification pipeline.",
              "What does it mean to 'vectorize' text?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-02",
            "title": "Tokenization: splitting text the right way",
            "section": "nlp",
            "track": "Text Foundations",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Word vs. subword vs. character tokenization; why naive .split() breaks on punctuation, contractions, and casing.",
            "whatYouDo": "In-browser: tokenize messy review strings ('Don't!! LOVE it 5/5') first with .split(), see it fail, then with a regex/NLTK-style tokenizer. Compare token counts. Hint: re.findall(r\"\\w+\", text.lower()). End with a note on subword tokenization (what BERT actually uses) — foreshadows the DL track.",
            "model": "",
            "tools": [
              "python",
              "re",
              "nltk"
            ],
            "dataset": {
              "name": "SMS Spam Collection Dataset",
              "slug": "uciml/sms-spam-collection-dataset",
              "url": "https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset",
              "why": "Tiny, clean, famous binary text dataset — perfect first real corpus to tokenize without setup pain."
            },
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "What is tokenization and why is it harder than splitting on spaces?",
              "Word-level vs. subword (BPE/WordPiece) vs. character tokenization — tradeoffs?",
              "Why do modern transformers use subword tokenization?",
              "How would tokenization handle out-of-vocabulary words differently across these schemes?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-03",
            "title": "Cleaning text: stopwords, stemming, lemmatization",
            "section": "nlp",
            "track": "Text Foundations",
            "difficulty": "foundational",
            "estMinutes": 30,
            "teaches": "Normalizing text: lowercasing, removing stopwords/punctuation, stemming vs. lemmatization and when each matters.",
            "whatYouDo": "In-browser micro-example: take 5 messy strings, strip stopwords, then compare a stemmer ('running'->'run') vs. lemmatizer ('better'->'good'). Then do-it-on-real-data: clean the SMS Spam column and show vocabulary size shrink before/after. Hint: from nltk.corpus import stopwords; PorterStemmer().",
            "model": "",
            "tools": [
              "python",
              "nltk"
            ],
            "dataset": {
              "name": "SMS Spam Collection Dataset",
              "slug": "uciml/sms-spam-collection-dataset",
              "url": "https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset",
              "why": "Reuse the spam corpus so cleaning effects are visible on text she already tokenized."
            },
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Stemming vs. lemmatization — what's the difference and when do you use each?",
              "When is removing stopwords a bad idea?",
              "Why does text normalization reduce vocabulary size, and why does that help a model?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-04",
            "title": "Bag-of-Words & TF-IDF: text as a feature matrix",
            "section": "nlp",
            "track": "Text Foundations",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Bag-of-Words counts vs. TF-IDF weighting; why rare-but-distinctive words should outweigh common ones.",
            "whatYouDo": "In-browser: compute TF-IDF BY HAND on 3 toy docs (TF * log(N/df)) and check the arithmetic, then run sklearn's CountVectorizer and TfidfVectorizer on the same docs to confirm your numbers match. Visualize the document-term matrix as a heatmap. Hint: TfidfVectorizer().fit_transform(docs).toarray().",
            "model": "",
            "tools": [
              "python",
              "sklearn",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Explain TF-IDF — what do TF and IDF each contribute?",
              "Why does TF-IDF down-weight common words?",
              "What are the limitations of Bag-of-Words / TF-IDF representations?",
              "How does the document-term matrix's sparsity affect model choice?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-05",
            "title": "N-grams: capturing word order",
            "section": "nlp",
            "track": "Text Foundations",
            "difficulty": "intermediate",
            "estMinutes": 25,
            "teaches": "Why unigrams lose meaning ('not good'), how bi/tri-grams recover local order, and the vocabulary-explosion tradeoff.",
            "whatYouDo": "In-browser: generate unigrams vs. bigrams on toy reviews, show 'not good' only survives as a bigram, then rerun TfidfVectorizer(ngram_range=(1,2)) on SMS Spam and watch feature count balloon. Plot vocab size vs. n. Hint: ngram_range parameter.",
            "model": "",
            "tools": [
              "python",
              "sklearn"
            ],
            "dataset": {
              "name": "SMS Spam Collection Dataset",
              "slug": "uciml/sms-spam-collection-dataset",
              "url": "https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset",
              "why": "Same corpus — isolates the effect of n-grams on a familiar dataset."
            },
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "What problem do n-grams solve that bag-of-words can't?",
              "What's the downside of using high-order n-grams?",
              "How do n-grams trade off context capture against dimensionality?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Classical NLP",
        "lessons": [
          {
            "id": "nlp-06",
            "title": "Your first text classifier: spam detection with sklearn",
            "section": "nlp",
            "track": "Classical NLP",
            "difficulty": "intermediate",
            "estMinutes": 50,
            "teaches": "End-to-end classical NLP: TF-IDF features into Naive Bayes / Logistic Regression to predict spam vs. ham.",
            "whatYouDo": "In-browser (light enough for Pyodide): pipeline TfidfVectorizer -> MultinomialNB on SMS Spam, predict on held-out messages, print accuracy. Then swap in LogisticRegression and compare. Hint: sklearn Pipeline(steps=[('tfidf',...),('clf',...)]). This is her first shippable NLP project.",
            "model": "Naive Bayes / Logistic Regression",
            "tools": [
              "python",
              "sklearn"
            ],
            "dataset": {
              "name": "SMS Spam Collection Dataset",
              "slug": "uciml/sms-spam-collection-dataset",
              "url": "https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset",
              "why": "Canonical first text-classification dataset — small, balanced enough, classic spam/ham binary task."
            },
            "isProject": true,
            "interactive": [
              "PythonCell",
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "Why is Naive Bayes a strong baseline for text classification?",
              "What's the 'naive' assumption and why does it work anyway on text?",
              "When would you pick logistic regression over Naive Bayes for text?",
              "How do you turn TF-IDF features into a trained classifier end to end?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-07",
            "title": "Evaluating text classifiers: beyond accuracy",
            "section": "nlp",
            "track": "Classical NLP",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Precision/recall/F1, confusion matrix, and class imbalance — why accuracy lies when spam is rare.",
            "whatYouDo": "In-browser: on the spam model from nlp-06, build the confusion matrix by hand from TP/FP/FN/TN, compute precision/recall/F1, then confirm with classification_report. Discuss the spam tradeoff (false positive = real message lost). Frame via churn analogy (catching churners = recall). Hint: from sklearn.metrics import classification_report, confusion_matrix.",
            "model": "Logistic Regression",
            "tools": [
              "python",
              "sklearn"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Why is accuracy misleading for imbalanced text problems like spam?",
              "Precision vs. recall — give a spam example where each matters more.",
              "What does the F1 score balance and when do you optimize for it?",
              "How would you choose a decision threshold for a spam filter?"
            ],
            "source": "telco-churn-analysis (eval concepts reused)",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-08",
            "title": "Real-world text classification: Disaster Tweets (VS Code)",
            "section": "nlp",
            "track": "Classical NLP",
            "difficulty": "intermediate",
            "estMinutes": 75,
            "teaches": "Applying the full classical pipeline to noisy real social text; handling slang, hashtags, URLs.",
            "whatYouDo": "VS Code project: build a TF-IDF + Logistic Regression classifier that predicts whether a tweet is about a real disaster. Clean URLs/@mentions/hashtags, tune ngram_range and C, report F1. Success: beat a 0.78 F1 baseline on a validation split. One-line hint: this is a Kaggle competition — submit your predictions to see your leaderboard score.",
            "model": "Logistic Regression (TF-IDF)",
            "tools": [
              "python",
              "sklearn",
              "pandas"
            ],
            "dataset": {
              "name": "Natural Language Processing with Disaster Tweets",
              "slug": "nlp-getting-started",
              "url": "https://www.kaggle.com/competitions/nlp-getting-started",
              "why": "The canonical beginner NLP competition — short noisy real tweets, a live leaderboard for instant feedback."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject"
            ],
            "interviewQuestions": [
              "How do you preprocess noisy social-media text (hashtags, URLs, emojis)?",
              "Walk me through tuning a TF-IDF + linear model — what knobs matter?",
              "How do you set up a train/validation split to avoid leakage in text data?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Embeddings",
        "lessons": [
          {
            "id": "nlp-09",
            "title": "Word embeddings intuition: word2vec & GloVe",
            "section": "nlp",
            "track": "Embeddings",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Why dense vectors beat sparse counts — words with similar meaning get similar vectors ('king - man + woman = queen').",
            "whatYouDo": "In-browser: load a tiny pretrained embedding set, look up vectors for a few words, and reproduce the famous king-man+woman analogy by vector arithmetic. Contrast with the sparse TF-IDF row from nlp-04. Hint: think of each word as a point in N-dim space; analogies are vector offsets.",
            "model": "word2vec / GloVe",
            "tools": [
              "python",
              "numpy",
              "gensim"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "What is a word embedding and how is it different from one-hot / TF-IDF?",
              "How does word2vec learn vectors (skip-gram vs. CBOW, intuition only)?",
              "Why can you do arithmetic like king - man + woman = queen on embeddings?",
              "What's the difference between static (word2vec/GloVe) and contextual (BERT) embeddings?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-10",
            "title": "Cosine similarity & visualizing embeddings",
            "section": "nlp",
            "track": "Embeddings",
            "difficulty": "intermediate",
            "estMinutes": 35,
            "teaches": "Measuring vector closeness with cosine similarity; reducing embeddings to 2D with PCA/t-SNE to SEE meaning clusters.",
            "whatYouDo": "In-browser: compute cosine similarity by hand (dot product / norms) for a few word pairs, confirm with sklearn, then PCA-project ~30 words to 2D and scatter-plot them — watch related words (countries, royalty, finance terms) cluster. Hint: cosine_similarity from sklearn; PCA(n_components=2). Strong visual payoff for a visual learner.",
            "model": "",
            "tools": [
              "python",
              "sklearn",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Why cosine similarity instead of Euclidean distance for embeddings?",
              "How would you find the most similar items to a query vector?",
              "Why reduce embeddings to 2D, and what do PCA/t-SNE each preserve?",
              "How could embeddings + cosine similarity power a recommendation or semantic-search feature?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Deep Learning with PyTorch",
        "lessons": [
          {
            "id": "nlp-11",
            "title": "PyTorch tensors: NumPy with a GPU and a graph",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "intermediate",
            "estMinutes": 40,
            "teaches": "Creating/reshaping/broadcasting tensors; the mental model that a tensor is NumPy that can track gradients and live on a GPU.",
            "whatYouDo": "In-browser (CPU, light): create tensors, reshape/index/broadcast, convert to and from NumPy, do matrix multiply. Map every operation to its NumPy equivalent she already knows. Hint: torch.tensor, .reshape, @ for matmul, .numpy(). No training yet — just fluency.",
            "model": "",
            "tools": [
              "python",
              "pytorch",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell"
            ],
            "interviewQuestions": [
              "How is a PyTorch tensor different from a NumPy array?",
              "What is broadcasting and how does it work?",
              "Why do we move tensors to a GPU and how does that speed training?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-12",
            "title": "Autograd & a training loop BY HAND",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 55,
            "teaches": "How gradients flow: requires_grad, .backward(), and the canonical loop — forward, loss, backward, step, zero_grad.",
            "whatYouDo": "In-browser: fit y = w*x + b by gradient descent with ZERO high-level helpers — compute loss, call .backward(), manually update w/b with the gradient, watch loss drop. Then refactor to use optimizer.step(). This is the loop every later model reuses. Hint: loss.backward(); with torch.no_grad(): w -= lr*w.grad; w.grad.zero_(). Directly targets her 'write real programs' goal.",
            "model": "Linear regression (from scratch)",
            "tools": [
              "python",
              "pytorch"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Walk me through one iteration of a PyTorch training loop.",
              "What does loss.backward() actually compute?",
              "Why do you call zero_grad() every step — what breaks if you forget?",
              "What's the difference between the forward and backward pass?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-13",
            "title": "Your first neural net: a feed-forward classifier",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 60,
            "teaches": "nn.Module, linear layers, activation (ReLU), softmax/cross-entropy, mini-batches via DataLoader — on tabular data first.",
            "whatYouDo": "VS Code project: build a 2-layer MLP in PyTorch to predict churn on the Telco dataset (already on disk) — reuse the loop from nlp-12 inside nn.Module, train with DataLoader batches, plot the loss curve. Bridges her known ML problem (churn) into neural nets before touching text. Success: match or beat your earlier logistic-regression churn accuracy. Hint: nn.Sequential(nn.Linear, nn.ReLU, nn.Linear); nn.CrossEntropyLoss.",
            "model": "Feed-forward neural network (MLP)",
            "tools": [
              "python",
              "pytorch",
              "pandas"
            ],
            "dataset": {
              "name": "Telco Customer Churn",
              "slug": "blastchar/telco-customer-churn",
              "url": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
              "why": "Already on disk and she knows it from ML — lets her focus on PyTorch mechanics, not a new domain."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "ChurnDemo"
            ],
            "interviewQuestions": [
              "What does an activation function do and why is non-linearity necessary?",
              "Why train in mini-batches instead of the full dataset at once?",
              "What does cross-entropy loss measure for classification?",
              "How is a neural net different from logistic regression — and when is the extra complexity worth it?"
            ],
            "source": "telco-churn-analysis",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-14",
            "title": "RNNs & LSTMs: networks that read sequences",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 75,
            "teaches": "Why sequence order needs a recurrent net; hidden state, the vanishing-gradient problem, and how LSTM gates fix it.",
            "whatYouDo": "VS Code project: build an embedding -> LSTM -> linear sentiment classifier in PyTorch on IMDB reviews. Pad/batch variable-length sequences, train, plot loss/accuracy. Success: beat your TF-IDF baseline F1 from the classical track. Hint: nn.Embedding -> nn.LSTM -> nn.Linear; use pack_padded_sequence. This is her first deep model on real text.",
            "model": "LSTM (RNN)",
            "tools": [
              "python",
              "pytorch"
            ],
            "dataset": {
              "name": "IMDB Dataset of 50K Movie Reviews",
              "slug": "lakshmi25npathi/imdb-dataset-of-50k-movie-reviews",
              "url": "https://www.kaggle.com/datasets/lakshmi25npathi/imdb-dataset-of-50k-movie-reviews",
              "why": "The canonical sentiment dataset — long documents that genuinely need sequence modeling, balanced 25k/25k."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "Why can't a plain feed-forward net handle variable-length text well?",
              "What is the hidden state in an RNN?",
              "What is the vanishing-gradient problem and how do LSTM gates address it?",
              "RNN/LSTM vs. Transformer — what does each do better, and why did Transformers win?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-15",
            "title": "Attention & the Transformer, intuitively",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 50,
            "teaches": "Self-attention (query/key/value), why 'attention is all you need' replaced recurrence, and what a Transformer block contains.",
            "whatYouDo": "In-browser (concept, no heavy training): compute a tiny self-attention by hand — Q,K,V on a 3-token toy sentence, softmax(QK^T)V — and visualize the attention weights as a heatmap to SEE which words attend to which. Hint: scores = Q @ K.T / sqrt(d); weights = softmax(scores). Pure intuition before using BERT.",
            "model": "Transformer / self-attention",
            "tools": [
              "python",
              "pytorch",
              "numpy"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "PythonCell",
              "chart"
            ],
            "interviewQuestions": [
              "Explain self-attention in plain English — what are query, key, value?",
              "Why did attention replace recurrence for long sequences?",
              "What does multi-head attention add over single-head?",
              "Why do Transformers need positional encodings when RNNs don't?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-16",
            "title": "Fine-tuning BERT with HuggingFace (VS Code)",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 90,
            "teaches": "Transfer learning in NLP: load a pretrained BERT, add a classification head, fine-tune on your data with the Trainer API.",
            "whatYouDo": "VS Code project: fine-tune distilbert-base-uncased on the Disaster Tweets set using HuggingFace Transformers — tokenize with AutoTokenizer, train with Trainer, evaluate F1, and compare against your nlp-08 TF-IDF score on the SAME data. Success: beat the classical F1. Hint: AutoModelForSequenceClassification.from_pretrained(..., num_labels=2). Use distilbert so it trains on CPU/Colab.",
            "model": "BERT / DistilBERT (transfer learning)",
            "tools": [
              "python",
              "pytorch",
              "huggingface",
              "transformers"
            ],
            "dataset": {
              "name": "Natural Language Processing with Disaster Tweets",
              "slug": "nlp-getting-started",
              "url": "https://www.kaggle.com/competitions/nlp-getting-started",
              "why": "Same data as the classical project (nlp-08) so BERT vs. TF-IDF is a clean apples-to-apples comparison."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "What is transfer learning and why is it so effective in NLP?",
              "What was BERT pretrained on (masked LM, next-sentence) and why does that help downstream?",
              "What does fine-tuning change vs. freezing the pretrained weights?",
              "Why does BERT usually beat a TF-IDF + linear model, and when might it NOT be worth it?",
              "What are contextual embeddings and how do they differ from word2vec?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-17",
            "title": "Overfitting & regularization in deep learning",
            "section": "nlp",
            "track": "Deep Learning with PyTorch",
            "difficulty": "advanced",
            "estMinutes": 40,
            "teaches": "Spotting overfitting from train/val curves; dropout, early stopping, weight decay, and why DL overfits so easily.",
            "whatYouDo": "In-browser/VS Code: take the IMDB LSTM from nlp-14, deliberately overfit it (train acc climbs, val acc drops), then add dropout + early stopping and re-plot the curves to see the gap close. Hint: nn.Dropout(p=0.5); stop when val loss stops improving. Diagnostic skill, not a new model.",
            "model": "LSTM (reused)",
            "tools": [
              "python",
              "pytorch"
            ],
            "dataset": null,
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "How do you diagnose overfitting from learning curves?",
              "How does dropout prevent overfitting, intuitively?",
              "What is early stopping and weight decay?",
              "Why are deep nets more prone to overfitting than logistic regression, and how does data size factor in?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      },
      {
        "name": "Capstone & Interview",
        "lessons": [
          {
            "id": "nlp-18",
            "title": "Capstone: end-to-end sentiment classifier (classical vs. deep)",
            "section": "nlp",
            "track": "Capstone & Interview",
            "difficulty": "advanced",
            "estMinutes": 150,
            "teaches": "Shipping a complete NLP project and defending model choice: baseline to deep model, with evaluation and a written tradeoff narrative.",
            "whatYouDo": "VS Code capstone: pick a review dataset and build THREE models on it — TF-IDF+LogReg baseline, an LSTM, and a fine-tuned DistilBERT — then write a short README comparing F1, training cost, and when you'd ship each. Success: a portfolio-ready repo with a results table and a 'which model and why' paragraph she can walk an interviewer through. Hint: reuse code from nlp-08, nlp-14, nlp-16; the deliverable is the comparison, not just the best score.",
            "model": "LogReg vs. LSTM vs. DistilBERT",
            "tools": [
              "python",
              "sklearn",
              "pytorch",
              "huggingface",
              "transformers"
            ],
            "dataset": {
              "name": "Amazon Fine Food Reviews",
              "slug": "snap/amazon-fine-food-reviews",
              "url": "https://www.kaggle.com/datasets/snap/amazon-fine-food-reviews",
              "why": "Large real review corpus with star ratings — rich enough to show a real gap between classical, LSTM, and BERT; clear fintech/e-commerce framing."
            },
            "isProject": true,
            "interactive": [
              "VSCodeProject",
              "chart"
            ],
            "interviewQuestions": [
              "Walk me through an end-to-end NLP project you built.",
              "How did you choose between a classical model and a transformer for this task?",
              "How did you evaluate the models and what were the tradeoffs?",
              "If this had to run at scale on a budget, which model ships and why?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          },
          {
            "id": "nlp-19",
            "title": "NLP & deep-learning interview drill",
            "section": "nlp",
            "track": "Capstone & Interview",
            "difficulty": "intermediate",
            "estMinutes": 60,
            "teaches": "Rehearsing crisp verbal answers to the most-asked NLP/DL interview questions, mapped back to what she built.",
            "whatYouDo": "No new code: a flashcard-style Q&A drill covering tokenization, TF-IDF, embeddings, RNN vs. Transformer, attention, transfer learning, and overfitting. For each, give a 30-second spoken answer AND point to the lesson where she built it as proof. Hint: anchor every answer to a project ('I saw this when my LSTM overfit IMDB...').",
            "model": "",
            "tools": [],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "none"
            ],
            "interviewQuestions": [
              "Explain TF-IDF, word embeddings, and contextual embeddings — how do they differ?",
              "RNN vs. LSTM vs. Transformer — when would you reach for each?",
              "Explain attention to a non-technical stakeholder.",
              "What is transfer learning and why did it change NLP?",
              "How do you handle class imbalance in text classification?",
              "How do you detect and fix overfitting in a deep model?",
              "Your model works offline but is too slow in production — what do you do?"
            ],
            "source": "new",
            "addressesGap": "",
            "category": "",
            "status": "ready"
          }
        ]
      }
    ]
  },
  {
    "id": "sql",
    "title": "SQL",
    "emoji": "🗄️",
    "blurb": "Real SQL interview questions asked by fintech & tech companies — every one source-linked.",
    "overview": "A bank of REAL SQL interview questions actually asked by fintech and tech companies (Stripe, PayPal, Robinhood, Amazon, Meta, Airbnb, Uber and more) — every question is source-linked so you can verify and read the original. Weighted toward window functions, dates, cohorts and multi-CTE composition, each with a CTE-first approach hint.",
    "companies": [
      "Affirm",
      "Airbnb",
      "Amazon",
      "Apple",
      "Block (Square)",
      "Capital One",
      "Coinbase",
      "DoorDash",
      "Facebook",
      "Google",
      "Instacart",
      "LinkedIn",
      "Microsoft",
      "Netflix",
      "PayPal",
      "Robinhood",
      "Spotify",
      "Stripe",
      "Twitter",
      "Uber",
      "Visa",
      "Wayfair"
    ],
    "tracks": [
      {
        "name": "Tier 1 · Medium",
        "lessons": [
          {
            "id": "sql-paypal-final-account-balance",
            "title": "Final Account Balance From Deposits and Withdrawals",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Conditional aggregation (signed sum)",
            "whatYouDo": "Given a transactions table of PayPal deposits and withdrawals (account_id, transaction_type, amount), compute each account's final balance: total deposits minus total withdrawals.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "SUM with CASE, conditional aggregation, GROUP BY",
            "category": "Conditional aggregation (signed sum)",
            "status": "ready",
            "company": "PayPal",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/final-account-balance",
            "schema": "",
            "approachHint": "Single GROUP BY account_id: SUM(CASE WHEN transaction_type='Deposit' THEN amount WHEN transaction_type='Withdrawal' THEN -amount END) AS final_balance. No window function -- a good warm-up before the windowed variants.",
            "windowFunctions": [],
            "concepts": [
              "SUM with CASE",
              "conditional aggregation",
              "GROUP BY"
            ]
          },
          {
            "id": "sql-visa-apple-pay-volume",
            "title": "Apple Pay Transaction Volume by Merchant",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Conditional aggregation (signed sum)",
            "whatYouDo": "From a payments/transactions table, calculate the transaction volume attributable to Apple Pay for each merchant (aggregate amount, isolating the Apple Pay payment method).",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "SUM with CASE, conditional aggregation, GROUP BY merchant",
            "category": "Conditional aggregation (signed sum)",
            "status": "ready",
            "company": "Visa",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/apple-pay-volume",
            "schema": "",
            "approachHint": "GROUP BY merchant; SUM(CASE WHEN payment_method='Apple Pay' THEN amount ELSE 0 END) AS applepay_volume. For share-of-total, divide by SUM(amount) over the merchant (or a window SUM for percent-of-total).",
            "windowFunctions": [],
            "concepts": [
              "SUM with CASE",
              "conditional aggregation",
              "GROUP BY merchant"
            ]
          },
          {
            "id": "sql-affirm-monthly-avg-loan",
            "title": "Monthly Average Loan Amount Trend",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Time-bucketed aggregation (monthly trend)",
            "whatYouDo": "From a loans table (loan_id, amount, issue_date), compute the average loan amount issued by Affirm per month, grouped by year and month, to analyze monthly trends.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "date_trunc/EXTRACT year-month, AVG, GROUP BY year, month, chronological ordering",
            "category": "Time-bucketed aggregation (monthly trend)",
            "status": "ready",
            "company": "Affirm",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/affirm-sql-interview-questions",
            "schema": "",
            "approachHint": "Truncate issue_date to month (date_trunc('month', issue_date) or EXTRACT year+month), GROUP BY that bucket, AVG(amount), ORDER BY year, month. A windowed AVG OVER (PARTITION BY year, month) is an equivalent per-row alternative.",
            "windowFunctions": [],
            "concepts": [
              "date_trunc/EXTRACT year-month",
              "AVG",
              "GROUP BY year, month",
              "chronological ordering"
            ]
          },
          {
            "id": "sql-block-monthly-avg-rating",
            "title": "Monthly Average Product Rating",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Time-bucketed aggregation (monthly trend)",
            "whatYouDo": "Given a product reviews table (review_id, user_id, submit_date, product_id, stars), compute the average star rating for each product per calendar month; return month, product_id, and the average rating.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "AVG, EXTRACT(MONTH)/date_trunc, PARTITION BY product+month, ordering",
            "category": "Time-bucketed aggregation (monthly trend)",
            "status": "ready",
            "company": "Block (Square)",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/block-sql-interview-questions",
            "schema": "",
            "approachHint": "Derive month from submit_date (EXTRACT(MONTH ...) or date_trunc('month', ...)). Either GROUP BY month, product_id with AVG(stars), or use AVG(stars) OVER (PARTITION BY product_id, month). ORDER BY month, product_id. The canonical solution is taught with the window form.",
            "windowFunctions": [
              "AVG() OVER (PARTITION BY product_id, month)"
            ],
            "concepts": [
              "AVG",
              "EXTRACT(MONTH)/date_trunc",
              "PARTITION BY product+month",
              "ordering"
            ]
          },
          {
            "id": "sql-paypal-rank-users-by-avg-amount",
            "title": "Rank Users by Average Transaction Amount",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Ranking after aggregation (leaderboard)",
            "whatYouDo": "From PayPal transaction history (user, amount), compute each user's average transaction amount and rank users highest to lowest average; tied averages share the same rank.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "AVG, RANK, CTE, ties handling",
            "category": "Ranking after aggregation (leaderboard)",
            "status": "ready",
            "company": "PayPal",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/paypal-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE: per-user AVG(amount) AS avg_amt GROUP BY user. Outer: RANK() OVER (ORDER BY avg_amt DESC) AS ranking, ORDER BY ranking. Use RANK (not ROW_NUMBER) so equal averages tie; DENSE_RANK if you want no rank gaps.",
            "windowFunctions": [
              "RANK",
              "AVG"
            ],
            "concepts": [
              "AVG",
              "RANK",
              "CTE",
              "ties handling"
            ]
          },
          {
            "id": "sql-airbnb-ranking-active-guests",
            "title": "Ranking Most Active Guests",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Ranking after aggregation (leaderboard)",
            "whatYouDo": "Given airbnb_contacts (id_guest, id_host, n_messages), rank guests by total messages exchanged with hosts. Output rank, guest id, and total messages, most-to-least; equal totals share a rank with no gaps.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "DENSE_RANK, GROUP BY, SUM aggregation, tie handling",
            "category": "Ranking after aggregation (leaderboard)",
            "status": "ready",
            "company": "Airbnb",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/10159-ranking-most-active-guests",
            "schema": "",
            "approachHint": "CTE: GROUP BY id_guest, SUM(n_messages) AS total_msgs. Outer: DENSE_RANK() OVER (ORDER BY total_msgs DESC) AS ranking; SELECT ranking, id_guest, total_msgs ORDER BY total_msgs DESC. DENSE_RANK keeps ties on the same rank, no skipping.",
            "windowFunctions": [
              "DENSE_RANK()"
            ],
            "concepts": [
              "DENSE_RANK",
              "GROUP BY",
              "SUM aggregation",
              "tie handling"
            ]
          },
          {
            "id": "sql-microsoft-teams-power-users",
            "title": "Teams Power Users (Top 2 Message Senders)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N (global)",
            "whatYouDo": "From a Microsoft Teams messages table (sender_id, sent_date), find the two users who sent the most messages in August 2022; return sender_id and message count descending.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "date filtering, COUNT GROUP BY, ORDER BY + LIMIT, ranking as robust alternative",
            "category": "Top-N (global)",
            "status": "ready",
            "company": "Microsoft",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/teams-power-users",
            "schema": "",
            "approachHint": "Filter to Aug 2022, COUNT(*) GROUP BY sender_id, ORDER BY count DESC LIMIT 2. Robust version: CTE with RANK() OVER (ORDER BY message_count DESC), keep rank <= 2 to handle ties.",
            "windowFunctions": [
              "RANK()",
              "ROW_NUMBER()"
            ],
            "concepts": [
              "date filtering",
              "COUNT GROUP BY",
              "ORDER BY + LIMIT",
              "ranking as robust alternative"
            ]
          },
          {
            "id": "sql-robinhood-top-3-cities-completed-trades",
            "title": "Top 3 Cities by Completed Trade Orders",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N (global)",
            "whatYouDo": "Given a trades table (order_id, user_id, status, ...) and a users table (user_id, city, ...), return the top 3 cities by number of completed trade orders, with city name and completed-order count, descending.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "INNER JOIN, filter on status, GROUP BY, ORDER BY ... LIMIT, DENSE_RANK for ties",
            "category": "Top-N (global)",
            "status": "ready",
            "company": "Robinhood",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/completed-trades",
            "schema": "",
            "approachHint": "Join trades to users on user_id, WHERE status='Completed', GROUP BY city COUNT(*), ORDER BY count DESC LIMIT 3. To handle ties at the cutoff, wrap in a CTE with DENSE_RANK() OVER (ORDER BY cnt DESC) and keep rank <= 3.",
            "windowFunctions": [
              "DENSE_RANK()"
            ],
            "concepts": [
              "INNER JOIN",
              "filter on status",
              "GROUP BY",
              "ORDER BY ... LIMIT",
              "DENSE_RANK for ties"
            ]
          },
          {
            "id": "sql-coinbase-top-10-users-purchases-last-month",
            "title": "Top 10 Users by Crypto Purchases in the Last Month",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N over a rolling date window",
            "whatYouDo": "Identify the top 10 users who made the most cryptocurrency purchases in the last month; return the user and their purchase count.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "date filtering (last 30 days / current month), GROUP BY, COUNT, ORDER BY ... LIMIT",
            "category": "Top-N over a rolling date window",
            "status": "ready",
            "company": "Coinbase",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/coinbase-sql-interview-questions",
            "schema": "",
            "approachHint": "WHERE purchase_date >= date_trunc('month', current_date) (or >= current_date - interval '30 days' per exact wording), GROUP BY user, COUNT(*) AS purchases, ORDER BY purchases DESC LIMIT 10. Use RANK() OVER (ORDER BY purchases DESC) to expose ties at rank 10.",
            "windowFunctions": [],
            "concepts": [
              "date filtering (last 30 days / current month)",
              "GROUP BY",
              "COUNT",
              "ORDER BY ... LIMIT"
            ]
          },
          {
            "id": "sql-capital-one-top-10-whale-users",
            "title": "Top 10 Whale Users by Spend (Last 30 Days)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N over a rolling date window",
            "whatYouDo": "Identify Capital One's 'whale users' -- customers with high transaction count and value. Using credit card transaction data, list the top 10 users by total transaction amount over the last 30 days.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "date filter (last 30 days), SUM, GROUP BY user, ORDER BY ... LIMIT, RANK for ties",
            "category": "Top-N over a rolling date window",
            "status": "ready",
            "company": "Capital One",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/capital-one-sql-interview-questions",
            "schema": "",
            "approachHint": "WHERE transaction_date >= current_date - interval '30 days', GROUP BY user, SUM(amount) AS total_spend, ORDER BY total_spend DESC LIMIT 10. For boundary ties, CTE with RANK() OVER (ORDER BY total_spend DESC), keep rank <= 10.",
            "windowFunctions": [],
            "concepts": [
              "date filter (last 30 days)",
              "SUM",
              "GROUP BY user",
              "ORDER BY ... LIMIT",
              "RANK for ties"
            ]
          },
          {
            "id": "sql-netflix-vip-users-watch-hours",
            "title": "VIP Users by Watch Hours (Top 10 Last Month)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N over a rolling date window",
            "whatYouDo": "Identify Netflix 'VIP users' -- the 10 users with the most hours of content watched in the last month. Sum watch duration per user over the recent window and take the top 10.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "date window filter, SUM watch hours per user, ranking / LIMIT",
            "category": "Top-N over a rolling date window",
            "status": "ready",
            "company": "Netflix",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/netflix-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE: filter to last month, SUM(hours_watched) GROUP BY user_id. Outer: ORDER BY total_hours DESC LIMIT 10, or RANK() OVER (ORDER BY total_hours DESC) keep rank <= 10 to handle ties.",
            "windowFunctions": [
              "RANK()",
              "ROW_NUMBER()"
            ],
            "concepts": [
              "date window filter",
              "SUM watch hours per user",
              "ranking / LIMIT"
            ]
          },
          {
            "id": "sql-uber-third-transaction",
            "title": "User's Third Transaction",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Nth-row per group (ranking)",
            "whatYouDo": "Given a transactions table (user_id, spend, transaction_date), return each user's third transaction -- output user_id, spend, and transaction_date for only the 3rd transaction per user.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "window functions, PARTITION BY, CTE, filtering on row rank",
            "category": "Nth-row per group (ranking)",
            "status": "ready",
            "company": "Uber",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/sql-third-transaction",
            "schema": "",
            "approachHint": "CTE: ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY transaction_date) AS txn_rank. Outer: WHERE txn_rank = 3. You can't filter a window function in WHERE, so materialize the rank in a CTE first.",
            "windowFunctions": [
              "ROW_NUMBER()"
            ],
            "concepts": [
              "window functions",
              "PARTITION BY",
              "CTE",
              "filtering on row rank"
            ]
          },
          {
            "id": "sql-amazon-top-2-grossing-per-category",
            "title": "Top-2 Highest-Grossing Products per Category",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N per group (ranked partitions)",
            "whatYouDo": "From a single transactions table, find the two highest-grossing products within each product category for 2022. Output category, product, total spend. Filter to 2022, sum spend per category-product, keep top two per category.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, window ranking, partitioned aggregation, date filtering",
            "category": "Top-N per group (ranked partitions)",
            "status": "ready",
            "company": "Amazon",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/sql-highest-grossing",
            "schema": "",
            "approachHint": "CTE 1: filter to 2022, SUM(spend) GROUP BY category, product. CTE 2: DENSE_RANK() OVER (PARTITION BY category ORDER BY total_spend DESC). Final: WHERE rank <= 2.",
            "windowFunctions": [
              "DENSE_RANK()",
              "RANK()",
              "ROW_NUMBER()"
            ],
            "concepts": [
              "CTE",
              "window ranking",
              "partitioned aggregation",
              "date filtering"
            ]
          },
          {
            "id": "sql-amazon-best-selling-item-per-month",
            "title": "Best-Selling Item per Month",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N per group (ranked partitions)",
            "whatYouDo": "From an online_retail table (description, quantity, unitprice, invoicedate), identify the single top-selling product by total revenue for each month. Compute month and revenue per item per month, then rank within each month.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, month extraction, partitioned ranking, revenue = quantity * unitprice",
            "category": "Top-N per group (ranked partitions)",
            "status": "ready",
            "company": "Amazon",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/10172-best-selling-item",
            "schema": "",
            "approachHint": "CTE 1: derive month from invoicedate, SUM(quantity*unitprice) AS total_paid GROUP BY month, item. CTE 2: RANK() OVER (PARTITION BY month ORDER BY total_paid DESC). Final: keep rank = 1.",
            "windowFunctions": [
              "RANK()"
            ],
            "concepts": [
              "CTE",
              "month extraction",
              "partitioned ranking",
              "revenue = quantity * unitprice"
            ]
          },
          {
            "id": "sql-amazon-top-3-support-employees",
            "title": "Top-3 Support Employees by Avg Satisfaction (Ties Kept)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N per group (ranked partitions)",
            "whatYouDo": "From a support tickets table (employee_id, employee_name, customer_satisfaction, resolution_status), rank employees by average satisfaction on resolved tickets; return the top 3 ranks, keeping ties (no skipped rank numbers).",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, filter resolved tickets, average per employee, dense ranking for ties",
            "category": "Top-N per group (ranked partitions)",
            "status": "ready",
            "company": "Amazon",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/10554-top-rated-support-employees",
            "schema": "",
            "approachHint": "CTE 1: WHERE resolution_status='resolved', AVG(customer_satisfaction) GROUP BY employee. CTE 2: DENSE_RANK() OVER (ORDER BY avg_score DESC). Final: keep rank <= 3.",
            "windowFunctions": [
              "DENSE_RANK()"
            ],
            "concepts": [
              "CTE",
              "filter resolved tickets",
              "average per employee",
              "dense ranking for ties"
            ]
          },
          {
            "id": "sql-instacart-most-frequent-item-per-store",
            "title": "Most Frequently Bought Item Per Store",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N per group (ranked partitions)",
            "whatYouDo": "Given Instacart order/product tables linking stores to purchased items with quantities, find the single most frequently bought item in each store. Output the store and the top item (and its quantity) per store.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "window functions, RANK/ROW_NUMBER per partition, multi-table joins, GROUP BY, filtering on rank",
            "category": "Top-N per group (ranked partitions)",
            "status": "ready",
            "company": "Instacart",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/instacart-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE 1: join orders to items, GROUP BY store_id, item, SUM(quantity) AS qty. CTE 2: RANK() OVER (PARTITION BY store_id ORDER BY qty DESC) AS rnk. Final: WHERE rnk = 1 (RANK surfaces all ties; ROW_NUMBER forces exactly one).",
            "windowFunctions": [
              "RANK()",
              "ROW_NUMBER()"
            ],
            "concepts": [
              "window functions",
              "RANK/ROW_NUMBER per partition",
              "multi-table joins",
              "GROUP BY",
              "filtering on rank"
            ]
          },
          {
            "id": "sql-spotify-top-5-artists",
            "title": "Top 5 Artists",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Top-N per group (ranked partitions)",
            "whatYouDo": "Given artists, songs, and a global_song_rank (charts) table, find the 5 artists whose songs appear most frequently in the Top 10 of the charts. Output the artist name and a continuous appearance ranking, top 5 ascending.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "multi-table joins, window functions, DENSE_RANK vs RANK, GROUP BY, filtering on rank",
            "category": "Top-N per group (ranked partitions)",
            "status": "ready",
            "company": "Spotify",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/top-fans-rank",
            "schema": "",
            "approachHint": "CTE 1: join artists/songs/charts, filter rank<=10, GROUP BY artist, COUNT(*) AS appearances. CTE 2: DENSE_RANK() OVER (ORDER BY appearances DESC) AS artist_rank (DENSE so ties share a rank, no gaps). Final: WHERE artist_rank <= 5 ORDER BY artist_rank.",
            "windowFunctions": [
              "DENSE_RANK()"
            ],
            "concepts": [
              "multi-table joins",
              "window functions",
              "DENSE_RANK vs RANK",
              "GROUP BY",
              "filtering on rank"
            ]
          },
          {
            "id": "sql-google-odd-even-measurements",
            "title": "Odd vs Even Measurements per Day",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Ordinal-position split (row-number modulo)",
            "whatYouDo": "From a measurements table (measurement_id, measurement_value, measurement_time), for a given day sum the values in odd ordinal positions and, separately, even ordinal positions within that day, returning the two sums. Requires establishing each measurement's order within its day.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, ROW_NUMBER within day, modulo on row number, conditional SUM",
            "category": "Ordinal-position split (row-number modulo)",
            "status": "ready",
            "company": "Google",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/odd-even-measurements",
            "schema": "",
            "approachHint": "CTE: ROW_NUMBER() OVER (PARTITION BY date(measurement_time) ORDER BY measurement_time) AS rn. Final: SUM(CASE WHEN rn%2=1 THEN value END) AS odd_sum, SUM(CASE WHEN rn%2=0 THEN value END) AS even_sum, GROUP BY day.",
            "windowFunctions": [
              "ROW_NUMBER()"
            ],
            "concepts": [
              "CTE",
              "ROW_NUMBER within day",
              "modulo on row number",
              "conditional SUM"
            ]
          },
          {
            "id": "sql-twitter-rolling-average-tweets",
            "title": "Tweets' 3-Day Rolling Average",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Rolling/moving aggregate (windowed frame)",
            "whatYouDo": "Given a tweets table (user_id, tweet_date, tweet_count), compute the 3-day rolling average of tweet_count for each user. Output user_id, tweet_date, and the rolling average rounded to 2 decimals.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "window functions, frame clause ROWS BETWEEN, PARTITION BY, ORDER BY in window, moving average",
            "category": "Rolling/moving aggregate (windowed frame)",
            "status": "ready",
            "company": "Twitter",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/rolling-average-tweets",
            "schema": "",
            "approachHint": "Single windowed SELECT: ROUND(AVG(tweet_count) OVER (PARTITION BY user_id ORDER BY tweet_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS rolling_avg. The frame clause (current + 2 preceding) defines the 3-day window; a CTE keeps it readable.",
            "windowFunctions": [
              "AVG() OVER (... ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)"
            ],
            "concepts": [
              "window functions",
              "frame clause ROWS BETWEEN",
              "PARTITION BY",
              "ORDER BY in window",
              "moving average"
            ]
          },
          {
            "id": "sql-wayfair-yoy-growth-rate",
            "title": "Year-on-Year Growth Rate",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Period-over-period growth (LAG)",
            "whatYouDo": "Given a transactions table (transaction_id, product_id, spend, transaction_date), compute year-on-year growth of total spend per product. Output year, product_id, current year spend, previous year spend, and YoY growth % to 2 decimals.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "window functions, LAG, year extraction, CTE, growth-rate math, PARTITION BY",
            "category": "Period-over-period growth (LAG)",
            "status": "ready",
            "company": "Wayfair",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/yoy-growth-rate",
            "schema": "",
            "approachHint": "CTE 1 (yearly_spend): SUM(spend) GROUP BY product_id, EXTRACT(YEAR FROM transaction_date). CTE 2: prev_spend = LAG(curr_spend) OVER (PARTITION BY product_id ORDER BY year). Final: ROUND((curr_spend-prev_spend)/prev_spend*100, 2) ORDER BY product_id, year.",
            "windowFunctions": [
              "LAG()"
            ],
            "concepts": [
              "window functions",
              "LAG",
              "year extraction",
              "CTE",
              "growth-rate math",
              "PARTITION BY"
            ]
          },
          {
            "id": "sql-airbnb-growth-host-yoy",
            "title": "Growth of Airbnb (Annual Host Growth)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Period-over-period growth (LAG)",
            "whatYouDo": "Using host registration data, compute Airbnb's annual host-growth rate: for each year output the year, current-year host count, previous-year host count, and growth rate = ((current-previous)/previous)*100, ascending by year.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "window functions, LAG, year extraction, CTE, growth-rate math",
            "category": "Period-over-period growth (LAG)",
            "status": "ready",
            "company": "Airbnb",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/9637-growth-of-airbnb",
            "schema": "",
            "approachHint": "CTE 1: count hosts per year. CTE 2: prev = LAG(host_count) OVER (ORDER BY year). Final: ROUND((host_count-prev)/prev*100, 2) ORDER BY year.",
            "windowFunctions": [
              "LAG()"
            ],
            "concepts": [
              "window functions",
              "LAG",
              "year extraction",
              "CTE",
              "growth-rate math"
            ]
          },
          {
            "id": "sql-spotify-streaming-history-cumulative",
            "title": "Spotify Streaming History (Cumulative Plays)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Combine sources + total per key (union then aggregate)",
            "whatYouDo": "Given a history table (user_id, song_id, song_plays through Jul 31) and a streams table (user_id, song_id, listen_time for Aug 1-7 2022), output user_id, song_id, and cumulative plays up to Aug 4 2022, descending. Some users/songs appear only in the weekly table.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "UNION ALL, GROUP BY, SUM aggregation, date filtering, handling new keys",
            "category": "Combine sources + total per key (union then aggregate)",
            "status": "ready",
            "company": "Spotify",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/spotify-streaming-history",
            "schema": "",
            "approachHint": "CTE: UNION ALL historical play counts with weekly plays filtered to dates <= Aug 4. Final: GROUP BY user_id, song_id, SUM(plays) AS cumulative_plays ORDER BY cumulative_plays DESC. Cumulative here = total per user-song via UNION + SUM, not a running-total window.",
            "windowFunctions": [],
            "concepts": [
              "UNION ALL",
              "GROUP BY",
              "SUM aggregation",
              "date filtering",
              "handling new keys"
            ]
          },
          {
            "id": "sql-twitter-histogram-of-tweets",
            "title": "Histogram of Tweets",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Two-stage aggregation (count of counts)",
            "whatYouDo": "Given a tweets table, build a histogram of tweets posted per user in 2022: bucket users by how many tweets they posted, then count how many users fall in each bucket. Output tweet_bucket and the number of users in that bucket.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "GROUP BY twice, CTE, date filtering, aggregation",
            "category": "Two-stage aggregation (count of counts)",
            "status": "ready",
            "company": "Twitter",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/sql-histogram-tweets",
            "schema": "",
            "approachHint": "CTE 1: WHERE year(tweet_date)=2022, GROUP BY user_id -> tweet_count per user. Final: GROUP BY tweet_count, COUNT(user_id) AS user_count. Classic 'group, then group the groups' -- no window function, good CTE-composing practice.",
            "windowFunctions": [],
            "concepts": [
              "GROUP BY twice",
              "CTE",
              "date filtering",
              "aggregation"
            ]
          },
          {
            "id": "sql-amazon-repeat-purchasers-1-7-days",
            "title": "Finding Repeat Purchasers (2nd Purchase Within 1-7 Days)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Nth-event-per-user date gap",
            "whatYouDo": "From an Amazon transactions table (user_id, created_at, revenue), find returning users who made a second purchase 1 to 7 days after their first, ignoring same-day purchases. Order each user's distinct purchase dates and test the gap between the first two.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, ROW_NUMBER over distinct dates, consecutive-purchase comparison, date diff",
            "category": "Nth-event-per-user date gap",
            "status": "ready",
            "company": "Amazon",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/10322-finding-user-purchases",
            "schema": "",
            "approachHint": "CTE 1: SELECT DISTINCT user_id, purchase_date. CTE 2: ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY purchase_date) to rank dates (or LEAD for next date). Final: keep users whose 2nd date minus 1st date is between 1 and 7 days.",
            "windowFunctions": [
              "ROW_NUMBER()",
              "LEAD()"
            ],
            "concepts": [
              "CTE",
              "ROW_NUMBER over distinct dates",
              "consecutive-purchase comparison",
              "date diff"
            ]
          },
          {
            "id": "sql-paypal-two-way-transfer-relationships",
            "title": "Unique Two-Way Money Transfer Relationships",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Reciprocal-pair self-join (graph edges)",
            "whatYouDo": "Given a payments table (payer, recipient, amount), count unique two-way relationships -- pairs of users where each has sent money to the other at least once (A->B and B->A). A payer may pay the same recipient multiple times.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "self-join, reciprocal match, pair de-duplication (payer < recipient), DISTINCT",
            "category": "Reciprocal-pair self-join (graph edges)",
            "status": "ready",
            "company": "PayPal",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/money-transfer-relationships",
            "schema": "",
            "approachHint": "Self-join t1 JOIN t2 ON t1.payer=t2.recipient AND t1.recipient=t2.payer. To count each mutual pair once, keep rows where t1.payer < t1.recipient, then COUNT(DISTINCT pair). No window function -- a graph-edge pattern worth recognizing.",
            "windowFunctions": [],
            "concepts": [
              "self-join",
              "reciprocal match",
              "pair de-duplication (payer < recipient)",
              "DISTINCT"
            ]
          },
          {
            "id": "sql-google-second-level-managers",
            "title": "Second-Level (Senior) Managers and Their Reports",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Hierarchy traversal (self-join levels)",
            "whatYouDo": "From an employee/manager table (emp_id, manager_id, manager_name), identify 'senior managers' (employees who manage at least one manager but none of whose direct reports are themselves senior managers) and count each one's direct reports, descending. Traverses a multi-level org hierarchy.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "self-join across hierarchy levels, COUNT direct reports, ORDER BY",
            "category": "Hierarchy traversal (self-join levels)",
            "status": "ready",
            "company": "Google",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/second-level-managers",
            "schema": "",
            "approachHint": "Self-join so emp_id matches manager_id one level up, then again for a third level, isolating who manages a manager. Aggregate COUNT of direct reports per senior manager. Final: ORDER BY report count DESC.",
            "windowFunctions": [],
            "concepts": [
              "self-join across hierarchy levels",
              "COUNT direct reports",
              "ORDER BY"
            ]
          },
          {
            "id": "sql-linkedin-power-creators",
            "title": "LinkedIn Power Creators",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Cross-table comparison via join",
            "whatYouDo": "Given personal_profiles (profile_id, name, followers, employer_id) and company_pages (company_id, followers), return the profile_ids of 'power creators' -- users whose personal page has more followers than their employer's company page. Output profile_id ascending.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "joins, comparison filtering, ordering",
            "category": "Cross-table comparison via join",
            "status": "ready",
            "company": "LinkedIn",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/linkedin-power-creators",
            "schema": "",
            "approachHint": "Join personal_profiles to company_pages on employer_id = company_id. WHERE profile.followers > company.followers. SELECT profile_id ORDER BY profile_id. No window function -- good for precise join + comparison logic.",
            "windowFunctions": [],
            "concepts": [
              "joins",
              "comparison filtering",
              "ordering"
            ]
          },
          {
            "id": "sql-google-median-search-frequency",
            "title": "Median Search Frequency (From a Frequency Table)",
            "section": "sql",
            "track": "Tier 1 · Medium",
            "difficulty": "medium",
            "estMinutes": 15,
            "teaches": "Median / percentile",
            "whatYouDo": "From search_frequency (searches, num_users) -- a histogram where each row says how many users made that many searches -- compute the median number of searches per user, rounded to one decimal. The challenge is expanding the compressed counts before taking the percentile.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "GENERATE_SERIES to expand counts, PERCENTILE_CONT, ordered window, ROUND/cast",
            "category": "Median / percentile",
            "status": "ready",
            "company": "Google",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/median-search-freq",
            "schema": "",
            "approachHint": "CTE: expand the histogram -- repeat each 'searches' value num_users times (GENERATE_SERIES). Final: PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY searches), ROUND to 1 decimal. Alternative: order rows and pick the middle via ROW_NUMBER / COUNT window.",
            "windowFunctions": [
              "PERCENTILE_CONT() WITHIN GROUP / OVER (ORDER BY)"
            ],
            "concepts": [
              "GENERATE_SERIES to expand counts",
              "PERCENTILE_CONT",
              "ordered window",
              "ROUND/cast"
            ]
          }
        ]
      },
      {
        "name": "Tier 2 · Hard",
        "lessons": [
          {
            "id": "sql-stripe-repeated-payments-10-min",
            "title": "Repeated (Duplicate) Payments Within 10 Minutes",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Consecutive-row time-gap (near-duplicate detection)",
            "whatYouDo": "Given a transactions table (transaction_id, merchant_id, credit_card_id, amount, transaction_timestamp), count accidental duplicate charges. A payment is a 'repeat' when the same merchant charges the same card the same amount within 10 minutes of a prior charge; only charges after the first count.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "LAG, PARTITION BY, timestamp/interval arithmetic, EXTRACT, filtering on gap",
            "category": "Consecutive-row time-gap (near-duplicate detection)",
            "status": "ready",
            "company": "Stripe",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/repeated-payments",
            "schema": "",
            "approachHint": "CTE 1: LAG(transaction_timestamp) OVER (PARTITION BY merchant_id, credit_card_id, amount ORDER BY transaction_timestamp) to get the prior identical charge's time. CTE 2: gap = current ts - prior ts, keep gap <= interval '10 minutes' (EXTRACT(EPOCH ...) or interval compare). COUNT(*) the qualifying rows.",
            "windowFunctions": [
              "LAG"
            ],
            "concepts": [
              "LAG",
              "PARTITION BY",
              "timestamp/interval arithmetic",
              "EXTRACT",
              "filtering on gap"
            ]
          },
          {
            "id": "sql-robinhood-day-over-day-volume",
            "title": "Day-Over-Day Percentage Change in Traded Volume",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Period-over-period growth (LAG)",
            "whatYouDo": "For Robinhood's most-traded stock, compute daily traded volume and the day-over-day percentage change vs. the prior trade_date, to see whether trading volume is rising or falling each day.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "LAG, ordered window by date, percent-change formula, NULLIF for divide-by-zero",
            "category": "Period-over-period growth (LAG)",
            "status": "ready",
            "company": "Robinhood",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/robinhood-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE: aggregate volume per trade_date. Next: prev_volume = LAG(volume) OVER (ORDER BY trade_date). Outer: pct_change = 100.0*(volume-prev_volume)/NULLIF(prev_volume, 0). First day's change is NULL by design.",
            "windowFunctions": [
              "LAG"
            ],
            "concepts": [
              "LAG",
              "ordered window by date",
              "percent-change formula",
              "NULLIF for divide-by-zero"
            ]
          },
          {
            "id": "sql-coinbase-daily-volume-vs-prior-day",
            "title": "Daily Trading Volume and Change vs. Prior Day Per Cryptocurrency",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Period-over-period growth (LAG)",
            "whatYouDo": "From a trades table (currency, date, volume/amount), return each cryptocurrency's daily trading volume and the difference between the current day's volume and the previous day's volume for that same currency.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "LAG, PARTITION BY currency, ORDER BY date, aggregate then window",
            "category": "Period-over-period growth (LAG)",
            "status": "ready",
            "company": "Coinbase",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/coinbase-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE: SUM(volume) per currency per day GROUP BY currency, day. Then prev = LAG(daily_volume) OVER (PARTITION BY currency ORDER BY day); difference = daily_volume - prev. Partitioning by currency keeps each coin's series independent.",
            "windowFunctions": [
              "LAG"
            ],
            "concepts": [
              "LAG",
              "PARTITION BY currency",
              "ORDER BY date",
              "aggregate then window"
            ]
          },
          {
            "id": "sql-instacart-product-sales-mom-growth",
            "title": "Product Sales Trend (Month-over-Month Growth)",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Period-over-period growth (LAG)",
            "whatYouDo": "For each product and month, compute total number of orders, total product sales, and growth rate vs. the previous month. Output product, month, order count, monthly sales, and MoM growth rate.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "window functions, LAG, date truncation to month, CTE, joins, growth-rate math, PARTITION BY",
            "category": "Period-over-period growth (LAG)",
            "status": "ready",
            "company": "Instacart",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/instacart-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE 1: join tables, GROUP BY product_id, month -> orders + sales per product-month. CTE 2: prev_sales = LAG(sales) OVER (PARTITION BY product_id ORDER BY month). Final: ROUND((sales-prev_sales)/prev_sales*100, 2) AS mom_growth.",
            "windowFunctions": [
              "LAG()"
            ],
            "concepts": [
              "window functions",
              "LAG",
              "date truncation to month",
              "CTE",
              "joins",
              "growth-rate math",
              "PARTITION BY"
            ]
          },
          {
            "id": "sql-stripe-3day-rolling-earnings",
            "title": "3-Day Rolling Earnings Per User",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Rolling/moving aggregate (windowed frame)",
            "whatYouDo": "From a payments/earnings table keyed by user and date, compute each user's rolling 3-day earnings total (current day plus the two prior days) for every date.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "SUM OVER with frame, ROWS/RANGE BETWEEN, ordered window by date, per-user partition",
            "category": "Rolling/moving aggregate (windowed frame)",
            "status": "ready",
            "company": "Stripe",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/3d-rolling-earnings",
            "schema": "",
            "approachHint": "Optional CTE to aggregate to one row per user per day (SUM amount GROUP BY user, day). Then SUM(daily_earnings) OVER (PARTITION BY user ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW). Note: ROWS counts rows, not calendar days -- if dates can be missing, densify the date axis first or use a RANGE/interval approach.",
            "windowFunctions": [
              "SUM() OVER (... ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)"
            ],
            "concepts": [
              "SUM OVER with frame",
              "ROWS/RANGE BETWEEN",
              "ordered window by date",
              "per-user partition"
            ]
          },
          {
            "id": "sql-visa-monthly-merchant-cumulative-balance",
            "title": "Monthly Merchant Cumulative Balance",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Running total / cumulative balance",
            "whatYouDo": "Given a merchant transactions table (merchant, type deposit/withdrawal, amount, date), produce the cumulative (running) daily balance for a merchant account over time -- a rolling sum of signed transaction amounts.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "SUM OVER (ORDER BY date) running total, CASE for signed amount, ordered window",
            "category": "Running total / cumulative balance",
            "status": "ready",
            "company": "Visa",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/sql-monthly-merchant-balance",
            "schema": "",
            "approachHint": "CTE: signed_amount = CASE WHEN type='deposit' THEN amount ELSE -amount END (optionally aggregate per day). Then running_balance = SUM(signed_amount) OVER (PARTITION BY merchant ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW). Classic cumulative-balance window.",
            "windowFunctions": [
              "SUM() OVER (ORDER BY date)"
            ],
            "concepts": [
              "SUM OVER (ORDER BY date) running total",
              "CASE for signed amount",
              "ordered window"
            ]
          },
          {
            "id": "sql-amazon-server-fleet-utilization",
            "title": "Server Fleet Total Utilization Time (in Days)",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Sessionization / interval pairing (LEAD)",
            "whatYouDo": "Given a log of server start/stop events (each server can start/stop multiple times), compute the total combined uptime of the whole fleet in full days. Pair each start with its corresponding stop, sum each interval, then aggregate across all servers.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, LEAD to find paired stop event, datetime interval math, aggregation, convert seconds to days",
            "category": "Sessionization / interval pairing (LEAD)",
            "status": "ready",
            "company": "Amazon",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/total-utilization-time",
            "schema": "",
            "approachHint": "CTE 1: per server order events by time, LEAD(status_time) OVER (PARTITION BY server_id ORDER BY status_time) to attach each 'start' row's matching 'stop' time. CTE 2: keep start rows, compute interval (stop - start). Final: SUM all intervals, extract to full days.",
            "windowFunctions": [
              "LEAD()"
            ],
            "concepts": [
              "CTE",
              "LEAD to find paired stop event",
              "datetime interval math",
              "aggregation",
              "convert seconds to days"
            ]
          },
          {
            "id": "sql-apple-airpods-after-iphone",
            "title": "Follow-Up AirPods After iPhone Purchase",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Next-event sequence (LEAD funnel)",
            "whatYouDo": "Determine the percentage of buyers who purchased AirPods directly after (as their next purchase) buying an iPhone. Order each customer's purchases and check whether the item immediately following an iPhone purchase is AirPods.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, LEAD to get next product per customer, conditional count, ratio",
            "category": "Next-event sequence (LEAD funnel)",
            "status": "ready",
            "company": "Apple",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/follow-up-airpod-percentage",
            "schema": "",
            "approachHint": "CTE: LEAD(product) OVER (PARTITION BY customer_id ORDER BY purchase_time) AS next_product. Filter rows where product='iPhone'. Final: COUNT where next_product='AirPods' / COUNT of iPhone purchases, as a percentage.",
            "windowFunctions": [
              "LEAD()"
            ],
            "concepts": [
              "CTE",
              "LEAD to get next product per customer",
              "conditional count",
              "ratio"
            ]
          },
          {
            "id": "sql-facebook-avg-time-between-steps",
            "title": "Average Time Between Feature Steps",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Sessionization / consecutive-event timing (LAG)",
            "whatYouDo": "From facebook_product_features_realizations (feature_id, user_id, step_reached, timestamp), compute the average time users take to progress between consecutive steps of a feature: per-user averages first, then rolled up to the feature level.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, LAG to get prior step timestamp, EXTRACT(EPOCH) for elapsed time, hierarchical averaging",
            "category": "Sessionization / consecutive-event timing (LAG)",
            "status": "ready",
            "company": "Facebook",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://www.stratascratch.com/blog/facebook-meta-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE 1: LAG(timestamp) OVER (PARTITION BY feature_id, user_id ORDER BY step_reached) for previous step's time; compute EXTRACT(EPOCH FROM diff). CTE 2: average per (feature_id, user_id). Final: average those user-level values per feature_id.",
            "windowFunctions": [
              "LAG()"
            ],
            "concepts": [
              "CTE",
              "LAG to get prior step timestamp",
              "EXTRACT(EPOCH) for elapsed time",
              "hierarchical averaging"
            ]
          },
          {
            "id": "sql-facebook-active-user-retention",
            "title": "Active User Retention (MAU Returning Month-over-Month)",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Cohort retention (month-over-month)",
            "whatYouDo": "From a single events table (user_id, event_id, event_type, event_date), count monthly active users for July 2022, where an active user must have performed a qualifying action (sign-in, like, or comment) in BOTH the current month and the immediately preceding month.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, self-join across consecutive months, EXTRACT month, COUNT(DISTINCT), EXISTS",
            "category": "Cohort retention (month-over-month)",
            "status": "ready",
            "company": "Facebook",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/user-retention",
            "schema": "",
            "approachHint": "CTE: tag each user with the month of qualifying events. Self-join on user_id where this_month = prev_month + 1 month (or EXISTS to check the prior month). Final: COUNT(DISTINCT user_id) for July that also appears in June.",
            "windowFunctions": [],
            "concepts": [
              "CTE",
              "self-join across consecutive months",
              "EXTRACT month",
              "COUNT(DISTINCT)",
              "EXISTS"
            ]
          },
          {
            "id": "sql-facebook-top-3-visit-streaks",
            "title": "Top-3 User Visit Streaks (Consecutive Daily Logins)",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Gaps-and-islands / streaks",
            "whatYouDo": "From a user_streaks table (user_id, date_visited), find the 3 longest streaks of consecutive daily visits up to Aug 10 2022, including all users tied at a streak length. Classic gaps-and-islands: group consecutive dates into streaks and measure each streak's length.",
            "model": "",
            "tools": [
              "SQL",
              "window functions"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, gap detection with LAG, running sum to build group id, DENSE_RANK with ties",
            "category": "Gaps-and-islands / streaks",
            "status": "ready",
            "company": "Facebook",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://platform.stratascratch.com/coding/2131-user-streaks",
            "schema": "",
            "approachHint": "CTE 1: LAG(date_visited) to compare each date to the prior; flag a new streak when gap != 1 day. CTE 2: SUM() OVER (PARTITION BY user_id ORDER BY date_visited) over the flag to assign a streak_id. CTE 3: COUNT per (user, streak_id) = streak length. Final: DENSE_RANK() over length DESC, keep <= 3.",
            "windowFunctions": [
              "LAG()",
              "SUM() OVER",
              "DENSE_RANK()"
            ],
            "concepts": [
              "CTE",
              "gap detection with LAG",
              "running sum to build group id",
              "DENSE_RANK with ties"
            ]
          },
          {
            "id": "sql-affirm-weekly-funnel-conversion",
            "title": "Weekly Click-Through Conversion: Product View to Loan Application",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Funnel conversion rate",
            "whatYouDo": "Compute the weekly click-through conversion rate of Affirm's loan product: unique users who proceed to the loan application after viewing product details, divided by unique users who viewed product details, per week (per product).",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "COUNT(DISTINCT user), CTE per funnel stage, JOIN on product/week, ratio with float cast",
            "category": "Funnel conversion rate",
            "status": "ready",
            "company": "Affirm",
            "companyType": "fintech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/blog/affirm-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE views: COUNT(DISTINCT user) who viewed product details, grouped by week/product. CTE apps: COUNT(DISTINCT user) who started the loan application, same grouping. JOIN on product_id (and week); rate = 1.0*apps/views. Classic two-CTE funnel -- watch the DISTINCT and the float cast.",
            "windowFunctions": [],
            "concepts": [
              "COUNT(DISTINCT user)",
              "CTE per funnel stage",
              "JOIN on product/week",
              "ratio with float cast"
            ]
          },
          {
            "id": "sql-doordash-extremely-late-deliveries",
            "title": "Extremely Late Deliveries by Month",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Percent-of-total within group (conditional aggregation by month)",
            "whatYouDo": "Given delivery order data with predicted and actual delivery times, compute for each month the percentage of orders that are 'extremely late' (delivered more than 20 minutes after the predicted time). Output month in YYYY-MM format and the percentage.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "CTE, date formatting/truncation, conditional aggregation (CASE), percentage math, GROUP BY month",
            "category": "Percent-of-total within group (conditional aggregation by month)",
            "status": "ready",
            "company": "DoorDash",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://www.stratascratch.com/blog/doordash-sql-interview-questions",
            "schema": "",
            "approachHint": "CTE: flag is_extremely_late = CASE WHEN actual - predicted > 20 min THEN 1 ELSE 0 END, derive month = TO_CHAR(order_date,'YYYY-MM'). Final: GROUP BY month, 100.0*SUM(is_extremely_late)/COUNT(*) AS pct ORDER BY month.",
            "windowFunctions": [],
            "concepts": [
              "CTE",
              "date formatting/truncation",
              "conditional aggregation (CASE)",
              "percentage math",
              "GROUP BY month"
            ]
          },
          {
            "id": "sql-doordash-bad-delivery-rate",
            "title": "Bad Delivery Rate",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Percent-of-total within group (conditional aggregation by month)",
            "whatYouDo": "Analyze delivery/order data to compute the rate of 'bad' deliveries (failed or problematic orders) over the eligible population. Output the bad-experience rate; the canonical solution decomposes the numerator (bad orders) and denominator (eligible orders) before dividing.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "DataLemur",
            "addressesGap": "CTE, conditional aggregation (CASE), joins, ratio/percentage, filtering",
            "category": "Percent-of-total within group (conditional aggregation by month)",
            "status": "ready",
            "company": "DoorDash",
            "companyType": "tech",
            "sourceName": "DataLemur",
            "sourceUrl": "https://datalemur.com/questions/sql-bad-experience",
            "schema": "",
            "approachHint": "CTE 1: define the eligible order population (joins + filters). CTE 2: flag bad orders via CASE. Final: ROUND(100.0*SUM(is_bad)/COUNT(*), 2) AS bad_rate.",
            "windowFunctions": [],
            "concepts": [
              "CTE",
              "conditional aggregation (CASE)",
              "joins",
              "ratio/percentage",
              "filtering"
            ]
          },
          {
            "id": "sql-linkedin-risky-projects",
            "title": "Risky Projects (Over Prorated Budget)",
            "section": "sql",
            "track": "Tier 2 · Hard",
            "difficulty": "hard",
            "estMinutes": 25,
            "teaches": "Multi-table join with prorated date-math cost",
            "whatYouDo": "Using linkedin_projects (id, title, budget, start_date, end_date), linkedin_emp_projects (project_id, emp_id), and linkedin_employees (id, salary), find projects over budget -- where the prorated combined salaries of its employees over the project's duration exceed the budget. Output project title, budget, and prorated cost.",
            "model": "",
            "tools": [
              "SQL"
            ],
            "dataset": null,
            "isProject": false,
            "interactive": [
              "SqlCell"
            ],
            "interviewQuestions": [],
            "source": "StrataScratch",
            "addressesGap": "3-table joins, date arithmetic (project duration), prorating salaries, CEIL/ROUND, comparison filtering, CTE",
            "category": "Multi-table join with prorated date-math cost",
            "status": "ready",
            "company": "LinkedIn",
            "companyType": "tech",
            "sourceName": "StrataScratch",
            "sourceUrl": "https://www.stratascratch.com/blog/linkedin-data-scientist-interview-questions/",
            "schema": "",
            "approachHint": "CTE 1: join all three tables, SUM(salary) per project as annual cost. CTE 2: duration = (end_date - start_date), prorated_cost = annual_cost * duration_fraction (use CEIL to match expected rounding). Final: WHERE prorated_cost > budget, ORDER BY title.",
            "windowFunctions": [],
            "concepts": [
              "3-table joins",
              "date arithmetic (project duration)",
              "prorating salaries",
              "CEIL/ROUND",
              "comparison filtering",
              "CTE"
            ]
          }
        ]
      }
    ]
  }
];

export const sectionById = Object.fromEntries(sections.map(s => [s.id, s]));
export const allLessons = sections.flatMap(s => s.tracks.flatMap(t => t.lessons.map(l => ({...l, sectionTitle: s.title, sectionEmoji: s.emoji}))));
export const lessonById = Object.fromEntries(allLessons.map(l => [l.id, l]));

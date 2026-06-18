// AUTO-GENERATED lesson teaching bodies (teach + runnable code + exercise + solution + takeaways + Q&A).
export const bodies = {
 "py-cf-01": {
  "intro": "Every analyst can READ `f\"{x:.1%}\"` and nod along — but freeze when asked to TYPE it from a blank cell. This lesson closes that read-vs-write gap on the most foundational skill: declaring types and formatting output.",
  "teach": "Python has four everyday types you'll touch constantly: `str` (text like a customer name), `int` (whole numbers like a signup count), `float` (decimals like a churn rate), and `bool` (`True`/`False` flags like is-active). `type(x)` tells you which one you're holding — handy when a value misbehaves (e.g. a number that's secretly a string `\"42\"` won't do math).\n\nCasting converts between them: `int(\"42\")` -> `42`, `float(\"3.5\")` -> `3.5`, `str(99)` -> `\"99\"`. Watch the trap: `int(\"42.5\")` raises `ValueError` because `int()` won't parse a decimal string — go through `float` first if needed.\n\nf-strings are how you build readable output. Put an expression in braces and add a format spec after a colon: `{mrr:,.0f}` gives thousands-separated with no decimals (`42,850`), and `{rate:.1%}` multiplies by 100 and adds a `%` (`0.087` -> `8.7%`). That percent shortcut alone saves you from manual `* 100` and string concatenation.\n\nFinally, don't confuse `=` (assign: `x = 5`) with `==` (compare: `x == 5` returns a bool). Mixing them up is the single most common beginner bug.",
  "showCode": "# four core types, checked with type()\nname = \"Ava\"          # str\nmrr = 4200            # int\nrate = 0.087          # float\nactive = True         # bool\nfor v in (name, mrr, rate, active):\n    print(v, type(v))",
  "showExplain": "Each line prints the value then its class — `<class 'str'>`, `<class 'int'>`, `<class 'float'>`, `<class 'bool'>`. Seeing `type()` confirm your assumptions is the habit that catches the \"42 is actually a string\" bug early.",
  "doPrompt": "From a BLANK cell, build a ONE-LINE customer summary string for a fintech user that interpolates name, MRR as `$42,850`, and churn risk as `8.7%`. Hint: `f\"{rate:.1%}\"` gives one-decimal percent; `{mrr:,.0f}` gives comma-grouped, zero-decimal.",
  "starterCode": "name = \"Ava Chen\"\nmrr = 42850\nrate = 0.087\n# hint: one f-string -> \"Ava Chen: $42,850 MRR, churn risk 8.7%\"\nsummary = ...\nprint(summary)",
  "solution": "name = \"Ava Chen\"\nmrr = 42850\nrate = 0.087\nsummary = f\"{name}: ${mrr:,.0f} MRR, churn risk {rate:.1%}\"\nprint(summary)  # Ava Chen: $42,850 MRR, churn risk 8.7%",
  "keyTakeaways": [
   "Four core types: str, int, float, bool — `type(x)` reveals which you hold.",
   "Cast with `int()/float()/str()`; `int(\"42.5\")` fails — go via `float()` first.",
   "f-string specs: `{x:,.0f}` for grouped money, `{x:.1%}` for one-decimal percent.",
   "`=` assigns, `==` compares (returns a bool) — never swap them."
  ],
  "qa": [
   {
    "q": "What's the difference between `=` and `==`?",
    "a": "`=` is assignment — it binds a value to a name (`x = 5`). `==` is comparison — it tests equality and returns a bool (`x == 5` -> `True`). Using `=` where you meant `==` (e.g. inside an `if`) is a classic bug; in Python it's actually a syntax error inside a condition, which is a small mercy."
   },
   {
    "q": "How do you convert the string \"42\" to an integer, and what happens on \"42.5\"?",
    "a": "`int(\"42\")` returns `42`. But `int(\"42.5\")` raises `ValueError` because `int()` only parses whole-number strings. To handle a decimal string, go through float first: `int(float(\"42.5\"))` -> `42` (truncates toward zero)."
   },
   {
    "q": "Format 0.0345 as a percentage with two decimals using an f-string.",
    "a": "`f\"{0.0345:.2%}\"` -> `\"3.45%\"`. The `%` spec multiplies by 100 and appends the sign automatically, so you never write `* 100` yourself; `.2` sets two decimal places."
   },
   {
    "q": "What does `type()` return and when would you check it?",
    "a": "`type(x)` returns the object's class, e.g. `<class 'int'>`. I check it when a value behaves oddly — like a 'number' that won't sum, which usually means it's a `str` (`\"42\"`) that needs casting, or when debugging why a comparison or arithmetic operation gives an unexpected result."
   }
  ]
 },
 "py-cf-02": {
  "intro": "Branching is where a script starts making decisions — assign a customer to a segment, flag a risky account. Get if/elif/else and truthiness right and most logic bugs disappear.",
  "teach": "`if / elif / else` checks conditions top to bottom and runs the FIRST block whose condition is `True`, then skips the rest. Order matters: put the most specific or highest threshold first, because once one branch fires the ladder stops. A credit-score -> segment ladder is the canonical shape.\n\nCombine conditions with `and` (both must hold), `or` (either holds), and `not` (flip). Parenthesize when mixing them so intent is clear: `(tenure < 6) and (charges > 80)`. These short-circuit: `a and b` skips `b` if `a` is already `False`; `a or b` skips `b` if `a` is already `True`. That's useful for guards like `if user and user.is_active` — the second part is never evaluated when `user` is `None`.\n\nTruthiness is the sharp edge. Falsy values include `0`, `0.0`, `''` (empty string), `[]` (empty list), `{}`, and `None`; everything else is truthy. So `if charges:` is `False` when charges is `0` — which bites when zero is a legitimate value, not 'missing'. Be explicit when zero matters: `if charges is not None:`.\n\nThe ternary is a one-line if/else for assignment: `label = 'high' if score >= 700 else 'low'`. Great for a single either/or; reach back for a full if/elif when you have three or more branches, because stacked ternaries get unreadable fast.",
  "showCode": "# credit-score -> segment ladder; first match wins\nscore = 640\nif score >= 720:\n    seg = \"premium\"\nelif score >= 580:\n    seg = \"standard\"\nelse:\n    seg = \"subprime\"\nprint(seg)  # standard",
  "showExplain": "640 fails the first test (>=720), passes the second (>=580), so `seg` becomes `\"standard\"` and the `else` never runs. Reorder the branches and you'd get the wrong label — ladder order is load-bearing.",
  "doPrompt": "Write `risk_band(tenure, monthly_charges)` returning 'high'/'med'/'low' using compound conditions (high = short tenure AND high charges; med = short-ish tenure OR very high charges; else low). Then collapse the med/low decision into a ternary. Hint: `return 'med' if (cond) else 'low'`.",
  "starterCode": "def risk_band(tenure, monthly_charges):\n    # hint: high needs AND; med needs OR; else low\n    if ... :\n        return \"high\"\n    # collapse the last two branches into a ternary\n    return ...\n\nprint(risk_band(3, 90), risk_band(10, 105), risk_band(40, 50))",
  "solution": "def risk_band(tenure, monthly_charges):\n    if tenure < 6 and monthly_charges > 80:\n        return \"high\"\n    return \"med\" if (tenure < 24 or monthly_charges > 100) else \"low\"\n\nprint(risk_band(3, 90), risk_band(10, 105), risk_band(40, 50))  # high med low",
  "keyTakeaways": [
   "if/elif/else runs the FIRST true branch then stops — order your thresholds deliberately.",
   "`and`/`or`/`not` combine conditions; parenthesize when mixing for clarity.",
   "Falsy: `0`, `0.0`, `''`, `[]`, `{}`, `None` — so `if x:` is False when x is 0; use `is not None` when zero is valid.",
   "Ternary `a if cond else b` is for ONE either/or; keep three-plus branches as if/elif."
  ],
  "qa": [
   {
    "q": "Which values are falsy in Python?",
    "a": "`False`, `None`, numeric zero (`0`, `0.0`), and empty containers/strings: `''`, `[]`, `{}`, `()`, `set()`. Everything else is truthy. The gotcha for analysts: a legitimate `0` (zero charges, zero logins) is falsy, so `if charges:` silently treats it as 'missing' — use `if charges is not None:` when zero is a real value."
   },
   {
    "q": "Rewrite a 3-branch if/else as nested ternaries — when is that a bad idea?",
    "a": "`label = 'high' if s >= 700 else ('med' if s >= 580 else 'low')`. It works but is a bad idea once you have three-plus branches: the nesting is hard to read, easy to misparenthesize, and painful to extend. Stacked ternaries trade clarity for brevity — keep if/elif for anything beyond a single either/or."
   },
   {
    "q": "Why use `is None` instead of `== None`?",
    "a": "`is` checks identity (same object), and there's exactly one `None` in Python, so `x is None` is the canonical, unambiguous test. `== None` can be overridden by a custom `__eq__` and is slower; it can also give surprising results with objects that define funky equality. PEP 8 mandates `is None`."
   },
   {
    "q": "How do `and`/`or` short-circuit, and how is that useful?",
    "a": "`a and b` evaluates `b` only if `a` is truthy; `a or b` evaluates `b` only if `a` is falsy. This guards against errors: `if user and user.is_active` never touches `.is_active` when `user` is `None`. It also enables defaults: `name = raw_name or 'Unknown'` falls back when `raw_name` is empty."
   }
  ]
 },
 "py-cf-03": {
  "intro": "Loops are the workhorse of analyst code. Master the four iteration patterns — plain for, enumerate, zip, range — and you cover ~90% of every loop you'll ever write.",
  "teach": "A plain `for x in items:` walks values directly — use it when you only need each element, not its position. Cleaner and more Pythonic than indexing.\n\n`enumerate(items)` gives `(index, value)` pairs when you DO need the position: `for i, c in enumerate(channels):`. Prefer this over `range(len(items))` — it's more readable and you get the value for free instead of indexing back in.\n\n`zip(a, b)` walks two (or more) parallel lists together: `for chan, rate in zip(channels, ctr):`. It stops at the SHORTEST list, silently dropping extras from the longer one — a subtle data-loss trap. `range(start, stop)` generates numbers and is the tool when you must reference neighbors, e.g. comparing `rev[i]` to `rev[i-1]`; start at `1` to avoid the index-`-1` wrap.\n\nThe core build-a-list muscle: start an empty list, loop, and `.append()` each computed value. Slicing rounds it out — `lst[-1]` is the last element, `lst[1:3]` is items at index 1 and 2 (stop is exclusive), and `lst[::-1]` reverses. These show up constantly in month-over-month and cohort calculations.",
  "showCode": "channels = [\"email\", \"paid\", \"organic\"]\nctr = [0.21, 0.04, 0.11]\nfor c in channels:            # plain: values only\n    print(c)\nfor i, c in enumerate(channels):   # with index\n    print(i, c)\nfor c, r in zip(channels, ctr):    # two lists in step\n    print(c, r)",
  "showExplain": "Three patterns on the same data: plain prints each channel, enumerate prefixes the position (`0 email`...), and zip pairs each channel with its CTR. Pick the one that matches exactly what you need — nothing more.",
  "doPrompt": "Given a monthly revenue list, build `growth_pct` — a NEW list of month-over-month percent changes — using a loop and `.append()`. Hint: compare `rev[i]` to `rev[i-1]`; start the loop at index 1 with `range(1, len(rev))`.",
  "starterCode": "rev = [120, 150, 135, 180]\ngrowth_pct = []\n# hint: start at 1, compare rev[i] to rev[i-1], append rounded %\nfor i in range(1, len(rev)):\n    ...\nprint(growth_pct)  # expect [25.0, -10.0, 33.3]",
  "solution": "rev = [120, 150, 135, 180]\ngrowth_pct = []\nfor i in range(1, len(rev)):\n    pct = (rev[i] - rev[i-1]) / rev[i-1] * 100\n    growth_pct.append(round(pct, 1))\nprint(growth_pct)  # [25.0, -10.0, 33.3]",
  "keyTakeaways": [
   "Plain `for x in items` for values; `enumerate` when you need the index too.",
   "`zip` walks parallel lists together but STOPS at the shortest — watch for dropped data.",
   "Use `range(1, len(x))` when a row depends on its neighbor (e.g. MoM change).",
   "Build-a-list = empty list + loop + `.append()`; slicing: `lst[-1]`, `lst[1:3]`, `lst[::-1]`."
  ],
  "qa": [
   {
    "q": "When do you use enumerate vs range(len(x))?",
    "a": "Use `enumerate(x)` whenever you need both the index and the value — it hands you `(i, value)` directly, so you avoid the noisy `x[i]` lookup and it reads cleaner. `range(len(x))` is only justified when you genuinely need the index alone (e.g. to reference a different list at the same position, or a neighbor like `x[i-1]`)."
   },
   {
    "q": "How does zip handle lists of unequal length?",
    "a": "`zip` stops at the shortest input and silently drops the extra elements from the longer one — no error. That's a quiet data-loss bug if you assumed the lists were the same length. When you want the longer behavior (padding with a fill value), use `itertools.zip_longest`."
   },
   {
    "q": "Walk through indexing/slicing: what is lst[-1], lst[1:3], lst[::-1]?",
    "a": "`lst[-1]` is the last element (negative indexes count from the end). `lst[1:3]` is a slice of indexes 1 and 2 — the stop index is exclusive, so it yields two items. `lst[::-1]` uses a step of -1 to return a reversed copy of the whole list."
   },
   {
    "q": "Build a running total over a list without using sum().",
    "a": "Initialize an accumulator and add each value in a loop: `total = 0\\nfor x in nums:\\n    total += x`. To capture the running total at each step (a cumulative series), append inside the loop: `running = []\\nt = 0\\nfor x in nums:\\n    t += x\\n    running.append(t)`."
   }
  ]
 },
 "py-cf-04": {
  "intro": "Choosing the right data structure is the instinct interviewers probe hardest. Dicts map keys to values, sets dedupe and do O(1) membership, tuples lock data in place — knowing which to grab is half of clean code.",
  "teach": "A `dict` maps keys to values — the go-to for lookups and counts (`quality_map[\"email\"]`). Iterate key/value pairs with `.items()`. Reading a possibly-missing key has two safe forms: `d.get(key, default)` returns the default instead of raising, and `key in d` tests membership first. Bare `d[key]` on a missing key raises `KeyError` — fine when the key MUST exist, risky otherwise.\n\nA `set` is an unordered collection of unique items. Wrapping a list in `set(...)` dedupes it instantly, and membership (`x in my_set`) is ~O(1) — vastly faster than scanning a list (O(n)) when you check membership repeatedly. The trade-off: sets drop order and duplicates.\n\nA `tuple` is an immutable (unchangeable) sequence — perfect for returning multiple values (`return lo, hi`) or representing a fixed record. Because tuples are immutable they're hashable, which is exactly why they can be dict keys or set members and lists cannot (a list can change, so its hash would be unstable).\n\nThe analyst staple is counting frequencies with a plain dict: `counts[key] = counts.get(key, 0) + 1`. The `.get(key, 0)` seeds the count at zero on first sight, then increments — no `collections.Counter` needed, and it's the pattern interviewers love to see you write by hand.",
  "showCode": "# dict .items + .get default; set dedupe; tuple return\nquality_map = {\"email\": 0.8, \"paid\": 0.5}\nfor k, v in quality_map.items():\n    print(k, v)\nprint(quality_map.get(\"sms\", 0.0))      # default, no KeyError\nchans = [\"email\", \"paid\", \"email\", \"organic\"]\nprint(set(chans))                        # deduped\ndef min_max(xs):\n    return min(xs), max(xs)              # returns a tuple\nprint(min_max([3, 9, 1]))",
  "showExplain": "`.items()` unpacks each pair; `.get(\"sms\", 0.0)` returns the default instead of crashing; `set(chans)` collapses duplicates; and `min_max` returns `(1, 9)` — a tuple of two values from one call.",
  "doPrompt": "From a list of `(customer_id, plan)` pairs, build a dict counting customers per plan — WITHOUT `collections.Counter`. Hint: `counts[plan] = counts.get(plan, 0) + 1`.",
  "starterCode": "pairs = [(\"c1\",\"pro\"),(\"c2\",\"basic\"),(\"c3\",\"pro\"),(\"c4\",\"pro\"),(\"c5\",\"basic\")]\ncounts = {}\n# hint: get(plan, 0) seeds at zero, then +1\nfor cid, plan in pairs:\n    ...\nprint(counts)  # expect {'pro': 3, 'basic': 2}",
  "solution": "pairs = [(\"c1\",\"pro\"),(\"c2\",\"basic\"),(\"c3\",\"pro\"),(\"c4\",\"pro\"),(\"c5\",\"basic\")]\ncounts = {}\nfor cid, plan in pairs:\n    counts[plan] = counts.get(plan, 0) + 1\nprint(counts)  # {'pro': 3, 'basic': 2}",
  "keyTakeaways": [
   "dict = key->value lookups/counts; iterate pairs with `.items()`.",
   "Read a missing key safely with `d.get(key, default)` or `key in d` — bare `d[key]` raises KeyError.",
   "set = unique items + ~O(1) membership; `set(list)` dedupes but drops order.",
   "Tuples are immutable (hashable) -> usable as dict keys / set members; lists can't be.",
   "Frequency count by hand: `counts[k] = counts.get(k, 0) + 1`."
  ],
  "qa": [
   {
    "q": "When would you use a set over a list — what's the lookup complexity?",
    "a": "Use a set when you need uniqueness or fast repeated membership tests. `x in a_set` is roughly O(1) (hash lookup), while `x in a_list` is O(n) (linear scan). So deduping a customer list or checking 'have I seen this ID?' inside a loop should use a set — it turns an O(n^2) pattern into O(n). The cost is that sets are unordered and drop duplicates."
   },
   {
    "q": "How do you safely read a possibly-missing dict key two different ways?",
    "a": "Either `d.get(key, default)` — returns the default (e.g. 0 or None) instead of raising — or guard with `if key in d: d[key]`. Both avoid the `KeyError` that bare `d[key]` throws on a missing key. Use bare `d[key]` only when the key is guaranteed to exist and a missing one should be a loud failure."
   },
   {
    "q": "Why are tuples used as dict keys but lists can't be?",
    "a": "Dict keys (and set members) must be hashable, and hashability requires immutability — the hash can't change over the object's life. Tuples are immutable, so they hash to a stable value and work as keys (e.g. `{(\"NY\",\"pro\"): 12}`). Lists are mutable; if a list key could change, its hash would break the dict's lookup, so Python forbids it (`TypeError: unhashable type`)."
   },
   {
    "q": "Count item frequencies in a list using only a dict.",
    "a": "Loop and increment with a defaulted get: `counts = {}\\nfor x in items:\\n    counts[x] = counts.get(x, 0) + 1`. The `get(x, 0)` returns 0 the first time you see `x`, so the `+ 1` initializes it, and increments thereafter. This is the from-scratch version of `collections.Counter`."
   }
  ]
 },
 "py-cf-05": {
  "intro": "A comprehension is the one-liner that replaces a whole loop+append block — the single most Pythonic pattern, and the one that makes your data-prep code read like the SQL you already think in.",
  "teach": "A **list comprehension** packs three things into one line: what to keep, where it comes from, and an optional filter. The shape is `[expr for item in iterable if condition]`. Read it left-to-right as a sentence: \"give me `expr`, for each `item`, where `condition` holds.\" It's the direct translation of `result = []; for ...: result.append(...)`.\n\nThe filter is optional and goes at the *end*: `[c['id'] for c in customers if c['spend'] > mean]`. If you instead want to transform every element (not drop any), put a **ternary** up front: `['hi' if s > 500 else 'lo' for s in spend]`. Rule of thumb — `if` at the end *filters rows out*; `if/else` at the front *chooses a value per row*.\n\nThe same syntax builds dicts and sets — just swap the brackets. `{k: v*100 for k, v in d.items()}` is a **dict comp**; `{x for x in items}` is a **set comp** (auto-dedupes). For an analyst this is your daily move: derive a flag column, filter a customer list, or remap codes to labels — all in one readable line.\n\nWhen does a loop win? When the body needs multiple statements, side effects (printing, appending to several lists), or nested logic that turns the one-liner into a riddle. A comprehension you have to *decode* is worse than a plain loop. Reach for it when the transform is one clean expression; fall back to a loop when it isn't.",
  "showCode": "nums = [1, 2, 3, 4]\nprint([n * 2 for n in nums])              # map every element\nprint([n * 2 for n in nums if n % 2 == 0]) # filter, then map\nprint({n: n * 100 for n in nums})          # dict comp\nprint(['hi' if s > 500 else 'lo' for s in [200, 600]])  # ternary inside",
  "showExplain": "Line 1 doubles all four. Line 2 keeps only evens (2,4) then doubles -> [4,8]. Line 3 builds a {value: value*100} dict. Line 4 tags each spend hi/lo with an inline ternary.",
  "doPrompt": "From a `customers` list-of-dicts, build (a) `above` = ids where spend beats the mean, and (b) `tier` = a dict id->'hi'/'lo'. Hint: filter with a trailing `if` for the list; use a ternary inside a dict comp for the tiers.",
  "starterCode": "customers = [\n    {'id': 'C1', 'spend': 200},\n    {'id': 'C2', 'spend': 600},\n    {'id': 'C3', 'spend': 900},\n]\n# hint: mean first, then one comp for the list and one for the dict\nmean = sum(c['spend'] for c in customers) / len(customers)\nabove = []   # TODO: ids where spend > mean (list comp with trailing if)\ntier = {}    # TODO: id -> 'hi'/'lo' (dict comp with a ternary)\nprint(above, tier)",
  "solution": "customers = [\n    {'id': 'C1', 'spend': 200},\n    {'id': 'C2', 'spend': 600},\n    {'id': 'C3', 'spend': 900},\n]\nmean = sum(c['spend'] for c in customers) / len(customers)\nabove = [c['id'] for c in customers if c['spend'] > mean]\ntier = {c['id']: ('hi' if c['spend'] > 500 else 'lo') for c in customers}\nprint(above, tier)\n# above -> ['C2', 'C3']\n# tier  -> {'C1': 'lo', 'C2': 'hi', 'C3': 'hi'}",
  "keyTakeaways": [
   "`[expr for x in it if cond]` = loop + append + filter, in one line.",
   "Trailing `if` filters elements out; a leading `if/else` ternary picks a value per element.",
   "Swap brackets for dict `{k: v ...}` and set `{x ...}` comprehensions — sets dedupe for free.",
   "Comprehensions shine for one clean expression; use a plain loop when the body needs multiple statements or side effects.",
   "Generator expressions `(... )` are the lazy cousin — same syntax, no list built in memory."
  ],
  "qa": [
   {
    "q": "Rewrite this for-loop+append as a list comprehension: `out=[]; for c in customers: out.append(c['id'])`.",
    "a": "`out = [c['id'] for c in customers]`. The append target becomes the leading expression and the loop header moves inside the brackets. If there were an `if` guard before the append, it becomes a trailing `if` in the comp."
   },
   {
    "q": "When does a comprehension hurt readability vs a loop?",
    "a": "When the per-element work is more than one expression — multiple statements, side effects (printing, mutating several structures), or deeply nested `for`/`if` clauses. If a reader has to mentally unpack it, a named loop is clearer. Comprehensions are for clean one-expression transforms."
   },
   {
    "q": "Write a dict comprehension that inverts a {k: v} mapping.",
    "a": "`{v: k for k, v in d.items()}`. Caveat: if two keys share a value, the later one wins and you silently lose entries — inversion only round-trips when values are unique."
   },
   {
    "q": "What's the difference between a list comp and a generator expression?",
    "a": "A list comp `[...]` builds and holds the whole list in memory immediately. A generator expression `(...)` is lazy — it yields one item at a time and never materializes the full list, so it's memory-cheap for large data and great fed straight into `sum()`, `max()`, or `any()`. The trade: a generator is single-use and can't be indexed."
   }
  ]
 },
 "py-cf-06": {
  "intro": "Authoring a function from a blank cell — and nailing `return` vs `print` — is the gap most self-taught analysts name first. Fix it once and every later lesson (helpers, pipelines, the capstone) gets easier.",
  "teach": "A function packages logic behind a name: `def f(params): ... return value`. **Parameters** are the inputs you name in the header; **arguments** are the actual values you pass at the call. The body runs only when you call `f(...)`.\n\nThe make-or-break distinction: **`return` hands a value back to the caller; `print` only displays text on screen.** A function with no `return` statement silently returns `None`. So `def show(x): print(x)` *looks* like it works in a cell — but `r = show(5)` puts `None` in `r`, not `5`. The trap is that the printed `5` fools you into thinking the value came back. If you want to use the result downstream (store it, feed another function, put it in a DataFrame), you must `return` it.\n\n**`return` exits immediately.** The moment Python hits a `return`, the function stops — any code after it on that path never runs. That's why guard clauses work: `if visitors == 0: return 0` bails out before a divide-by-zero. Multiple `return`s for different branches are clean and idiomatic.\n\n**Default arguments** make a parameter optional: `def conversion_rate(conversions, visitors, as_pct=True)`. Callers can omit it (uses the default) or override it by name. One sharp edge: never use a *mutable* default like `def f(items=[])` — that single list is created once and shared across every call, so it accumulates state between calls. Use `def f(items=None): items = items or []` instead.",
  "showCode": "def double(x):\n    return x * 2          # hands a value back\n\ndef show(x):\n    print(x)              # displays only -> returns None\n\nprint(double(5))          # 10\nr = show(5)               # prints 5...\nprint(r)                  # ...but r is None (the trap)\n\ndef sign(x):\n    if x < 0:\n        return 'neg'      # returns here, skips the rest\n    return 'pos'\nprint(sign(-1), sign(3))",
  "showExplain": "double returns 10 so it's usable. show prints 5 but gives back None — proof a missing return = None. sign exits at the first matching branch, so a negative never reaches the 'pos' line.",
  "doPrompt": "From a blank cell write `conversion_rate(conversions, visitors, as_pct=True)` that returns the rate, as a percentage by default. Then prove the `as_pct=False` path returns the raw fraction. Hint: `return rate * 100 if as_pct else rate`.",
  "starterCode": "# hint: compute rate, then branch on as_pct in the return\ndef conversion_rate(conversions, visitors, as_pct=True):\n    pass  # TODO: return percent when as_pct else the raw fraction\n\nprint(conversion_rate(45, 1000))              # expect 4.5\nprint(conversion_rate(45, 1000, as_pct=False))  # expect 0.045",
  "solution": "def conversion_rate(conversions, visitors, as_pct=True):\n    rate = conversions / visitors\n    return rate * 100 if as_pct else rate\n\nprint(conversion_rate(45, 1000))               # 4.5\nprint(conversion_rate(45, 1000, as_pct=False))  # 0.045",
  "keyTakeaways": [
   "`return` sends a value back to the caller; `print` only shows it — they are not interchangeable.",
   "A function with no `return` gives back `None`; storing that result is a silent bug.",
   "`return` ends the function instantly — code after it on that path never runs (great for guard clauses).",
   "Default args make parameters optional and callable three ways: by position, by keyword, or omitted.",
   "Never default to a mutable like `items=[]`; use `items=None` then build inside, or it shares state across calls."
  ],
  "qa": [
   {
    "q": "What's the difference between return and print, and what does a function with no return give back?",
    "a": "`return` passes a value back so the caller can store or reuse it; `print` just writes to the screen and produces nothing reusable. A function with no `return` statement implicitly returns `None`, so assigning its result captures `None` even if it printed something."
   },
   {
    "q": "What happens to code after a return statement?",
    "a": "On that execution path it never runs — `return` exits the function immediately. This is why guard clauses (`if visitors == 0: return 0`) are placed first: they short-circuit before the risky code. Unreachable code after an unconditional `return` is effectively dead."
   },
   {
    "q": "Why is `def f(items=[])` a classic bug, and how do you fix it?",
    "a": "The default `[]` is created once when the function is defined and reused on every call that omits the argument, so it accumulates values across calls. Fix it with `def f(items=None): items = [] if items is None else items` — a fresh list each call."
   },
   {
    "q": "Write a function with a default argument and call it three different ways.",
    "a": "`def fee(amount, rate=0.02): return amount * rate`. Call it positionally `fee(100, 0.05)`, by keyword `fee(100, rate=0.05)`, or relying on the default `fee(100)` -> 2.0. All three are valid; the keyword form is clearest when the default's meaning isn't obvious at the call site."
   }
  ]
 },
 "py-cf-07": {
  "intro": "Variable-arity functions, scope, and the pure-vs-side-effect split are what separate code you can trust from code you have to babysit. Pure functions are the ones you can unit-test in your sleep.",
  "teach": "`*args` lets a function accept **any number of positional arguments** — inside the function it's a *tuple*. `**kwargs` collects **any number of keyword arguments** into a *dict*. So `def total(*amounts)` sums however many numbers you pass, and `def log_event(event, **details)` captures arbitrary metadata as `{'user': 'C1', 'ms': 42}`. Use them when the count genuinely varies; don't sprinkle them on everything — explicit named parameters document intent better.\n\n**Scope** is where a name lives. Variables assigned inside a function are *local* — they vanish when the function returns and can't be seen outside. If a local has the same name as a module-level (*global*) variable, the local *shadows* it; the global is untouched. The `global` keyword lets a function rebind a module-level name, but reaching for it is usually a smell — passing values in and returning them out keeps data flow visible.\n\nA **pure function** depends only on its inputs and changes nothing outside itself: same inputs always give the same output, no mutation of caller data, no I/O. `apply_discount(price, pct)` is pure — call it a thousand times, the world is identical. A **side-effect function** changes external state: `record_sale(cart, item)` appends to a list the caller still holds.\n\nWhy this matters: **lists (and dicts) are passed by reference.** When you append to a list parameter, you're mutating the *caller's* list, not a copy — the change is visible outside. That's powerful but sneaky. Pure functions are trivial to unit-test (`assert apply_discount(100, 0.2) == 80`) because there's no hidden state to set up or clean up; side-effect functions need you to construct inputs and inspect what changed. Prefer pure where you can; isolate side effects where you can't.",
  "showCode": "def total(*amounts):       # amounts is a tuple\n    return sum(amounts)\n\ndef log_event(event, **details):  # details is a dict\n    return (event, details)\n\nprint(total(10, 20, 30))                 # 60\nprint(log_event('login', user='C1', ms=42))\n\ndef apply_discount(price, pct):          # pure\n    return price * (1 - pct)\n\ndef record_sale(cart, item):             # side-effect: mutates caller's list\n    cart.append(item)\n\nc = []\nrecord_sale(c, 'A')\nprint(apply_discount(100, 0.2), c)        # 80.0 ['A']",
  "showExplain": "total sums any count via the *args tuple; log_event bundles extras into the **kwargs dict. apply_discount is pure (80.0). record_sale mutated the outer list c to ['A'] — proof lists pass by reference.",
  "doPrompt": "Write a PURE `apply_discount(price, pct)` and a SIDE-EFFECT `record_sale(cart, item)` that mutates the caller's list. Then note which you'd unit-test more easily and why. Hint: pure = same inputs -> same output, no outside mutation.",
  "starterCode": "# hint: pure returns a value and touches nothing outside; side-effect mutates cart\ndef apply_discount(price, pct):\n    pass  # TODO: return discounted price, no mutation\n\ndef record_sale(cart, item):\n    pass  # TODO: append item to cart (changes caller's list)\n\ncart = []\nrecord_sale(cart, 'A')\nprint(apply_discount(100, 0.2), cart)  # expect 80.0 ['A']",
  "solution": "def apply_discount(price, pct):\n    return price * (1 - pct)          # pure: depends only on inputs\n\ndef record_sale(cart, item):\n    cart.append(item)                 # side-effect: mutates caller's list\n\ncart = []\nrecord_sale(cart, 'A')\nprint(apply_discount(100, 0.2), cart)  # 80.0 ['A']\n# Easier to unit-test: apply_discount -> assert apply_discount(100,0.2)==80,\n# no setup/teardown. record_sale needs you to build a list and inspect the mutation.",
  "keyTakeaways": [
   "`*args` collects extra positional args as a tuple; `**kwargs` collects extra keyword args as a dict.",
   "Locals shadow globals and disappear on return; `global` rebinds module-level names but is usually a smell.",
   "Pure functions depend only on inputs and mutate nothing — same inputs, same output, every time.",
   "Lists/dicts pass by reference: appending to a list parameter changes the caller's original list.",
   "Pure functions are easiest to unit-test (just assert output); side-effect functions need setup and inspection."
  ],
  "qa": [
   {
    "q": "What do *args and **kwargs collect, and what types are they inside the function?",
    "a": "`*args` gathers any extra positional arguments into a *tuple*; `**kwargs` gathers any extra keyword arguments into a *dict*. So `f(1, 2, x=3)` with `def f(*args, **kwargs)` gives `args=(1, 2)` and `kwargs={'x': 3}`. Use them when arity truly varies."
   },
   {
    "q": "Explain local vs global scope; what does the `global` keyword do?",
    "a": "Names assigned inside a function are local and invisible outside; a same-named local shadows the global without changing it. `global x` tells the function to rebind the module-level `x` instead of creating a local. It works but hides data flow — passing values in and returning them out is clearer and more testable."
   },
   {
    "q": "What is a pure function and why is it easier to test?",
    "a": "A pure function's output depends only on its arguments and it changes nothing external (no mutation, no I/O). It's easy to test because a single assertion covers it — `assert apply_discount(100, 0.2) == 80` — with no environment to set up or reset, and it never produces flaky, order-dependent results."
   },
   {
    "q": "If you pass a list into a function and append to it, does the caller's list change? Why?",
    "a": "Yes. Python passes object references, so the parameter points at the *same* list object the caller holds; `append` mutates that shared object in place. To avoid surprising the caller, copy first (`items = list(items)`) or return a new list instead of mutating the input."
   }
  ]
 },
 "py-cf-08": {
  "intro": "Decomposition — small helpers plus one orchestrator that calls them — is the skill behind every long, readable program. It's how a churn report stops being a 100-line wall and becomes six functions you can name out loud.",
  "teach": "Composing functions means **breaking a task into small single-purpose helpers, then writing a top-level function that calls them in order.** Each helper does one thing: `parse_record` turns a raw string into a dict, `is_active` answers one yes/no question, and `summary` *orchestrates* — it loops the records and delegates the per-row work to the helpers.\n\nThe **single-responsibility** guideline: a function should do one job you can name without saying \"and.\" `parse_record` parses; it doesn't also decide activity or compute averages. When you catch yourself describing a function with \"and,\" that's the seam to split on. Small functions are easier to name, read, reuse, and — critically — test in isolation.\n\nThe orchestrator is where the *flow* lives and the helpers are where the *details* live. This separation is why you write `main()` (or `summary()`) **last**: once the helpers exist, the top-level function reads almost like English — parse the rows, keep the active ones, return the counts. A reader understands the whole program from the orchestrator without diving into every helper.\n\nThis directly attacks the \"I can only write one-off cells\" feeling. A 120-line script isn't 120 lines of cleverness — it's six 15-line functions, each boring on its own, wired together by a thin coordinator. Testing follows the same shape: unit-test each helper with its own assertions (`assert is_active({'status': 'active'})`), then test the orchestrator on a small set of records to confirm the wiring.",
  "showCode": "def clean(name):\n    return name.strip().title()              # one job: normalize\n\ndef score(row):\n    return row['logins'] * 2 + row['spend'] // 100  # one job: score a row\n\ndef summarize(rows):                          # orchestrator: delegates per row\n    return {'n': len(rows),\n            'avg_score': sum(score(r) for r in rows) / len(rows)}\n\nrows = [{'name': ' amy ', 'logins': 5, 'spend': 300},\n        {'name': 'BOB',   'logins': 2, 'spend': 150}]\nprint(clean(rows[0]['name']))   # Amy\nprint(score(rows[0]))           # 13\nprint(summarize(rows))          # {'n': 2, 'avg_score': ...}",
  "showExplain": "clean and score each do one small thing; summarize doesn't re-implement scoring — it calls score() inside a loop. That delegation is the whole pattern: details in helpers, flow in the orchestrator.",
  "doPrompt": "Given raw signup strings 'id,tenure,status', write `parse_record`, `is_active`, and a `summary(records)` that uses both and returns {active, churned, avg_tenure}. Hint: the top-level fn parses all rows, then delegates the per-row 'active?' check to is_active.",
  "starterCode": "# hint: parse_record -> dict; is_active -> bool; summary loops and delegates\ndef parse_record(r):\n    pass  # TODO: 'C1,12,active' -> {'id':'C1','tenure':12,'status':'active'}\n\ndef is_active(rec):\n    pass  # TODO: True when status == 'active'\n\ndef summary(records):\n    pass  # TODO: return {'active':.., 'churned':.., 'avg_tenure':..}\n\nraw = ['C1,12,active', 'C2,3,churned', 'C3,24,active']\nprint(summary(raw))  # expect {'active':2,'churned':1,'avg_tenure':13.0}",
  "solution": "def parse_record(r):\n    parts = r.split(',')\n    return {'id': parts[0], 'tenure': int(parts[1]), 'status': parts[2]}\n\ndef is_active(rec):\n    return rec['status'] == 'active'\n\ndef summary(records):\n    recs = [parse_record(r) for r in records]      # delegate parsing\n    active = [r for r in recs if is_active(r)]      # delegate the check\n    return {'active': len(active),\n            'churned': len(recs) - len(active),\n            'avg_tenure': sum(r['tenure'] for r in recs) / len(recs)}\n\nraw = ['C1,12,active', 'C2,3,churned', 'C3,24,active']\nprint(summary(raw))  # {'active': 2, 'churned': 1, 'avg_tenure': 13.0}",
  "keyTakeaways": [
   "Decompose a task into single-purpose helpers, then an orchestrator that calls them in order.",
   "Single responsibility: if you describe a function with 'and', split it at the 'and'.",
   "The orchestrator holds the flow; helpers hold the details — write the orchestrator last.",
   "A long program is just several short, boring functions wired together by a thin coordinator.",
   "Test helpers in isolation with assertions, then test the orchestrator on a small input to check the wiring."
  ],
  "qa": [
   {
    "q": "How do you decide where to split one big function into smaller ones?",
    "a": "Look for distinct responsibilities and repeated blocks. Each step you can name with a single verb — parse, validate, score, summarize — is a candidate helper. If a section needs its own comment to explain what it does, that comment is usually the name of the function it should become."
   },
   {
    "q": "What does 'single responsibility' mean for a function?",
    "a": "It does exactly one job and you can describe it without the word 'and.' `is_active` only answers active-or-not; it doesn't also parse or aggregate. Single-responsibility functions are easier to name, reuse across the program, and test, because each has one reason to change."
   },
   {
    "q": "Trace the call stack when summary() calls is_active() inside a loop.",
    "a": "`summary` is the bottom frame. For each record it pushes an `is_active` frame on top; `is_active` returns a bool and its frame pops off, control returns to `summary`, and the loop pushes a fresh `is_active` frame for the next record. Only one helper frame is live at a time, stacked above `summary` for its brief execution."
   },
   {
    "q": "How would you test each helper independently?",
    "a": "Write tiny assertions per helper: `assert parse_record('C1,12,active') == {'id':'C1','tenure':12,'status':'active'}` and `assert is_active({'status':'active'}) is True`. Then test the orchestrator on a small list, e.g. `assert summary(raw)['active'] == 2`. Pure helpers need no setup, so each test is one line and pinpoints the broken piece."
   }
  ]
 },
 "py-cf-09": {
  "intro": "Real data shows up as files full of typos, blanks, and surprises. Knowing how to open a file safely and shrug off the bad rows (instead of crashing on row 4,001) is what separates a script that runs once from one you can leave running.",
  "teach": "Two skills bundle here. **Reading files**: `with open(path) as f:` opens the file and *guarantees* it gets closed even if your code errors mid-loop. You then iterate the file object line by line — Python streams one line at a time, so a 10GB log never loads fully into memory. Each line is a string, so you `.strip()` the newline and `.split(\",\")` into fields.\n\n**Error handling**: `try/except` lets risky code fail without killing the program. The discipline that matters in interviews: **wrap only the line that can actually fail, and catch the specific error.** A blanket `try` around your whole loop hides real bugs (a typo'd variable name gets silently swallowed as if it were bad data).\n\nThe analyst pattern is *parse-and-skip*: loop the rows, `try` to convert the field you need (e.g. `float(parts[2])`), and on `ValueError` increment a `skipped` counter and `continue`. You end with a clean total **and** a count of how dirty your input was — which is itself a data-quality signal worth reporting.\n\nRule of thumb: catch errors you *expect* (a malformed number in a CSV) and let errors you *don't* expect (a missing file, a logic bug) crash loudly so you find them.",
  "showCode": "# In-memory text stands in for a file (Pyodide-safe)\nraw = \"id,amount\\n1,12.50\\n2,oops\\n3,8.00\\n\"\n\ntotal, skipped = 0.0, 0\nfor line in raw.strip().split(\"\\n\")[1:]:   # skip header\n    parts = line.split(\",\")\n    try:\n        total += float(parts[1])           # ONLY the risky cast is guarded\n    except ValueError:\n        skipped += 1                        # bad row -> count it, move on\n\nprint(\"total:\", round(total, 2), \"| skipped:\", skipped)",
  "showExplain": "Rows '12.50' and '8.00' sum to 20.50; the row 'oops' raises ValueError, gets caught, and bumps `skipped` to 1 — the loop never crashes.",
  "doPrompt": "Read the `txns` text (header: txn,plan,revenue), sum the `revenue` column, and skip malformed rows — returning `(total, n_skipped)`. Hint: guard ONLY `float(parts[2])`, not the whole loop body.",
  "starterCode": "txns = \"txn,plan,revenue\\nt1,pro,49.00\\nt2,basic,bad\\nt3,pro,49.00\\nt4,plus,\\n\"\n\ndef sum_revenue(text):\n    total, skipped = 0.0, 0\n    for line in text.strip().split(\"\\n\")[1:]:\n        parts = line.split(\",\")\n        # hint: try to float(parts[2]); on ValueError, skipped += 1\n        # TODO\n        pass\n    return total, skipped\n\nprint(sum_revenue(txns))   # expect (98.0, 2)",
  "solution": "txns = \"txn,plan,revenue\\nt1,pro,49.00\\nt2,basic,bad\\nt3,pro,49.00\\nt4,plus,\\n\"\n\ndef sum_revenue(text):\n    total, skipped = 0.0, 0\n    for line in text.strip().split(\"\\n\")[1:]:\n        parts = line.split(\",\")\n        try:\n            total += float(parts[2])   # only the risky cast\n        except ValueError:\n            skipped += 1               # 'bad' and '' both fail here\n    return total, skipped\n\nprint(sum_revenue(txns))   # (98.0, 2)",
  "keyTakeaways": [
   "`with open(...)` auto-closes the file even on error — always prefer it over manual open/close.",
   "Iterating a file object reads line-by-line, so huge files never blow up memory.",
   "Guard the *narrowest* failing line, not the whole loop — broad try/except hides real bugs.",
   "Catch the *specific* exception (`ValueError`), and count what you skip so dirty input is visible.",
   "Catch expected errors (bad CSV value); let unexpected ones (missing file, typo) crash loudly."
  ],
  "qa": [
   {
    "q": "Why use `with open(...)` instead of open/close manually?",
    "a": "`with` is a context manager: it closes the file automatically when the block exits, even if an exception fires mid-read. Manual `open`/`close` leaks the handle if anything between them raises — and forgetting `close()` can corrupt writes or hit OS file-limit errors in a long-running job."
   },
   {
    "q": "Difference between catching `Exception` broadly vs a specific error — which is better and why?",
    "a": "Specific is better. `except ValueError` catches only the failure you anticipated (a bad number). A bare `except Exception` also swallows typos, KeyErrors, and KeyboardInterrupt, so a real bug looks like 'just another skipped row' and you never find it. Catch narrow; let the unexpected crash."
   },
   {
    "q": "What's the difference between an error you should catch and one you should let crash?",
    "a": "Catch errors that are part of normal messy input — a malformed value in row 4,001 you can skip and keep going. Let errors that signal a broken program or environment crash: a missing file, a misspelled column, a logic bug. Crashing loudly is how you discover those; silencing them ships the bug."
   },
   {
    "q": "How do you read a file line by line without loading it all into memory?",
    "a": "Iterate the file object directly: `with open(path) as f: for line in f:`. Python yields one line at a time instead of building a giant list, so memory stays flat regardless of file size. Avoid `f.read()` or `f.readlines()` on large files — those pull everything in at once."
   }
  ]
 },
 "py-cf-10": {
  "intro": "A dict is a great loose bag of values — until you find yourself passing the same dict into five functions that all assume the same keys. That's the moment a class earns its place: bundle the data *and* the behavior that operates on it into one object.",
  "teach": "A class is a template for objects. `__init__(self, ...)` is the constructor — it runs when you call `Customer(\"C1\", 50)` and sets up the object's **attributes** (data) via `self.id`, `self.mrr`. `self` is just the current object; it's the first parameter of every method so the method can read/write that object's own data.\n\nA **method** is a function defined inside the class that acts on `self`. `Customer.ltv(self, months)` computes lifetime value from *this* customer's `mrr`. You call it as `c.ltv(12)` — Python passes `c` in as `self` automatically. `__repr__` is the 'developer-friendly string': define it and your object prints as `Customer(C1, $50)` instead of the useless `<__main__.Customer object at 0x...>`.\n\n**When to reach for a class over a dict?** When the data has *invariants and behavior*, not just values. A `Customer` always has an mrr and always knows how to compute its own LTV — the logic lives *with* the data, so you can't accidentally call `ltv` on something that lacks `mrr`. Composition is the payoff: a `Cohort` holds a *list of* `Customer` objects and computes `avg_ltv()` by looping its members and calling each one's `.ltv()`. The cohort doesn't need to know how LTV is computed — it just asks each member.\n\nUse a dict for ad-hoc, throwaway rows; use a class when the same shape + behavior recurs across your code.",
  "showCode": "class Customer:\n    def __init__(self, id, mrr):\n        self.id = id            # instance attributes\n        self.mrr = mrr\n    def ltv(self, months):      # method: uses THIS customer's mrr\n        return self.mrr * months\n    def __repr__(self):\n        return f\"Customer({self.id}, ${self.mrr})\"\n\nc = Customer(\"C1\", 50)\nprint(c)              # __repr__ -> Customer(C1, $50)\nprint(c.ltv(12))      # 600",
  "showExplain": "`Customer(\"C1\", 50)` runs `__init__`, storing id and mrr on the object; `c.ltv(12)` uses that object's own mrr (50) to return 600, and `print(c)` shows the readable `__repr__`.",
  "doPrompt": "Add a `Cohort` class that holds a list of `Customer` objects and has `.avg_ltv(months)` returning the mean LTV across members. Hint: store the list on `self.members` in `__init__`, then loop it in the method.",
  "starterCode": "class Customer:\n    def __init__(self, id, mrr):\n        self.id, self.mrr = id, mrr\n    def ltv(self, months):\n        return self.mrr * months\n\nclass Cohort:\n    def __init__(self, members):\n        # hint: save the list on self.members\n        pass\n    def avg_ltv(self, months):\n        # hint: mean of m.ltv(months) over self.members\n        # TODO\n        pass\n\nco = Cohort([Customer(\"C1\", 50), Customer(\"C2\", 70), Customer(\"C3\", 30)])\nprint(co.avg_ltv(12))   # expect 600.0",
  "solution": "class Customer:\n    def __init__(self, id, mrr):\n        self.id, self.mrr = id, mrr\n    def ltv(self, months):\n        return self.mrr * months\n\nclass Cohort:\n    def __init__(self, members):\n        self.members = members                       # store the list\n    def avg_ltv(self, months):\n        return sum(m.ltv(months) for m in self.members) / len(self.members)\n\nco = Cohort([Customer(\"C1\", 50), Customer(\"C2\", 70), Customer(\"C3\", 30)])\nprint(co.avg_ltv(12))   # (600+840+360)/3 = 600.0",
  "keyTakeaways": [
   "`self` is the current object; it's the first parameter so a method can use that object's own data.",
   "`__init__` runs at construction and sets up instance attributes via `self.x = ...`.",
   "`__repr__` gives your object a readable print form — invaluable for debugging.",
   "Reach for a class (over a dict) when data + behavior + invariants recur together.",
   "Composition: one object can hold a list of other objects and delegate work to them (`Cohort` -> each `Customer.ltv`)."
  ],
  "qa": [
   {
    "q": "What is `self` and why is it the first parameter?",
    "a": "`self` is the instance the method was called on. When you write `c.ltv(12)`, Python rewrites it as `Customer.ltv(c, 12)` and binds `c` to `self`. Making it explicit lets the method read and mutate that specific object's attributes (`self.mrr`) — it's how the method knows *which* customer it's working on."
   },
   {
    "q": "When would you reach for a class instead of a dict or a tuple?",
    "a": "When the same data shape recurs *and* has behavior or rules attached. A dict is fine for a one-off row, but if you keep writing functions that assume `row['mrr']` exists and compute things from it, a class bundles that data with its methods and guarantees the shape. Tuples are for small fixed, positional groups with no behavior."
   },
   {
    "q": "What does `__init__` do, and what's `__repr__` for?",
    "a": "`__init__` is the constructor: it runs automatically when you create an object and initializes its attributes. `__repr__` defines the object's string representation — what shows when you `print()` or inspect it. A good `__repr__` (e.g. `Customer(C1, $50)`) makes debugging far easier than the default memory-address output."
   },
   {
    "q": "Difference between an instance attribute and a method?",
    "a": "An attribute is data stored on the object (`self.mrr = 50`); a method is a function defined in the class that operates on that data (`def ltv(self, months)`). You access an attribute as `c.mrr` (no parentheses) and call a method as `c.ltv(12)` (with parentheses). Attributes are nouns; methods are verbs."
   }
  ]
 },
 "py-cf-11": {
  "intro": "On the job and in interviews you spend more time reading code than writing it — usually someone else's, usually with a bug. The skill is: trace it, find the defect, and tighten it *without* changing what it correctly does.",
  "teach": "**Debugging a wrong-number-but-no-error bug** is detective work: the program runs, the output is just wrong. You isolate by checking inputs and intermediate values — add prints, narrow to the smallest input that reproduces it, and compare what you *expect* at each step to what you *get*. Two classics to know cold:\n\n*Off-by-one*: `for i in range(len(x)): total += x[i+1]` walks past the last index and raises IndexError (or silently skips `x[0]` in the mirror version). The fix is usually to iterate values directly (`for v in x`) and avoid index arithmetic entirely.\n\n*Mutable default argument*: `def f(item, cart=[])` — the `[]` is created **once**, at definition time, and *shared across every call*. Call it twice and the second call still sees the first call's items. Fix: default to `None`, then `if cart is None: cart = []` inside.\n\n**Refactoring safely without tests**: capture the current output first (run it, save the result). Extract the repeated block into a named function. Run again and diff against the saved output — identical means your refactor preserved behavior. Repeat one small extraction at a time. The goal is the *same output* from clearer code: name things by what they do, kill duplication, keep functions single-purpose. Never refactor and 'improve the logic' in the same pass — change structure or behavior, never both at once.",
  "showCode": "# BUG 1 off-by-one: i+1 walks off the end\ndef sum_next_buggy(x):\n    total = 0\n    for i in range(len(x)):\n        total += x[i + 1]      # IndexError on the last i\n    return total\ntry:\n    sum_next_buggy([10, 20, 30])\nexcept IndexError:\n    print(\"off-by-one -> IndexError\")\n\n# BUG 2 mutable default: list shared across calls\ndef add(item, cart=[]):\n    cart.append(item); return cart\nprint(add(\"a\"), add(\"b\"))      # ['a'] ['a', 'b']  <- leaked!\n\n# FIX both: iterate values; default to None\ndef add_fixed(item, cart=None):\n    if cart is None: cart = []\n    cart.append(item); return cart\nprint(add_fixed(\"a\"), add_fixed(\"b\"))   # ['a'] ['b']",
  "showExplain": "The off-by-one raises IndexError on the final index; the mutable default leaks 'a' into the second call ('a','b'), while the None-default version correctly gives separate lists.",
  "doPrompt": "Refactor this churn snapshot into 3 named functions — `churned(rows)`, `churn_rate(rows)`, `report(rows)` — producing the SAME dict `{'n','churn_rate','avg_tenure'}`. Hint: extract the repeated 'count churned' logic first, then build `report` on top of it.",
  "starterCode": "rows = [\n    {\"id\": \"u1\", \"active\": 1, \"tenure\": 12},\n    {\"id\": \"u2\", \"active\": 0, \"tenure\": 3},\n    {\"id\": \"u3\", \"active\": 1, \"tenure\": 24},\n    {\"id\": \"u4\", \"active\": 0, \"tenure\": 1},\n]\n\n# hint: churned() returns the inactive rows; the other two reuse it\ndef churned(rows):\n    # TODO\n    pass\n\ndef churn_rate(rows):\n    # TODO use churned()\n    pass\n\ndef report(rows):\n    # TODO return {'n', 'churn_rate', 'avg_tenure'}\n    pass\n\nprint(report(rows))   # expect {'n': 4, 'churn_rate': 0.5, 'avg_tenure': 10.0}",
  "solution": "rows = [\n    {\"id\": \"u1\", \"active\": 1, \"tenure\": 12},\n    {\"id\": \"u2\", \"active\": 0, \"tenure\": 3},\n    {\"id\": \"u3\", \"active\": 1, \"tenure\": 24},\n    {\"id\": \"u4\", \"active\": 0, \"tenure\": 1},\n]\n\ndef churned(rows):\n    return [r for r in rows if r[\"active\"] == 0]\n\ndef churn_rate(rows):\n    return len(churned(rows)) / len(rows)      # reuse, no duplication\n\ndef report(rows):\n    return {\n        \"n\": len(rows),\n        \"churn_rate\": churn_rate(rows),\n        \"avg_tenure\": sum(r[\"tenure\"] for r in rows) / len(rows),\n    }\n\nprint(report(rows))   # {'n': 4, 'churn_rate': 0.5, 'avg_tenure': 10.0}",
  "keyTakeaways": [
   "For a wrong-but-no-error bug, isolate with prints and the smallest reproducing input; compare expected vs actual at each step.",
   "Off-by-one errors hide in index math (`x[i+1]`); iterating values directly avoids them.",
   "`def f(x=[])` shares one list across all calls — default to `None` and create the list inside.",
   "Refactor safely by capturing output first, extracting one block at a time, and diffing the result.",
   "Change structure OR behavior in a pass, never both — that's how you keep a refactor verifiable."
  ],
  "qa": [
   {
    "q": "Walk me through how you'd debug code that gives a wrong number but no error.",
    "a": "Reproduce it with the smallest input that still shows the wrong answer, then add prints (or a debugger) to inspect intermediate values. At each step compare what I expect to what I get — the first divergence is the bug. I also sanity-check edge cases like empty inputs and boundaries, where off-by-one and accumulation errors usually live."
   },
   {
    "q": "Spot the bug: `for i in range(len(x)): total += x[i+1]`.",
    "a": "Off-by-one: when `i` reaches the last index, `x[i+1]` is out of range and raises IndexError. If the intent is to sum all elements, drop the index math and write `for v in x: total += v`. If it's meant to sum adjacent pairs, the range must stop one early: `range(len(x)-1)`."
   },
   {
    "q": "How do you refactor safely when there are no tests?",
    "a": "Pin the current behavior first — run it and save the exact output as a reference. Then refactor in tiny steps (extract one function, rename one thing) and re-run after each, diffing against the saved output. Identical output means the change was safe. I never alter logic and structure in the same step, so any difference points to exactly one change."
   },
   {
    "q": "What's an off-by-one error and where do they usually hide?",
    "a": "It's being off by exactly one in a count or index — looping one too many/few times or reading one slot past the end. They hide at boundaries: `range(len(x))` with `x[i+1]`, slicing (`x[1:n]` vs `x[:n]`), inclusive-vs-exclusive ranges, and 'from the second element' loops. Iterating values instead of indices removes most of them."
   }
  ]
 },
 "py-cf-12": {
  "intro": "This is the proof point of the whole track: a blank file becomes a working, multi-function program. No notebook cells, no copy-paste — just clean functions you compose into a `main()` that runs end to end. This is exactly what 'can you write a structured program?' means in an interview.",
  "teach": "The capstone ingests churn data (raw CSV text, no pandas), computes churn overall and by `Contract`, flags high-risk customers, and prints a formatted report. The architecture is **small single-purpose functions plus a thin orchestrator**:\n\n- `load(text)` -> turn raw rows into a list of dicts (header zipped to each row).\n- `parse(rows)` -> coerce types: `int(tenure)`, `float(MonthlyCharges)`, a boolean `churned`.\n- `churn_rate(rows)` -> mean of the churned flags (one function, reused everywhere).\n- `by_contract(rows)` -> group rows, call `churn_rate` per group.\n- `high_risk(rows)` -> filter churned + high-charge customers.\n- `format_report(rows)` -> assemble the text block.\n- `main()` -> call them in order; written **last** because it just wires the others together.\n\nThe design principles being graded: every function under ~20 lines, each does *one* thing, and there's **no duplicated logic** — `by_contract` and the overall rate both call the *same* `churn_rate`, so a fix to the rate calculation fixes it everywhere. This is also why the program is extensible: 'add churn by payment method' is a new 3-line `by_payment` function modeled on `by_contract`, touching nothing else. Write `main()` last and you'll naturally discover what helpers you need as you go.",
  "showCode": "# Condensed capstone — inline CSV stands in for the file\nCSV = \"\"\"customerID,Contract,tenure,MonthlyCharges,Churn\n0001,Month-to-month,2,70.0,Yes\n0002,Two year,40,55.0,No\n0003,Month-to-month,1,99.0,Yes\n0004,One year,24,60.0,No\"\"\"\n\ndef load(text):\n    lines = text.strip().split(\"\\n\")\n    head = lines[0].split(\",\")\n    return [dict(zip(head, ln.split(\",\"))) for ln in lines[1:]]\n\ndef parse(rows):\n    for r in rows:\n        r[\"MonthlyCharges\"] = float(r[\"MonthlyCharges\"])\n        r[\"churned\"] = r[\"Churn\"] == \"Yes\"\n    return rows\n\ndef churn_rate(rows):\n    return sum(r[\"churned\"] for r in rows) / len(rows) if rows else 0.0\n\ndef main():\n    rows = parse(load(CSV))\n    print(f\"Overall churn: {churn_rate(rows):.1%}\")\n\nmain()   # Overall churn: 50.0%",
  "showExplain": "`load` builds row-dicts, `parse` coerces types and adds a `churned` flag, `churn_rate` averages the flags, and `main` wires them — 2 of 4 churned prints 50.0%.",
  "doPrompt": "Extend the program: add `by_contract(rows)` returning `{contract: churn_rate}` and `high_risk(rows, thresh)` returning IDs of churned customers with MonthlyCharges >= thresh, then have `main` print both. Hint: `by_contract` groups rows into a dict-of-lists, then calls the SAME `churn_rate` per group.",
  "starterCode": "CSV = \"\"\"customerID,Contract,tenure,MonthlyCharges,Churn\n0001,Month-to-month,2,70.0,Yes\n0002,Two year,40,55.0,No\n0003,Month-to-month,1,99.0,Yes\n0004,One year,24,60.0,No\n0005,Month-to-month,3,88.0,Yes\"\"\"\n\ndef load(text):\n    lines = text.strip().split(\"\\n\"); head = lines[0].split(\",\")\n    return [dict(zip(head, ln.split(\",\"))) for ln in lines[1:]]\n\ndef parse(rows):\n    for r in rows:\n        r[\"MonthlyCharges\"] = float(r[\"MonthlyCharges\"])\n        r[\"churned\"] = r[\"Churn\"] == \"Yes\"\n    return rows\n\ndef churn_rate(rows):\n    return sum(r[\"churned\"] for r in rows) / len(rows) if rows else 0.0\n\ndef by_contract(rows):\n    # hint: groups.setdefault(r['Contract'], []).append(r); then churn_rate per group\n    pass\n\ndef high_risk(rows, thresh=85.0):\n    # hint: filter churned AND MonthlyCharges >= thresh, return customerID list\n    pass\n\ndef main():\n    rows = parse(load(CSV))\n    print(f\"Overall churn: {churn_rate(rows):.1%}\")\n    print(\"By contract:\", by_contract(rows))\n    print(\"High-risk:\", high_risk(rows))\n\nmain()",
  "solution": "CSV = \"\"\"customerID,Contract,tenure,MonthlyCharges,Churn\n0001,Month-to-month,2,70.0,Yes\n0002,Two year,40,55.0,No\n0003,Month-to-month,1,99.0,Yes\n0004,One year,24,60.0,No\n0005,Month-to-month,3,88.0,Yes\"\"\"\n\ndef load(text):\n    lines = text.strip().split(\"\\n\"); head = lines[0].split(\",\")\n    return [dict(zip(head, ln.split(\",\"))) for ln in lines[1:]]\n\ndef parse(rows):\n    for r in rows:\n        r[\"MonthlyCharges\"] = float(r[\"MonthlyCharges\"])\n        r[\"churned\"] = r[\"Churn\"] == \"Yes\"\n    return rows\n\ndef churn_rate(rows):\n    return sum(r[\"churned\"] for r in rows) / len(rows) if rows else 0.0\n\ndef by_contract(rows):\n    groups = {}\n    for r in rows:\n        groups.setdefault(r[\"Contract\"], []).append(r)\n    return {k: churn_rate(v) for k, v in groups.items()}   # reuse churn_rate\n\ndef high_risk(rows, thresh=85.0):\n    return [r[\"customerID\"] for r in rows\n            if r[\"churned\"] and r[\"MonthlyCharges\"] >= thresh]\n\ndef main():\n    rows = parse(load(CSV))\n    print(f\"Overall churn: {churn_rate(rows):.1%}\")\n    print(\"By contract:\", by_contract(rows))\n    print(\"High-risk:\", high_risk(rows))\n\nmain()",
  "keyTakeaways": [
   "Decompose into small single-purpose functions (load, parse, summarize, format) and a thin `main` that orchestrates them.",
   "Write `main()` last — wiring the helpers together reveals exactly which helpers you need.",
   "Reuse one `churn_rate` everywhere; no duplicated logic means one fix corrects every caller.",
   "Keep every function under ~20 lines and doing one thing — it's what makes the program readable and testable.",
   "Good decomposition makes extension cheap: 'churn by payment method' is a new small function, not a rewrite."
  ],
  "qa": [
   {
    "q": "Walk me through the structure of a program you wrote from scratch — why those functions?",
    "a": "I split by responsibility: `load` turns raw text into row-dicts, `parse` coerces types, `churn_rate`/`by_contract`/`high_risk` compute the metrics, `format_report` builds the output, and `main` orchestrates. Each does one thing and is independently testable. `main` is just wiring, so the logic lives in small functions I can verify and reuse."
   },
   {
    "q": "How did you decide what each function should and shouldn't do?",
    "a": "Single responsibility: a function should have one reason to change. `parse` only coerces types — it doesn't compute rates; `churn_rate` only averages flags — it doesn't know about contracts. If I catch a function doing two jobs (or growing past ~20 lines), I split it. That keeps each piece small, named for what it does, and easy to test in isolation."
   },
   {
    "q": "If I asked you to add 'churn by payment method', where in your code would that go?",
    "a": "A new `by_payment(rows)` function modeled exactly on `by_contract` — group rows by PaymentMethod, then call the same `churn_rate` per group — plus one line in `main` to print it. Nothing else changes, because the metric logic is already factored into a reusable `churn_rate`. That's the payoff of decomposition: features become additions, not rewrites."
   },
   {
    "q": "How would you make this program testable?",
    "a": "Keep the functions pure where possible — they take inputs and return values rather than printing or reading globals. Then I can assert `churn_rate([...]) == 0.5` and `high_risk([...]) == ['0003']` directly. I'd isolate I/O (file reading, printing) in thin wrappers like `load` and `main` so the computation functions can be tested without touching files."
   }
  ]
 },
 "py-pd-01": {
  "intro": "Every analysis you'll ever run starts the same way: someone hands you a CSV and you have 5 minutes to figure out what's in it. A reflexive inspect sequence is the difference between confident answers and silent bugs downstream.",
  "teach": "When a DataFrame lands on your desk, run the same six moves every time before you touch it. `df.head()` shows the first rows so you can eyeball the columns. `df.shape` returns `(rows, columns)` — your size sanity check. `df.dtypes` tells you what pandas *thinks* each column is (the #1 source of later bugs). `df.info()` combines dtypes with non-null counts in one view. `df.describe()` gives count/mean/min/max for numeric columns. And `df.isna().sum()` counts missing values per column.\n\nThe trap that bites analysts on churn data: a column that *looks* numeric but loaded as `object` (string). On the Telco churn set, `TotalCharges` does exactly this — some rows hold a blank `\" \"` instead of a number, so pandas types the whole column as text and `describe()` quietly skips it. `isna().sum()` won't even flag those blanks because they're non-null strings, not NaN.\n\nThink of it like a SQL `SELECT * LIMIT 5` plus `DESCRIBE table` plus a null audit, all bundled into reflex. You're answering three questions: How big is this? What type is each column? Where are the holes?\n\nDo this *before* any filtering or grouping. Half of all \"my numbers are wrong\" tickets trace back to skipping this step.",
  "showCode": "import pandas as pd\n\n# tiny customer frame\ndf = pd.DataFrame({\n    'customer_id': [1, 2, 3, 4, 5],\n    'plan': ['pro', 'basic', 'pro', 'basic', 'pro'],\n    'monthly_charges': [70.5, 29.0, 88.2, 31.5, 99.0],\n    'churned': [0, 1, 0, 0, 1],\n})\nprint(df.shape)            # (rows, cols)\nprint(df.dtypes)           # type per column\nprint(df.isna().sum())     # nulls per column\nprint(df.describe())       # numeric summary",
  "showExplain": "`shape` prints `(5, 4)`; `dtypes` shows `plan` as object and the rest numeric; `isna().sum()` is all zeros (no nulls here); `describe()` summarizes only the numeric columns, skipping `plan`.",
  "doPrompt": "Build a 12-row customer DataFrame inline where one 'total_charges' column is stored as strings AND has one blank value, then run the inspect sequence and answer: how many rows? which columns are object vs numeric? which column hides a non-numeric value? Hint: `df['total_charges'].dtype` will read 'object' — that's your tell the column needs cleaning.",
  "starterCode": "import pandas as pd\n\n# hint: make total_charges a list of STRINGS with one '' blank so it loads as object\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'plan': ['pro', 'basic'] * 6,\n    'total_charges': ['100.5', '29.0', '', '88.2', '31.5', '99.0',\n                      '45.0', '60.0', '12.5', '', '77.7', '83.1'],  # TODO: note these are strings\n    'churned': [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0],\n})\n# TODO: run shape, dtypes, isna().sum(), describe()\n# TODO: print df['total_charges'].dtype and explain why it's object",
  "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'plan': ['pro', 'basic'] * 6,\n    'total_charges': ['100.5', '29.0', '', '88.2', '31.5', '99.0',\n                      '45.0', '60.0', '12.5', '', '77.7', '83.1'],\n    'churned': [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0],\n})\n\nprint('shape:', df.shape)          # (12, 4)\nprint('\\ndtypes:\\n', df.dtypes)    # total_charges is object\nprint('\\nnulls:\\n', df.isna().sum())  # zero — blanks are '' strings, not NaN\nprint('\\ndescribe:\\n', df.describe())  # total_charges skipped (it's text)\n\nprint('\\ntotal_charges dtype:', df['total_charges'].dtype)\n# object: the '' blanks force pandas to type the whole column as string.\n# isna() misses them because '' is a non-null string, not NaN.",
  "keyTakeaways": [
   "Reflex sequence for any new frame: head, shape, dtypes, info, describe, isna().sum().",
   "df.shape returns (rows, columns) in that order.",
   "A column that loads as object/string is the #1 hidden bug — describe() silently skips it.",
   "isna().sum() counts NaN per column, but it will NOT catch blank '' strings — those need pd.to_numeric coercion to expose.",
   "Inspect before you filter or group; most wrong-number bugs start with a skipped inspect."
  ],
  "qa": [
   {
    "q": "What's your first move when handed an unfamiliar dataset?",
    "a": "Run the inspect sequence before anything else: head() to eyeball columns, shape for size, dtypes/info to check types and non-null counts, describe() for numeric ranges, and isna().sum() for missing values. The goal is to answer how big, what types, and where the holes are — and to catch columns that loaded as the wrong dtype before they corrupt downstream work."
   },
   {
    "q": "Difference between df.describe() and df.info()?",
    "a": "info() is structural: it lists every column with its dtype and non-null count, plus memory usage — your type-and-completeness audit. describe() is statistical: count, mean, std, min, quartiles, max for numeric columns only (by default it skips object columns). Use info() to find type/null problems, describe() to understand value distributions."
   },
   {
    "q": "How do you find which columns have missing values and how many?",
    "a": "df.isna().sum() returns a per-column count of NaN. Sort it with .sort_values(ascending=False) to see the worst offenders first. Caveat: it only counts true NaN — blank strings like '' or sentinel values like 'unknown' won't show up until you coerce the column with pd.to_numeric(..., errors='coerce')."
   },
   {
    "q": "What does df.shape return and in what order?",
    "a": "A tuple of (number_of_rows, number_of_columns), rows first. So df.shape[0] is your row count and df.shape[1] is your column count. It's the fast sanity check after a load, filter, or merge to confirm you have the volume you expect."
   },
   {
    "q": "Why might a numeric-looking column show up as object dtype?",
    "a": "Because at least one value isn't parseable as a number — commonly a blank string, a stray currency symbol, or a 'N/A' text token. Pandas types a column by its least-common-denominator, so one bad cell makes the whole column text. On Telco churn, TotalCharges does this via blank spaces, which is why it needs pd.to_numeric(errors='coerce') before any math."
   }
  ]
 },
 "py-pd-02": {
  "intro": "You already write SQL WHERE clauses in your sleep. Boolean masking is the exact same idea in pandas — but the syntax has two gotchas that trip up every SQL-fluent analyst on day one.",
  "teach": "A boolean mask is a Series of True/False, one per row. Pass it inside `df[...]` and you keep only the True rows — that's your WHERE clause. `df[df['churned'] == 1]` is `WHERE churned = 1`.\n\nTwo gotchas that don't exist in SQL: (1) Combine conditions with `&` (and), `|` (or), `~` (not) — NOT the Python keywords `and`/`or`, which throw an error on Series. (2) Every condition needs its own parentheses because `&` binds tighter than `==`. So `df[(df['plan']=='pro') & (df['logins']>30)]` — wrap each side. Forget the parens and you get a cryptic error or wrong rows.\n\nColumn selection: `df['col']` returns one column as a Series; `df[['a','b']]` with double brackets returns a two-column DataFrame. The inner `['a','b']` is just a Python list of column names — that's why it's doubled.\n\nFor an `IN (...)` list, use `.isin()`: `df[df['plan'].isin(['pro','enterprise'])]` mirrors SQL's `WHERE plan IN ('pro','enterprise')`. Combine masks freely — they're the building blocks of every filter you'll write.",
  "showCode": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': [1, 2, 3, 4, 5],\n    'plan': ['pro', 'basic', 'pro', 'pro', 'basic'],\n    'monthly_charges': [75, 30, 90, 65, 40],\n    'churned': [0, 1, 1, 0, 1],\n})\n\n# one condition\nprint(df[df['churned'] == 1])\n\n# two conditions: each in its own parens, use &\nprint(df[(df['plan'] == 'pro') & (df['monthly_charges'] > 70)])",
  "showExplain": "First filter returns the 3 churned rows. Second returns only pro customers paying over 70 (ids 1 and 3) — the `&` AND-combines the two masks, and the parentheses keep `==` and `>` evaluating before the `&`.",
  "doPrompt": "On a 12-row customer frame, get month-to-month customers (contract == 'monthly') with monthly_charges > 70 who churned (churned == 1), then print how many there are. Hint: build the mask as `(a) & (b) & (c)` with each condition parenthesized, then use len() or .shape[0] to count.",
  "starterCode": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'contract': ['monthly', 'annual', 'monthly', 'monthly', 'annual', 'monthly',\n                 'monthly', 'annual', 'monthly', 'monthly', 'annual', 'monthly'],\n    'monthly_charges': [75, 60, 85, 40, 95, 72, 68, 50, 99, 78, 30, 88],\n    'churned': [1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0],\n})\n\n# hint: each condition in its own parens, combine with &\n# TODO: build the mask for monthly + charges>70 + churned\n# TODO: filter and count with len() or .shape[0]",
  "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'contract': ['monthly', 'annual', 'monthly', 'monthly', 'annual', 'monthly',\n                 'monthly', 'annual', 'monthly', 'monthly', 'annual', 'monthly'],\n    'monthly_charges': [75, 60, 85, 40, 95, 72, 68, 50, 99, 78, 30, 88],\n    'churned': [1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0],\n})\n\nmask = (df['contract'] == 'monthly') & (df['monthly_charges'] > 70) & (df['churned'] == 1)\nhigh_risk = df[mask]\nprint(high_risk)\nprint('count:', high_risk.shape[0])   # or len(high_risk)\n# ids 1, 3, 6, 9, 10 -> 5 customers",
  "keyTakeaways": [
   "A boolean mask is a True/False Series; df[mask] keeps the True rows — pandas' WHERE clause.",
   "Use & | ~ (not and/or/not) to combine masks, and wrap every condition in its own parentheses.",
   "df['col'] returns a Series; df[['a','b']] (double brackets) returns a DataFrame — inner brackets are a list of column names.",
   "Use .isin([...]) for SQL's IN (...) membership filtering.",
   "Count filtered rows with len(df[mask]) or df[mask].shape[0]."
  ],
  "qa": [
   {
    "q": "Translate `WHERE plan='pro' AND logins>30` into pandas.",
    "a": "df[(df['plan'] == 'pro') & (df['logins'] > 30)]. Each condition is parenthesized, the two masks are combined with &, and the whole boolean Series goes inside df[...]. That returns the subset of rows where both are True — the exact analog of the SQL WHERE."
   },
   {
    "q": "Why `&` and parentheses instead of `and` in a pandas filter?",
    "a": "The keyword `and` evaluates the truthiness of whole objects and raises 'truth value of a Series is ambiguous' on a column of many values. `&` is the element-wise operator that ANDs the masks row by row. The parentheses are required because `&` has higher precedence than the comparison operators, so without them pandas tries to evaluate, e.g., 30 & df['plan'] first and errors out."
   },
   {
    "q": "How do you select multiple columns and why does df[['a','b']] use double brackets?",
    "a": "The inner brackets ['a','b'] are an ordinary Python list of column names; the outer brackets are the DataFrame indexer. So you're passing one argument — a list — which tells pandas to return those columns as a new DataFrame. A single string df['a'] returns one column as a Series instead."
   },
   {
    "q": "Filter rows where a column is in a list of values (pandas isin).",
    "a": "df[df['plan'].isin(['pro', 'enterprise'])] keeps rows whose plan is either value — the equivalent of SQL's WHERE plan IN ('pro','enterprise'). Negate it with ~ for NOT IN: df[~df['plan'].isin([...])]. isin is cleaner and faster than chaining multiple == ... | == ... conditions."
   }
  ]
 },
 "py-pd-03": {
  "intro": "Raw columns rarely answer the business question directly — you engineer the ones that do. Creating features (ratios, flags, buckets) is the single most repeated move in an analyst's day, and it's what turns a model from mediocre to useful.",
  "teach": "Three feature-creation moves cover most needs.\n\n(1) Arithmetic columns are vectorized — operate on whole columns at once: `df['spend_per_login'] = df['spend'] / df['logins']`. No loop, and it's far faster than `.apply()`. Reach for `.apply()` only when the logic genuinely can't be expressed with column math (e.g., calling a custom multi-step function per row).\n\n(2) Binary flags from a condition: `df['is_high_value'] = (df['charges'] > 80).astype(int)`. The comparison gives a boolean Series; `.astype(int)` turns True/False into 1/0. For a two-way pick between non-binary values, use `np.where(cond, a, b)` — 'if cond then a else b', vectorized: `np.where(df['churned']==1, 'lost', 'active')`.\n\n(3) Conditional buckets from a continuous column: `pd.cut(df['tenure'], bins=[0,12,36,100], labels=['new','mid','loyal'])`. `bins` are the cut edges, `labels` name each interval. This is how you turn raw tenure into segments a stakeholder understands.\n\nVectorized math vs `.apply()` is a common interview probe: vectorized runs in compiled C over the whole array; `.apply()` calls your Python function row by row and is typically 10-100x slower. Default to vectorized; use `.apply()` as the escape hatch.",
  "showCode": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    'tenure': [2, 18, 45, 60, 9],\n    'monthly_charges': [70, 30, 95, 88, 40],\n    'churned': [1, 0, 0, 1, 1],\n})\n\ndf['is_high_value'] = (df['monthly_charges'] > 80).astype(int)   # binary flag\ndf['status'] = np.where(df['churned'] == 1, 'lost', 'active')     # two-way pick\ndf['tenure_bucket'] = pd.cut(df['tenure'], bins=[0, 12, 36, 100],\n                             labels=['0-12', '13-36', '37+'])     # buckets\nprint(df)",
  "showExplain": "Three new columns appear: is_high_value is 1 only where charges exceed 80, status maps churned to 'lost'/'active', and tenure_bucket sorts each tenure into its labeled band (e.g., 2 -> '0-12', 45 -> '37+').",
  "doPrompt": "On a 12-row Telco-style frame with tenure, monthly_charges, and total_charges, add three features: `tenure_bucket` (bins 0-12 / 13-36 / 37+), an `is_high_value` flag (1 when monthly_charges > 80, else 0), and `charges_per_month_of_tenure` = total_charges / tenure. Hint: use pd.cut for the bucket and plain column division for the ratio; guard divide-by-zero if any tenure could be 0.",
  "starterCode": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'tenure': [1, 14, 40, 5, 60, 24, 8, 36, 50, 3, 19, 45],\n    'monthly_charges': [85, 30, 95, 70, 88, 45, 99, 60, 78, 90, 33, 82],\n    'total_charges': [85, 420, 3800, 350, 5280, 1080, 792, 2160, 3900, 270, 627, 3690],\n})\n\n# TODO: tenure_bucket via pd.cut(bins=[0,12,36,100], labels=['0-12','13-36','37+'])\n# TODO: is_high_value flag with (cond).astype(int)\n# TODO: charges_per_month_of_tenure = total_charges / tenure\nprint(df)",
  "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'tenure': [1, 14, 40, 5, 60, 24, 8, 36, 50, 3, 19, 45],\n    'monthly_charges': [85, 30, 95, 70, 88, 45, 99, 60, 78, 90, 33, 82],\n    'total_charges': [85, 420, 3800, 350, 5280, 1080, 792, 2160, 3900, 270, 627, 3690],\n})\n\ndf['tenure_bucket'] = pd.cut(df['tenure'], bins=[0, 12, 36, 100],\n                             labels=['0-12', '13-36', '37+'])\ndf['is_high_value'] = (df['monthly_charges'] > 80).astype(int)\n# guard divide-by-zero: tenure is >=1 here, but use replace(0, np.nan) to be safe\ndf['charges_per_month_of_tenure'] = df['total_charges'] / df['tenure'].replace(0, np.nan)\nprint(df)",
  "keyTakeaways": [
   "Arithmetic on whole columns is vectorized and fast — prefer it over .apply().",
   "Binary flag pattern: (condition).astype(int) turns True/False into 1/0.",
   "np.where(cond, a, b) is a vectorized if/else for a two-way pick between values.",
   "pd.cut(col, bins=[...], labels=[...]) buckets a continuous column into labeled bands.",
   "Use .apply() only when the logic can't be vectorized; it runs your function row by row and is much slower."
  ],
  "qa": [
   {
    "q": "When do you use .apply() vs vectorized arithmetic — which is faster?",
    "a": "Vectorized arithmetic (df['a'] / df['b'], comparisons, np.where) runs in compiled C across the whole array and is typically 10-100x faster, so it's the default. .apply() calls your Python function once per row, which is slow but flexible — reserve it for logic that genuinely can't be expressed as column operations, like a multi-branch custom function or row-wise lookups."
   },
   {
    "q": "How do you create a binary flag column from a condition?",
    "a": "Write the condition to get a boolean Series, then cast to int: df['flag'] = (df['charges'] > 80).astype(int). True becomes 1, False becomes 0. This is the standard way to make a 0/1 target or feature — and a 0/1 flag is handy because its mean equals the rate of the condition across the rows."
   },
   {
    "q": "Bin a continuous column into 3 labeled buckets.",
    "a": "df['bucket'] = pd.cut(df['tenure'], bins=[0,12,36,100], labels=['0-12','13-36','37+']). The bins list gives the cut edges (4 edges make 3 intervals) and labels names each interval. By default the intervals are right-inclusive, so 12 falls in '0-12' and 13 starts '13-36'. Use pd.qcut instead if you want equal-sized quantile buckets rather than fixed edges."
   },
   {
    "q": "What does np.where(cond, a, b) do?",
    "a": "It's a vectorized if/else: for each element, return a where cond is True and b where it's False. np.where(df['churned']==1, 'lost', 'active') builds a status column in one pass over the array — much faster than an .apply() with an if statement, and cleaner for a simple two-way choice."
   }
  ]
 },
 "py-pd-04": {
  "intro": "GROUP BY is probably your most-used SQL pattern, and pandas' groupby is the direct translation — but the named-aggregation syntax is where it gets powerful. Master this and you can compute churn rate by any cut in one line.",
  "teach": "`df.groupby('segment')` splits rows into groups; chaining an aggregation collapses each group to one row. `df.groupby('segment')['spend'].mean()` is `SELECT segment, AVG(spend) FROM t GROUP BY segment`.\n\nFor multiple named metrics in one pass, use `.agg()` with keyword arguments — this is the modern, readable form:\n```\ndf.groupby('contract').agg(\n    churn_rate=('churn_flag', 'mean'),\n    n=('customer_id', 'count'),\n)\n```\nEach output column is `new_name=(source_column, function)`. The result has clean, self-documenting column names instead of the messy multi-index you get from older syntax.\n\nThe rate trick: to get a churn *rate* per group, first make a 0/1 flag (`df['churn_flag'] = (df['Churn']=='Yes').astype(int)`), then take its `mean()`. The mean of a 0/1 column is exactly the proportion of 1s — so mean of churn_flag = churn rate. This is the single most useful pattern for customer analytics.\n\nYou can group by multiple keys too: `df.groupby(['contract','internet_service'])` gives a row per combination — the equivalent of `GROUP BY contract, internet_service`. When you'd rather see one dimension as rows and another as columns, that's `pivot_table` (next lesson); `groupby` keeps everything in long form.",
  "showCode": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': range(1, 9),\n    'contract': ['monthly','monthly','annual','annual','monthly','annual','monthly','annual'],\n    'Churn': ['Yes','No','No','No','Yes','No','Yes','No'],\n})\n\ndf['churn_flag'] = (df['Churn'] == 'Yes').astype(int)   # 0/1 so mean = rate\n\nout = df.groupby('contract').agg(\n    churn_rate=('churn_flag', 'mean'),\n    n=('customer_id', 'count'),\n)\nprint(out)",
  "showExplain": "One row per contract type: monthly shows churn_rate 0.75 (3 of 4 churned) with n=4, annual shows 0.0 with n=4. Because churn_flag is 0/1, its mean reads directly as the churn rate.",
  "doPrompt": "On a 12-row Telco-style frame with contract, internet_service, Churn ('Yes'/'No'), and customer_id, compute churn rate AND customer count two ways: grouped by contract, and grouped by internet_service. Hint: make a 0/1 Churn_flag first, then .agg(churn_rate=('Churn_flag','mean'), n=('customer_id','count')).",
  "starterCode": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'contract': ['monthly','annual','monthly','monthly','annual','monthly',\n                 'annual','monthly','annual','monthly','monthly','annual'],\n    'internet_service': ['fiber','dsl','fiber','none','dsl','fiber',\n                         'dsl','none','fiber','fiber','dsl','none'],\n    'Churn': ['Yes','No','Yes','No','No','Yes','No','No','Yes','Yes','No','No'],\n})\n\n# TODO: make a 0/1 Churn_flag from Churn == 'Yes'\n# TODO: groupby contract -> churn_rate + n\n# TODO: groupby internet_service -> churn_rate + n",
  "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customer_id': list(range(1, 13)),\n    'contract': ['monthly','annual','monthly','monthly','annual','monthly',\n                 'annual','monthly','annual','monthly','monthly','annual'],\n    'internet_service': ['fiber','dsl','fiber','none','dsl','fiber',\n                         'dsl','none','fiber','fiber','dsl','none'],\n    'Churn': ['Yes','No','Yes','No','No','Yes','No','No','Yes','Yes','No','No'],\n})\n\ndf['Churn_flag'] = (df['Churn'] == 'Yes').astype(int)\n\nby_contract = df.groupby('contract').agg(\n    churn_rate=('Churn_flag', 'mean'),\n    n=('customer_id', 'count'),\n)\nby_internet = df.groupby('internet_service').agg(\n    churn_rate=('Churn_flag', 'mean'),\n    n=('customer_id', 'count'),\n)\nprint('By contract:\\n', by_contract)\nprint('\\nBy internet service:\\n', by_internet)",
  "keyTakeaways": [
   "df.groupby(key)['col'].agg(...) is pandas' GROUP BY; the key becomes the index of the result.",
   "Named aggregation .agg(new=('col','func'), ...) produces clean column names in one pass.",
   "Rate trick: make a 0/1 flag, then mean() of it equals the proportion — churn_flag.mean() = churn rate.",
   "Group by a list of keys for multi-dimensional GROUP BY (a row per combination).",
   "groupby keeps results long; reach for pivot_table when you want one dimension across columns."
  ],
  "qa": [
   {
    "q": "Write the pandas equivalent of `SELECT seg, AVG(x), COUNT(*) GROUP BY seg`.",
    "a": "df.groupby('seg').agg(avg_x=('x','mean'), n=('seg','count')). groupby('seg') splits rows by segment; .agg with named outputs computes the mean of x and a row count per group. The segment becomes the index — add .reset_index() if you want it back as a regular column for export."
   },
   {
    "q": "How do you produce multiple named aggregations in one groupby?",
    "a": "Use the keyword form of .agg(): each argument is new_name=(source_column, function), e.g. .agg(churn_rate=('flag','mean'), n=('id','count'), avg_charge=('charges','mean')). It runs all aggregations in a single pass and gives you flat, self-documenting column names instead of the multi-index you get from passing a dict or list."
   },
   {
    "q": "How do you compute a rate (mean of a 0/1 flag) per group?",
    "a": "First encode the event as a 0/1 column: df['flag'] = (df['Churn']=='Yes').astype(int). Then group and take the mean: df.groupby('contract')['flag'].mean(). Because the column is only 0s and 1s, its average is the fraction of 1s — i.e., the churn rate for that group. It's the cleanest way to get conversion, churn, or response rates by segment."
   },
   {
    "q": "groupby vs pivot_table — when each?",
    "a": "Use groupby when you want results in long form, one row per group (or per combination of grouping keys), which is ideal for further filtering or plotting. Use pivot_table when you want a cross-tab: one dimension down the rows and another across the columns, like churn rate with contract as rows and internet_service as columns. pivot_table is essentially a groupby on two keys followed by an unstack, with an aggfunc you choose (mean, sum, count)."
   }
  ]
 },
 "py-pd-05": {
  "intro": "Real data arrives broken: numbers stored as text, blanks hiding as empty strings, the same customer logged twice. Cleaning isn't busywork — every metric you report downstream is only as trustworthy as this step.",
  "teach": "Three messes show up in almost every dataset, and each has a judgment call attached. First, **wrong types**: a charges column loaded as `object` (string) because a few rows had blanks. `pd.to_numeric(col, errors='coerce')` turns anything unparseable into `NaN` so the column becomes truly numeric. Always diagnose with `df.dtypes` first — an `object` dtype on something that should be a number is the tell.\n\nSecond, **missing values**: `fillna` vs `dropna` is a business decision, not a syntax one. Filling a churn-charges blank with `0` *lies* — it says the customer paid nothing, dragging your average revenue down. For brand-new customers whose `TotalCharges` is blank because they just signed up, a small fill or a drop may both be defensible; state your reasoning. Use `df.dropna(subset=['col'])` to drop only when a specific column is null, not the whole row blindly.\n\nThird, **duplicates**: `df.drop_duplicates(subset=['customerID'])` enforces one row per key. Before trusting any per-customer count, confirm `df['customerID'].duplicated().sum() == 0`. A silent fan-out (e.g. from an earlier join) will inflate your churn denominator and quietly corrupt the rate.",
  "showCode": "import pandas as pd, numpy as np\n\ndf = pd.DataFrame({\n    'customer_id': ['C1','C2','C3','C3'],   # C3 duplicated\n    'total_charges': ['120.5', '', '80.0', '80.0'],  # blank string + text numbers\n    'churn': [1, 0, 1, 1],\n})\nprint('dtype before:', df['total_charges'].dtype)        # object\ndf['total_charges'] = pd.to_numeric(df['total_charges'], errors='coerce')\nprint('dtype after :', df['total_charges'].dtype)         # float64\nprint('nulls       :', df['total_charges'].isna().sum())  # 1 (the blank)\ndf = df.drop_duplicates(subset=['customer_id'])\nprint('rows after dedupe:', len(df))                       # 3",
  "showExplain": "`errors='coerce'` flipped the blank string into `NaN` and made the column numeric; `drop_duplicates(subset=...)` collapsed the repeated C3 from 4 rows to 3 — exactly the two fixes you do before any aggregation.",
  "doPrompt": "Clean a small Telco-style frame: coerce `TotalCharges` to numeric, decide fill-vs-drop for the resulting NaNs and justify it in a comment, then confirm `customerID` has no duplicates. Hint: `pd.to_numeric(df['TotalCharges'], errors='coerce')` turns bad strings into NaN.",
  "starterCode": "import pandas as pd, numpy as np\n\ndf = pd.DataFrame({\n    'customerID':   ['A1','A2','A3','A4','A4'],\n    'tenure':       [1, 24, 0, 36, 36],\n    'TotalCharges': ['29.85', '1840.75', ' ', '2625.00', '2625.00'],  # blank = brand-new\n    'Churn':        ['No','No','No','Yes','Yes'],\n})\n\n# 1) coerce TotalCharges to numeric (blanks -> NaN)\n# TODO\n\n# 2) decide fill vs drop for the NaN — justify in a comment, then apply\n# TODO\n\n# 3) confirm no duplicate customerID\n# TODO\nprint(df)",
  "solution": "import pandas as pd, numpy as np\n\ndf = pd.DataFrame({\n    'customerID':   ['A1','A2','A3','A4','A4'],\n    'tenure':       [1, 24, 0, 36, 36],\n    'TotalCharges': ['29.85', '1840.75', ' ', '2625.00', '2625.00'],\n    'Churn':        ['No','No','No','Yes','Yes'],\n})\n\n# 1) coerce: blank string -> NaN, column becomes float\ndf['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')\n\n# 2) The NaN row has tenure==0 (brand-new, no billing cycle yet).\n#    fillna(0) is honest HERE because they truly haven't been charged.\n#    For an established customer a 0 would distort revenue, so drop instead.\ndf['TotalCharges'] = df['TotalCharges'].fillna(0)\n\n# 3) dedupe on the key and verify\ndf = df.drop_duplicates(subset=['customerID'])\nassert df['customerID'].duplicated().sum() == 0\nprint(df)\nprint('rows:', len(df), '| nulls:', df['TotalCharges'].isna().sum())",
  "keyTakeaways": [
   "`pd.to_numeric(col, errors='coerce')` is the standard fix for a numeric column stuck as `object` — bad values become `NaN`.",
   "fillna vs dropna is a business decision: `fillna(0)` on charges can lie; justify the choice from what the missingness *means*.",
   "Drop nulls surgically with `dropna(subset=['col'])`, not a blanket `dropna()` that nukes unrelated rows.",
   "Deduplicate on the key with `drop_duplicates(subset=['id'])` and verify with `.duplicated().sum() == 0` before any per-customer metric.",
   "Always diagnose types first (`df.dtypes`) — an unexpected `object` dtype is the clue that values are dirty."
  ],
  "qa": [
   {
    "q": "When do you fill missing values vs drop the rows?",
    "a": "Fill when the missingness has a known, honest replacement (e.g. a brand-new customer's TotalCharges is effectively 0 because no billing cycle has run) or when dropping would lose too much data. Drop when the value is genuinely unknown and a guess would bias the metric, or when the rows are a tiny fraction. The rule of thumb: never fill a value that changes the meaning of a downstream aggregate — a fabricated $0 charge silently lowers average revenue."
   },
   {
    "q": "A numeric column loaded as object/string — how do you diagnose and fix it?",
    "a": "Diagnose with `df.dtypes` or `df.info()` — seeing `object` on something that should be numeric is the flag. Often a few blank or junk strings forced the whole column to text. Fix with `pd.to_numeric(df['col'], errors='coerce')`, which converts good values and turns the unparseable ones into `NaN` so you can then decide fill vs drop."
   },
   {
    "q": "How do you find and remove duplicate records on a key column?",
    "a": "Find with `df['key'].duplicated().sum()` to count, or `df[df.duplicated(subset=['key'], keep=False)]` to inspect them. Remove with `df.drop_duplicates(subset=['key'])`, which keeps the first occurrence by default. Always re-check `.duplicated().sum() == 0` afterward, because duplicates inflate counts and corrupt rates."
   },
   {
    "q": "What's the risk of fillna(0) on a charges column?",
    "a": "It treats 'we don't know what they paid' as 'they paid nothing,' which drags down averages, totals, and any revenue-based segmentation. A churned high-value customer with a missing charge would look like a $0 customer. Only fill 0 when 0 is the true value (e.g. a never-billed new signup); otherwise drop the row or impute with a sensible statistic like the median."
   }
  ]
 },
 "py-pd-06": {
  "intro": "Your data almost never lives in one table — demographics here, billing there — and stakeholders want it sliced two ways at once. Merge and pivot are the plumbing that turns scattered tables into a single answer.",
  "teach": "`pd.merge(left, right, on='key', how=...)` is pandas' JOIN. The `how=` controls which rows survive: `inner` keeps only matching keys, `left` keeps every left row (filling unmatched right columns with `NaN`), `outer` keeps everything. If you know SQL, this maps one-to-one to INNER/LEFT/FULL JOIN — same semantics, same gotchas.\n\nThe silent killer is **fan-out**: if the right table has duplicate keys, a `left` merge multiplies your left rows instead of just enriching them, inflating every count downstream. Defend against it by checking `len(df)` before and after the merge — if the row count grew unexpectedly, you have a one-to-many you didn't intend. De-dupe the right side's key or aggregate it first.\n\n`pivot_table(index=, columns=, values=, aggfunc=)` reshapes long → wide and is perfect for a two-dimensional summary. To get churn rate by Contract × InternetService, make a 0/1 `Churn_flag` first so `aggfunc='mean'` *is* the rate. Pivot is the report-shaped cousin of `groupby` — same aggregation engine, but laid out as a grid you can hand to a stakeholder.",
  "showCode": "import pandas as pd\n\ndemo = pd.DataFrame({'id':[1,2,3], 'contract':['Month','Year','Month']})\nbill = pd.DataFrame({'id':[1,2,3], 'charges':[70,55,90], 'churn':[1,0,1]})\n\nm = demo.merge(bill, on='id', how='left')   # enrich demo with billing\nprint('rows before/after:', len(demo), len(m))   # 3 3  -> no fan-out\n\npv = m.pivot_table(index='contract', values='churn', aggfunc='mean')\nprint(pv)   # churn RATE per contract (mean of 0/1 flag)",
  "showExplain": "The `how='left'` merge kept all 3 demo rows and glued on charges/churn; the row count is unchanged, confirming no fan-out. The pivot then collapses the 0/1 `churn` flag into a per-contract rate.",
  "doPrompt": "Split a Telco-style frame into a demographics frame and a billing frame, merge them back with `how='left'`, verify the row count didn't change, then pivot churn rate by Contract x InternetService. Hint: `how='left'` keeps all left rows; check row count before/after to catch fan-out.",
  "starterCode": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customerID':     ['A','B','C','D','E','F'],\n    'Contract':       ['Month','Year','Month','Year','Month','Year'],\n    'InternetService':['Fiber','DSL','DSL','Fiber','Fiber','DSL'],\n    'MonthlyCharges': [80, 50, 45, 95, 70, 55],\n    'Churn':          ['Yes','No','No','Yes','Yes','No'],\n})\ndf['Churn_flag'] = (df['Churn'] == 'Yes').astype(int)\n\n# 1) split into demographics (ID, Contract, InternetService) and billing (ID, MonthlyCharges, Churn_flag)\n# TODO\n\n# 2) merge back how='left' and check row count before/after\n# TODO\n\n# 3) pivot churn rate by Contract x InternetService\n# TODO",
  "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'customerID':     ['A','B','C','D','E','F'],\n    'Contract':       ['Month','Year','Month','Year','Month','Year'],\n    'InternetService':['Fiber','DSL','DSL','Fiber','Fiber','DSL'],\n    'MonthlyCharges': [80, 50, 45, 95, 70, 55],\n    'Churn':          ['Yes','No','No','Yes','Yes','No'],\n})\ndf['Churn_flag'] = (df['Churn'] == 'Yes').astype(int)\n\n# 1) split\ndemo = df[['customerID','Contract','InternetService']]\nbill = df[['customerID','MonthlyCharges','Churn_flag']]\n\n# 2) merge back, guard against fan-out\nmerged = demo.merge(bill, on='customerID', how='left')\nprint('rows before/after:', len(demo), len(merged))\nassert len(merged) == len(demo)   # no fan-out\n\n# 3) pivot: churn rate grid\npv = merged.pivot_table(index='Contract', columns='InternetService',\n                        values='Churn_flag', aggfunc='mean')\nprint(pv.round(2))",
  "keyTakeaways": [
   "`how=` sets join semantics: inner = matches only, left = all left rows, outer = everything — identical to SQL JOIN types.",
   "Fan-out (duplicate keys on the right) multiplies rows; always compare `len(df)` before and after a merge to catch it.",
   "Make a 0/1 flag so `aggfunc='mean'` in a pivot returns a rate directly.",
   "`pivot_table(index=, columns=, values=, aggfunc=)` is the two-dimensional, report-shaped version of `groupby`.",
   "Use `merge` to combine columns across tables on a key; use `concat` to stack rows or columns by position."
  ],
  "qa": [
   {
    "q": "Explain inner vs left vs outer join with a row-count example.",
    "a": "Say left has 100 customers and right (orders) matches only 80. Inner returns 80 (matches only). Left returns 100 — all left rows, with NaN order columns for the 20 unmatched. Outer returns everyone from both sides, NaN-filling wherever a side had no match. Pick left when you want to enrich a primary table without losing any of its rows."
   },
   {
    "q": "How do you detect an accidental fan-out (duplicated rows) after a merge?",
    "a": "Compare row counts: `len(result)` should equal `len(left)` for a left merge against a unique key. If it grew, the right table had duplicate keys causing a one-to-many. Confirm with `right['key'].duplicated().sum()`; fix by de-duping or pre-aggregating the right side before merging."
   },
   {
    "q": "Reshape long->wide with pivot_table; how do you choose the aggfunc?",
    "a": "`pivot_table(index='Contract', columns='InternetService', values='Churn_flag', aggfunc='mean')`. Choose aggfunc by the question: `mean` for a rate or average, `sum` for totals, `count` for volume, `size` for raw cell counts. Pivot also handles duplicate index/column combos gracefully by aggregating them — that's the difference from `pivot`, which errors on duplicates."
   },
   {
    "q": "When would you use merge vs concat?",
    "a": "Use `merge` to combine tables by matching a key — adding columns from another table (a JOIN). Use `concat` to stack data by position — appending more rows of the same schema (e.g. January + February files) or gluing columns side by side without a key. Merge aligns on values; concat aligns on the index/axis."
   }
  ]
 },
 "py-pd-07": {
  "intro": "A table of churn rates rarely moves a stakeholder — one well-labeled figure does. And once you've built that figure, wrapping it in a function means you can regenerate it on next month's data in one line.",
  "teach": "The matplotlib pattern is always the same four moves: **create** the figure/axes, **plot** onto an axis, **label** (title, axis labels), **show**. For multiple related charts use `fig, axes = plt.subplots(2, 2)` and address each panel by position: `axes[0,0]`, `axes[0,1]`, etc. Keeping each chart on its own axis is what lets four stories live in one figure.\n\nChoose the chart for the message. A **bar** compares a metric across categories (churn rate by Contract). A **histogram** shows a distribution and is the right pick when you want to show *shape* — e.g. tenure split by churned vs retained reveals that churners cluster at low tenure, which a bar of averages would hide. A **scatter** shows the relationship between two continuous variables, optionally colored by a third (MonthlyCharges vs tenure, colored by churn).\n\nThe analyst-to-engineer leap is the last step: take the ad-hoc plotting cell and wrap it as `def plot_churn_overview(df): ...` returning the figure. Now it's reusable, testable, and ties straight back to the Coding Fluency track — the same df-in, artifact-out discipline you'll use across the whole toolkit. Reference lines like `ax.axvline(df['x'].mean(), color='red', linestyle='--')` add the context that turns a plot into a story.",
  "showCode": "import pandas as pd, matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({'contract':['M','Y','M','Y','M'],\n                   'tenure':[2,40,5,36,1],\n                   'churn':[1,0,1,0,1]})\n\nfig, axes = plt.subplots(1, 2, figsize=(8,3))\ndf.groupby('contract')['churn'].mean().plot(kind='bar', ax=axes[0])  # compare\naxes[0].set_title('Churn rate by contract'); axes[0].set_ylabel('rate')\naxes[1].hist(df['tenure'], bins=5)                                  # distribution\naxes[1].axvline(df['tenure'].mean(), color='red', linestyle='--')   # reference line\naxes[1].set_title('Tenure distribution')\nfig.tight_layout()\nprint('panels:', len(fig.axes))   # 2",
  "showExplain": "One `subplots` call created two panels; we put a comparison (bar) on the left and a distribution (hist with a mean reference line) on the right — the create→plot→label→show pattern, scaled to multiple axes.",
  "doPrompt": "Build a 2x2 churn figure (churn rate by Contract bar, tenure-by-churn hist, MonthlyCharges vs tenure scatter colored by churn, churn by InternetService bar), then wrap the whole thing in a reusable `plot_churn_overview(df)` that returns the figure. Hint: `axes[0,0].axvline(df['x'].mean(), color='red', linestyle='--')` for reference lines.",
  "starterCode": "import pandas as pd, matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    'Contract':       ['Month','Year','Month','Year','Month','Year','Month','Month'],\n    'InternetService':['Fiber','DSL','DSL','Fiber','Fiber','DSL','Fiber','DSL'],\n    'tenure':         [2, 40, 5, 36, 1, 48, 3, 8],\n    'MonthlyCharges': [80, 50, 45, 95, 70, 55, 85, 40],\n    'Churn_flag':     [1, 0, 1, 0, 1, 0, 1, 0],\n})\n\ndef plot_churn_overview(df):\n    fig, axes = plt.subplots(2, 2, figsize=(10, 8))\n    # axes[0,0]: bar churn rate by Contract\n    # axes[0,1]: hist tenure split by churn\n    # axes[1,0]: scatter MonthlyCharges vs tenure colored by churn\n    # axes[1,1]: bar churn rate by InternetService\n    # TODO\n    fig.tight_layout()\n    return fig\n\nfig = plot_churn_overview(df)\nprint('panels:', len(fig.axes))",
  "solution": "import pandas as pd, matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    'Contract':       ['Month','Year','Month','Year','Month','Year','Month','Month'],\n    'InternetService':['Fiber','DSL','DSL','Fiber','Fiber','DSL','Fiber','DSL'],\n    'tenure':         [2, 40, 5, 36, 1, 48, 3, 8],\n    'MonthlyCharges': [80, 50, 45, 95, 70, 55, 85, 40],\n    'Churn_flag':     [1, 0, 1, 0, 1, 0, 1, 0],\n})\n\ndef plot_churn_overview(df):\n    fig, axes = plt.subplots(2, 2, figsize=(10, 8))\n\n    df.groupby('Contract')['Churn_flag'].mean().plot(kind='bar', ax=axes[0,0])\n    axes[0,0].set_title('Churn rate by Contract'); axes[0,0].set_ylabel('rate')\n\n    axes[0,1].hist(df[df['Churn_flag']==0]['tenure'], bins=6, alpha=.6, label='stayed')\n    axes[0,1].hist(df[df['Churn_flag']==1]['tenure'], bins=6, alpha=.6, label='churned')\n    axes[0,1].set_title('Tenure by churn'); axes[0,1].legend()\n\n    axes[1,0].scatter(df['tenure'], df['MonthlyCharges'], c=df['Churn_flag'], cmap='coolwarm')\n    axes[1,0].set_xlabel('tenure'); axes[1,0].set_ylabel('MonthlyCharges')\n    axes[1,0].set_title('Charges vs tenure (color=churn)')\n\n    df.groupby('InternetService')['Churn_flag'].mean().plot(kind='bar', ax=axes[1,1])\n    axes[1,1].set_title('Churn rate by InternetService'); axes[1,1].set_ylabel('rate')\n\n    fig.tight_layout()\n    return fig\n\nfig = plot_churn_overview(df)\nprint('panels:', len(fig.axes))",
  "keyTakeaways": [
   "Every matplotlib figure follows create → plot → label → show; multi-panel just repeats plot+label per axis.",
   "`fig, axes = plt.subplots(2, 2)` gives a grid you address by position (`axes[0,0]`).",
   "Match the chart to the message: bar = compare categories, histogram = show distribution/shape, scatter = relationship between two continuous vars.",
   "A histogram of tenure split by churn reveals that churners cluster at low tenure — a story averages would hide.",
   "Wrap an ad-hoc plotting cell as `def plot_x(df): ... return fig` to make it reusable and testable — the bridge to structured code."
  ],
  "qa": [
   {
    "q": "What's the standard matplotlib figure-building pattern?",
    "a": "Create the figure and axes (`fig, ax = plt.subplots()`), plot onto the axis (`ax.plot/bar/hist/scatter`), label it (`set_title`, `set_xlabel`, `set_ylabel`, `legend`), then show or save. Plotting onto explicit axes (rather than the global `plt.` interface) is what lets you compose multiple panels and return the figure from a function."
   },
   {
    "q": "How do you put four related charts in one figure?",
    "a": "Use `fig, axes = plt.subplots(2, 2, figsize=(10,8))` to make a 2x2 grid, then draw each chart on its own axis — `axes[0,0]`, `axes[0,1]`, `axes[1,0]`, `axes[1,1]` — labeling each. Finish with `fig.tight_layout()` so titles and labels don't overlap."
   },
   {
    "q": "When is a histogram better than a bar chart for telling a story?",
    "a": "Use a histogram when the story is about a distribution's shape — spread, skew, where mass concentrates. For churn, a histogram of tenure split by churned vs retained shows churners pile up at low tenure. A bar chart only compares one number per category (e.g. average tenure), which would flatten that shape and hide the signal."
   },
   {
    "q": "How would you turn an ad-hoc plotting cell into a reusable function?",
    "a": "Wrap it as `def plot_churn_overview(df): ...` that takes the DataFrame, builds the figure on explicit axes, and returns the `fig` object instead of relying on global state. Keep it pure — no hidden globals, no reading files inside — so the same function regenerates the figure on any month's data, and you can assert on `len(fig.axes)` in a test."
   }
  ]
 },
 "py-pd-08": {
  "intro": "You've written the EDA cells across pd-01..07; the problem is they only run in that one notebook, in that one order. Promoting them into a module is what turns 'I can write one-off cells' into 'I ship reusable analysis a teammate can run.'",
  "teach": "A reusable toolkit is just a handful of **pure functions**, each taking a DataFrame and returning a DataFrame (or a figure). Pure means: same input → same output, no reading files inside, no mutating the caller's df, no hidden globals. Purity is what lets you chain them — `plot_churn_overview(add_features(load_clean(raw)))` — and test each one in isolation.\n\nThe natural split mirrors the workflow: `load_clean(df)` coerces types, handles nulls, dedupes (pd-05); `add_features(df)` derives flags and buckets (pd-03); `churn_by(df, col)` groups and returns a rate table (pd-04); `plot_churn_overview(df)` returns the figure (pd-07). Each function is small and named after what it does — the same decomposition discipline from the Coding Fluency track, now applied to data.\n\nThe payoff is a **thin notebook**: it imports the module and calls four functions, so the logic lives in tested code, not scattered cells. Rerunning on a fresh CSV reproduces the same tables and figure because nothing depends on execution order or leftover variables. To keep functions from mutating the caller's frame, start each with `df = df.copy()` — a one-line habit that prevents a whole class of order-dependent bugs.",
  "showCode": "import pandas as pd\n\ndef load_clean(df):\n    df = df.copy()                                  # don't mutate caller\n    df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce').fillna(0)\n    return df.drop_duplicates(subset=['customerID'])\n\ndef add_features(df):\n    df = df.copy()\n    df['Churn_flag'] = (df['Churn'] == 'Yes').astype(int)\n    return df\n\ndef churn_by(df, col):\n    return df.groupby(col)['Churn_flag'].mean()\n\nraw = pd.DataFrame({'customerID':['A','B','C'], 'Contract':['M','Y','M'],\n                    'TotalCharges':['70',' ','90'], 'Churn':['Yes','No','Yes']})\nprint(churn_by(add_features(load_clean(raw)), 'Contract'))   # chained, pure",
  "showExplain": "Three small pure functions chain into one expression; each could be unit-tested alone, and `df.copy()` guarantees `raw` is never altered — that's the whole module idea in miniature.",
  "doPrompt": "Refactor the pd-01..07 steps into a tiny toolkit: `load_clean(df)`, `add_features(df)`, `churn_by(df, col)`, then chain them in a 'thin notebook' block of a few lines. Keep every function pure (start with `df = df.copy()`). Hint: each function takes a df and returns a df — keep them pure so you can chain them.",
  "starterCode": "import pandas as pd\n\nraw = pd.DataFrame({\n    'customerID':   ['A','B','C','D','D'],\n    'Contract':     ['Month','Year','Month','Year','Year'],\n    'tenure':       [2, 40, 5, 36, 36],\n    'TotalCharges': ['29.85','1840.75',' ','2625.00','2625.00'],\n    'Churn':        ['Yes','No','No','Yes','Yes'],\n})\n\ndef load_clean(df):\n    # copy; coerce TotalCharges->numeric, fill, dedupe on customerID\n    # TODO\n    pass\n\ndef add_features(df):\n    # copy; add Churn_flag (1/0) and tenure_bucket\n    # TODO\n    pass\n\ndef churn_by(df, col):\n    # return churn rate per value of col\n    # TODO\n    pass\n\n# thin 'notebook': chain the three functions\n# TODO",
  "solution": "import pandas as pd\n\nraw = pd.DataFrame({\n    'customerID':   ['A','B','C','D','D'],\n    'Contract':     ['Month','Year','Month','Year','Year'],\n    'tenure':       [2, 40, 5, 36, 36],\n    'TotalCharges': ['29.85','1840.75',' ','2625.00','2625.00'],\n    'Churn':        ['Yes','No','No','Yes','Yes'],\n})\n\ndef load_clean(df):\n    df = df.copy()\n    df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce').fillna(0)\n    return df.drop_duplicates(subset=['customerID'])\n\ndef add_features(df):\n    df = df.copy()\n    df['Churn_flag'] = (df['Churn'] == 'Yes').astype(int)\n    df['tenure_bucket'] = pd.cut(df['tenure'], bins=[0,12,36,100],\n                                 labels=['0-12','13-36','37+'])\n    return df\n\ndef churn_by(df, col):\n    return df.groupby(col, observed=True)['Churn_flag'].mean()\n\n# thin 'notebook' — logic lives in the functions above\nclean = load_clean(raw)\nfeat  = add_features(clean)\nprint(churn_by(feat, 'Contract'))\nprint(churn_by(feat, 'tenure_bucket'))\nassert len(clean) == 4   # D deduped",
  "keyTakeaways": [
   "A reusable toolkit = a few small pure functions, each df-in → df-out (or fig-out).",
   "Pure means same input→same output, no file reads inside, no mutation of the caller — that's what makes them chainable and testable.",
   "Start each function with `df = df.copy()` to avoid mutating the caller's frame and order-dependent bugs.",
   "Split functions along the workflow: load_clean, add_features, churn_by, plot_churn_overview.",
   "The goal is a thin notebook (a few lines) calling tested functions, so rerunning on a fresh CSV reproduces the same output."
  ],
  "qa": [
   {
    "q": "How do you turn a messy analysis notebook into reusable code?",
    "a": "Identify the workflow stages (clean, feature, aggregate, plot) and extract each into a small named function that takes a DataFrame and returns one. Move those into a `.py` module, then reduce the notebook to imports plus a handful of calls. The test of success: the notebook is a few lines, the logic is in functions you can unit-test, and rerunning top-to-bottom on a new file reproduces everything."
   },
   {
    "q": "Why keep DataFrame-transforming functions pure?",
    "a": "Purity (same input→same output, no side effects, no mutating the caller's df) makes functions composable — you can chain `plot(add_features(load_clean(df)))` — and testable, since a test just feeds a tiny df and asserts on the result. It also kills order-dependent bugs: an impure function that mutates its argument can make cell #5 behave differently depending on whether cell #3 already ran."
   },
   {
    "q": "How would you let a teammate run your EDA on a new month's file?",
    "a": "Ship the `.py` module and a thin notebook. They point `load_clean` at the new CSV and run the same four function calls; because the functions are pure and parameterized by the df, the same tables and figure regenerate with no manual cell-by-cell fixing. Pin the column names/contract in the functions so a schema change fails loudly rather than silently."
   },
   {
    "q": "What belongs in a .py module vs the notebook?",
    "a": "The module holds stable, reusable logic — the transform/aggregate/plot functions and any constants. The notebook holds the thin orchestration: load the file, call the functions, display results, and write narrative. Rule of thumb: anything you'd want to reuse, test, or run on another dataset goes in the module; anything that's this-analysis-specific presentation stays in the notebook."
   }
  ]
 },
 "py-ip-01": {
  "intro": "Interviewers rarely want a perfect answer — they want to hear you say \"that's O(n-squared), I can make it O(n) with a set.\" That one sentence signals you think about scale, which is exactly the analyst-to-engineer bridge.",
  "teach": "Big-O describes how runtime (or memory) grows as input size `n` grows — it ignores constants and tiny terms and keeps only the dominant one. A single loop over `n` items is `O(n)`. A loop nested inside another loop over the same data is `O(n^2)` — double the data and you quadruple the work.\n\nThe single most common speedup in interviews is swapping a `list` membership check for a `set`/`dict` one. Checking `x in my_list` scans the list element by element — that's `O(n)`. Checking `x in my_set` uses a hash table and is roughly `O(1)` (constant). So replacing a nested loop with a \"have I seen this before?\" set turns `O(n^2)` into `O(n)`.\n\nThink churn analytics: \"are there any duplicate customer IDs in this 2-million-row export?\" The naive double loop would compare every pair — billions of comparisons. A set of seen IDs answers it in one pass.\n\nSpace complexity is the same idea for memory. The set version is faster but uses `O(n)` extra memory to store seen items — the classic \"trade space for speed\" deal. Name both when you answer: \"O(n) time, O(n) space.\"",
  "showCode": "import time\n\n# Worst case = all unique, so the slow version scans everything\nids = list(range(3000))\n\ndef has_dup_slow(xs):              # O(n^2): every pair compared\n    for i in range(len(xs)):\n        for j in range(i+1, len(xs)):\n            if xs[i] == xs[j]:\n                return True\n    return False\n\ndef has_dup_fast(xs):             # O(n): one pass, set lookup is ~O(1)\n    seen = set()\n    for x in xs:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False\n\nt0 = time.perf_counter(); has_dup_slow(ids); slow = time.perf_counter() - t0\nt0 = time.perf_counter(); has_dup_fast(ids); fast = time.perf_counter() - t0\nprint(f\"O(n^2): {slow*1000:.1f} ms   O(n): {fast*1000:.3f} ms   ~{slow/fast:.0f}x faster\")",
  "showExplain": "Both answer the same question, but the set version is ~1000x faster on just 3,000 items — and the gap widens as n grows. That ratio IS Big-O made visible: O(n^2) explodes while O(n) crawls.",
  "doPrompt": "Estimate the Big-O of the three snippets in the starter code, fill in your one-line reasons, then run it. Hint: count nested loops over the same data; a dict/set lookup is ~O(1), a list `in` is O(n).",
  "starterCode": "# For each snippet, set the Big-O string and a one-line WHY. Then run.\nplans = ['free','pro','free','pro','pro','free'] * 100\n\n# Snippet A: sum a list\ndef total_spend(amounts):\n    t = 0\n    for a in amounts:        # one pass\n        t += a\n    return t\nA_bigo = \"O(?)\"   # TODO\nA_why  = \"...\"    # TODO\n\n# Snippet B: count pairs of equal plans\ndef count_equal_pairs(xs):\n    c = 0\n    for i in range(len(xs)):     # loop\n        for j in range(i+1, len(xs)):  # loop inside loop\n            if xs[i] == xs[j]:\n                c += 1\n    return c\nB_bigo = \"O(?)\"   # TODO\nB_why  = \"...\"    # TODO\n\n# Snippet C: dedupe with a set\ndef unique_plans(xs):\n    return set(xs)            # one pass to build the set\nC_bigo = \"O(?)\"   # TODO\nC_why  = \"...\"    # TODO\n\nfor name, bigo, why in [(\"A\", A_bigo, A_why), (\"B\", B_bigo, B_why), (\"C\", C_bigo, C_why)]:\n    print(name, bigo, \"-\", why)",
  "solution": "plans = ['free','pro','free','pro','pro','free'] * 100\n\ndef total_spend(amounts):\n    t = 0\n    for a in amounts:\n        t += a\n    return t\nA_bigo = \"O(n)\"\nA_why  = \"single loop over n items\"\n\ndef count_equal_pairs(xs):\n    c = 0\n    for i in range(len(xs)):\n        for j in range(i+1, len(xs)):\n            if xs[i] == xs[j]:\n                c += 1\n    return c\nB_bigo = \"O(n^2)\"\nB_why  = \"loop nested in a loop over the same data\"\n\ndef unique_plans(xs):\n    return set(xs)\nC_bigo = \"O(n)\"\nC_why  = \"one pass to build the set; each insert is ~O(1)\"\n\nfor name, bigo, why in [(\"A\", A_bigo, A_why), (\"B\", B_bigo, B_why), (\"C\", C_bigo, C_why)]:\n    print(name, bigo, \"-\", why)",
  "keyTakeaways": [
   "Count the nested loops over the same data: one = O(n), one-inside-one = O(n^2).",
   "Big-O keeps only the dominant term and drops constants — O(2n + 5) is just O(n).",
   "A set/dict lookup is ~O(1); a list `in` scan is O(n) — this swap is the #1 interview speedup.",
   "The O(n^2) → O(n) move usually costs O(n) extra memory: you trade space for speed.",
   "Always say complexity out loud — naming O(n) vs O(n^2) is half of what's being tested."
  ],
  "qa": [
   {
    "q": "What's the time complexity of this loop, and how do you know?",
    "a": "Count how the work scales with input size n. A single `for` over the data is O(n). A `for` nested inside another `for` over the same data is O(n^2) because you do ~n work n times. I look for nested loops first, then for hidden O(n) operations inside a loop (like `x in some_list`), which can secretly make an O(n) loop into O(n^2)."
   },
   {
    "q": "Why is a dict lookup faster than scanning a list?",
    "a": "A dict/set is a hash table: it hashes the key to jump straight to the bucket, so membership and lookup are ~O(1) regardless of size. A list has no index on values, so `x in list` walks element by element — O(n). On a million-row customer export, that's the difference between instant and seconds per check."
   },
   {
    "q": "Give an O(n^2) solution and then improve it to O(n).",
    "a": "Detecting duplicate customer IDs: the O(n^2) way compares every pair with two nested loops. The O(n) way keeps a `seen` set and, for each ID, checks `if id in seen` (O(1)) before adding it — one pass. Same answer, dramatically faster, at the cost of O(n) memory for the set."
   },
   {
    "q": "What's the difference between time and space complexity?",
    "a": "Time complexity is how runtime grows with n; space complexity is how extra memory grows with n. They often trade off: the set-based dedupe is O(n) time but O(n) space, while the nested-loop version is O(n^2) time but O(1) extra space. In interviews I state both, e.g. 'O(n) time, O(n) space.'"
   },
   {
    "q": "Does dropping constants ever matter in practice?",
    "a": "Big-O ignores constants, so O(n) and O(100n) are both 'linear' — but on real data the constant can still matter for a fixed n. For ranking algorithm choices it's irrelevant (O(n) beats O(n^2) eventually no matter the constants); for tuning one chosen approach, profiling the actual runtime is what counts."
   }
  ]
 },
 "py-ip-02": {
  "intro": "Strings are the warm-up problem in almost every live-coding screen. They test whether you can index, slice, and build without reaching for a library — and palindrome / first-unique-char are the two that show up again and again.",
  "teach": "A Python string is an immutable sequence of characters, so you index and slice it exactly like a list. `s[0]` is the first char, `s[-1]` the last, and the slice `s[::-1]` walks it backward — the cleanest one-line reverse. Because strings are immutable, every \"edit\" actually builds a new string.\n\nTwo workhorse patterns cover most string interviews. First, **reverse + compare** for palindromes: normalize the string (lowercase, strip non-letters) and check whether it equals its reverse. Second, **count with a dict**: walk the string once building a `char -> count` map, then walk again to answer questions like \"first character that appears exactly once.\"\n\nThe count-then-scan pattern is the same muscle you'll use everywhere in analytics — it's a frequency table. \"First non-repeating character\" is literally \"build a frequency table, then find the first key with count 1.\" Note the two passes are both O(n), so the whole thing is O(n).\n\nWatch the normalization step — it's where candidates lose points. \"A man, a plan, a canal: Panama\" is a palindrome only after you lowercase and drop spaces/punctuation. Use `c.isalnum()` to keep just letters and digits, and `c.lower()` to fold case.",
  "showCode": "s = \"Racecar\"\nprint(\"reversed:\", s[::-1])          # slicing trick\n\n# Reverse with an explicit loop (what the slice does under the hood)\nrev = \"\"\nfor c in s:\n    rev = c + rev                    # prepend each char\nprint(\"loop rev:\", rev)\n\n# Count vowels with a dict (the frequency-table pattern)\ncounts = {}\nfor c in s.lower():\n    if c in \"aeiou\":\n        counts[c] = counts.get(c, 0) + 1\nprint(\"vowels:\", counts)",
  "showExplain": "`s[::-1]` and the prepend loop produce the same reversed string. The dict uses `.get(c, 0)` so a brand-new vowel starts at 0 before +1 — that default is the trick that avoids a KeyError.",
  "doPrompt": "Write two functions: (1) `is_palindrome(s)` that ignores case and spaces/punctuation, and (2) `first_unique(s)` returning the first character that appears exactly once. Hint: `s[::-1]` reverses; build a char→count dict, then scan the ORIGINAL string for the first count==1.",
  "starterCode": "def is_palindrome(s):\n    # hint: keep only alnum chars, lowercase them, compare to reverse\n    clean = []  # TODO: fill clean with normalized chars\n    return None  # TODO: return clean == clean reversed\n\ndef first_unique(s):\n    # hint: pass 1 builds counts, pass 2 finds first count==1\n    counts = {}\n    # TODO: build counts\n    # TODO: scan s, return first char with counts[c] == 1\n    return None\n\nprint(is_palindrome(\"A man, a plan, a canal: Panama\"))  # True\nprint(is_palindrome(\"churn\"))                            # False\nprint(first_unique(\"swiss\"))                             # w\nprint(first_unique(\"aabb\"))                              # None",
  "solution": "def is_palindrome(s):\n    clean = [c.lower() for c in s if c.isalnum()]\n    return clean == clean[::-1]\n\ndef first_unique(s):\n    counts = {}\n    for c in s:\n        counts[c] = counts.get(c, 0) + 1\n    for c in s:\n        if counts[c] == 1:\n            return c\n    return None\n\nprint(is_palindrome(\"A man, a plan, a canal: Panama\"))  # True\nprint(is_palindrome(\"churn\"))                            # False\nprint(first_unique(\"swiss\"))                             # w\nprint(first_unique(\"aabb\"))                              # None",
  "keyTakeaways": [
   "`s[::-1]` reverses a string in one line; strings index/slice exactly like lists.",
   "Strings are immutable — every 'edit' builds a new string.",
   "Palindrome = normalize (lowercase + keep only alnum), then compare to its reverse.",
   "First-unique-char = build a char→count dict in one pass, scan the original in a second pass.",
   "`counts.get(c, 0) + 1` is the safe way to increment a brand-new key without a KeyError."
  ],
  "qa": [
   {
    "q": "Reverse a string two different ways.",
    "a": "Pythonic: `s[::-1]` — a slice with step -1. Explicit: loop the chars and prepend, `rev = ''.join(reversed(s))` or build with `rev = c + rev`. The slice is fastest and clearest; the loop is what I'd write to show I understand the mechanics in an interview."
   },
   {
    "q": "Check if a string is a palindrome (ignore case and spaces).",
    "a": "Normalize first: keep only alphanumeric chars and lowercase them, e.g. `clean = [c.lower() for c in s if c.isalnum()]`. Then return `clean == clean[::-1]`. Normalizing is the part people forget — 'A man a plan a canal Panama' only passes after stripping spaces/punctuation and folding case."
   },
   {
    "q": "Find the first non-repeating character in a string.",
    "a": "Two passes: build a `char -> count` dict in pass one, then scan the string again and return the first char whose count is 1. Scanning the original (not the dict) preserves order so you truly get the FIRST unique one. It's O(n) time, O(k) space where k is the alphabet size."
   },
   {
    "q": "Count character frequencies without collections.Counter.",
    "a": "Walk the string and increment a plain dict with a default: `for c in s: counts[c] = counts.get(c, 0) + 1`. The `.get(c, 0)` returns 0 for a never-seen char so the first increment makes it 1. That's exactly what Counter does internally — just spelled out."
   },
   {
    "q": "What's the time complexity of the palindrome and first-unique solutions?",
    "a": "Both are O(n): the palindrome does one pass to normalize plus a reverse-compare (each O(n)); first-unique does two O(n) passes. Space is O(n) for the cleaned list / count dict. I'd state that out loud since interviewers care that you reason about scale even on a 'simple' string problem."
   }
  ]
 },
 "py-ip-03": {
  "intro": "If you learn one interview pattern, make it this one. The hash map (dict/set) is how you turn a quadratic brute force into a single linear pass — and Two-Sum is the canonical demo of the move that interviewers want to see.",
  "teach": "A hash map (Python `dict`) gives ~O(1) insert and lookup, which lets you remember what you've already seen as you scan. That memory is what kills the inner loop. Instead of comparing every element to every other element (O(n^2)), you ask the dict a constant-time question on each step (O(n)).\n\n**Two-Sum** is the template. As you walk the list, for each value `v` you ask: \"have I already seen `target - v`?\" If yes, you've found the pair; if no, store `v -> its index` and keep going. One pass, O(n). The dict stores value→index so you can return positions, not just the numbers.\n\n**Frequency counting** is the other half: build a `value -> count` dict in one pass, then the answer to \"most frequent element\" is just `max(counts, key=counts.get)`. This is your daily analytics reflex — a GROUP BY COUNT in pure Python.\n\n**Anagrams** combine the two ideas: two strings are anagrams if they have the same letter counts. You can compare `sorted(a) == sorted(b)` (O(n log n)) or compare two count dicts (O(n)). The count-dict version is the one that shows you understand the hashing trade. Across all three, the pattern is identical — spend O(n) memory on a dict to buy O(n) time.",
  "showCode": "nums = [45, 30, 75, 20]   # campaign budgets\ntarget = 95\n\n# Frequency dict in one pass\ncounts = {}\nfor v in nums:\n    counts[v] = counts.get(v, 0) + 1\nprint(\"freq:\", counts)\n\n# 'seen' set demo: first repeated value\nseen = set()\nfor v in [3, 7, 3, 9]:\n    if v in seen:\n        print(\"first repeat:\", v); break\n    seen.add(v)",
  "showExplain": "The freq dict is a one-pass GROUP BY COUNT. The `seen` set answers 'have I encountered this before?' in O(1) — exactly the lookup Two-Sum relies on to avoid a nested loop.",
  "doPrompt": "Write (1) `two_sum(nums, target)` returning the two INDICES via a value→index dict in O(n), and (2) `is_anagram(a, b)` using count dicts (no sorted()). Hint: for two-sum store `seen[value] = index` and check `target - value` each step before storing.",
  "starterCode": "def two_sum(nums, target):\n    seen = {}                 # value -> index\n    for i, v in enumerate(nums):\n        # TODO: if target - v already in seen, return [seen[target-v], i]\n        # TODO: else store seen[v] = i\n        pass\n    return None\n\ndef is_anagram(a, b):\n    # hint: build a count dict for each, compare them\n    def count(s):\n        d = {}\n        # TODO: fill d with char counts\n        return d\n    return None  # TODO: compare the two count dicts\n\nprint(two_sum([45, 30, 75, 20], 95))   # [2, 3]  (75 + 20)\nprint(is_anagram(\"listen\", \"silent\"))  # True\nprint(is_anagram(\"rat\", \"car\"))        # False",
  "solution": "def two_sum(nums, target):\n    seen = {}                 # value -> index\n    for i, v in enumerate(nums):\n        if target - v in seen:\n            return [seen[target - v], i]\n        seen[v] = i\n    return None\n\ndef is_anagram(a, b):\n    def count(s):\n        d = {}\n        for c in s:\n            d[c] = d.get(c, 0) + 1\n        return d\n    return count(a) == count(b)\n\nprint(two_sum([45, 30, 75, 20], 95))   # [2, 3]\nprint(is_anagram(\"listen\", \"silent\"))  # True\nprint(is_anagram(\"rat\", \"car\"))        # False",
  "keyTakeaways": [
   "A dict/set buys ~O(1) lookups, which collapses an O(n^2) nested loop into one O(n) pass.",
   "Two-Sum template: as you scan, check `target - v` in a seen-dict BEFORE storing `v -> index`.",
   "Frequency dict = pure-Python GROUP BY COUNT; most-frequent = `max(counts, key=counts.get)`.",
   "Anagram check via count dicts is O(n); via sorted() is O(n log n) — know both.",
   "The recurring move: spend O(n) memory on a hash map to save O(n) time."
  ],
  "qa": [
   {
    "q": "Solve Two-Sum in O(n) — what does the hash map store?",
    "a": "The map stores `value -> index` for every number already seen. As I scan, for each value `v` I check whether `target - v` is already in the map; if so I return the stored index and the current one. Storing the index (not just the value) lets me return positions. One pass, O(n) time and O(n) space — versus the O(n^2) nested-loop brute force."
   },
   {
    "q": "Determine if two strings are anagrams.",
    "a": "Two ways. Sort both and compare: `sorted(a) == sorted(b)` — simple, O(n log n). Or build a `char -> count` dict for each and compare the dicts — O(n). Both should also confirm equal length. I'd mention the count-dict version as the optimal one since it uses the hashing trade to drop the log factor."
   },
   {
    "q": "Find the most frequent element in a list.",
    "a": "Build a frequency dict in one pass (`counts[v] = counts.get(v, 0) + 1`), then `max(counts, key=counts.get)` returns the key with the highest count. O(n) time, O(k) space. It's the in-Python version of `SELECT value ORDER BY COUNT(*) DESC LIMIT 1` — a daily analyst operation."
   },
   {
    "q": "How does a hash map turn an O(n^2) loop into O(n)?",
    "a": "The nested loop re-scans the data to answer 'is there a match?' — that inner scan is O(n), done n times. A hash map answers the same question in O(1) by remembering what it's seen, so you only need a single O(n) pass. You pay O(n) extra memory for the map, which is the space-for-time trade."
   },
   {
    "q": "When would a hash-map approach NOT be the best choice?",
    "a": "When the input is already sorted, a two-pointer scan solves pair-sum in O(1) extra space instead of O(n) for a dict — better when memory is tight. And if you need duplicates or order preserved, a plain dict/set can lose that, so I'd reach for a different structure. Otherwise, for unsorted data and speed, the hash map wins."
   }
  ]
 },
 "py-ip-04": {
  "intro": "Two pointers is the elegant trick for sorted data: instead of a hash map's extra memory, you walk in from both ends (or with two cursors) and let the sort order steer you. It's the pattern behind pair-sum, merging, and in-place dedupe.",
  "teach": "The two-pointer technique uses two index variables that move toward each other (or together) instead of a nested loop. It works because the array is **sorted** — the sort order tells you which pointer to move, so you never need to re-scan.\n\n**Pair-sum on a sorted array**: put `left` at the start and `right` at the end. Look at `arr[left] + arr[right]`. Too small? You need a bigger number, so move `left` up. Too big? Move `right` down. Equal? Found it. Each element is visited at most once, so it's O(n) time and O(1) extra space — beating the hash-map version on memory.\n\n**Merge two sorted lists**: one pointer per list. Repeatedly append the smaller front element and advance that pointer; when one list runs out, append the remainder of the other. This is the merge step inside merge sort, and it's O(n + m).\n\n**In-place dedupe on a sorted array** uses a slow/fast pointer pair: `slow` marks the last unique value's position, `fast` scans ahead; when `fast` finds something new, bump `slow` and copy it in. Same-direction pointers, O(n), no extra list. The big idea across all three: the array's order replaces the hash map, trading O(n) memory for the requirement that the data be sorted first.",
  "showCode": "arr = [10, 20, 35, 50, 70]   # sorted spend tiers\ntarget = 85\n\nleft, right = 0, len(arr) - 1\nwhile left < right:\n    s = arr[left] + arr[right]\n    if s == target:\n        print(\"pair:\", arr[left], arr[right]); break   # 35 + 50\n    elif s < target:\n        left += 1     # need bigger -> move left up\n    else:\n        right -= 1    # need smaller -> move right down",
  "showExplain": "The pointers converge in a single pass: each step the sum either matches or tells us exactly which end to nudge. No nested loop, no extra dict — O(n) time, O(1) space, because the list is sorted.",
  "doPrompt": "Write (1) `pair_sum(arr, target)` on a SORTED array using two pointers (return the pair or None), and (2) `merge_sorted(a, b)` that merges two sorted lists into one sorted list WITHOUT calling sorted(). Hint: move `left` up when the sum is too small, `right` down when too big; for merge, append the smaller front element and advance that pointer.",
  "starterCode": "def pair_sum(arr, target):\n    left, right = 0, len(arr) - 1\n    while left < right:\n        s = arr[left] + arr[right]\n        # TODO: if s == target return the pair\n        # TODO: elif s < target move left up\n        # TODO: else move right down\n        pass\n    return None\n\ndef merge_sorted(a, b):\n    i = j = 0\n    out = []\n    # TODO: while both have items, append the smaller front, advance that pointer\n    # TODO: then extend out with whatever remains in a or b\n    return out\n\nprint(pair_sum([10, 20, 35, 50, 70], 85))     # (35, 50)\nprint(merge_sorted([1, 4, 7], [2, 3, 9, 12])) # [1,2,3,4,7,9,12]",
  "solution": "def pair_sum(arr, target):\n    left, right = 0, len(arr) - 1\n    while left < right:\n        s = arr[left] + arr[right]\n        if s == target:\n            return (arr[left], arr[right])\n        elif s < target:\n            left += 1\n        else:\n            right -= 1\n    return None\n\ndef merge_sorted(a, b):\n    i = j = 0\n    out = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i]); i += 1\n        else:\n            out.append(b[j]); j += 1\n    out.extend(a[i:])\n    out.extend(b[j:])\n    return out\n\nprint(pair_sum([10, 20, 35, 50, 70], 85))     # (35, 50)\nprint(merge_sorted([1, 4, 7], [2, 3, 9, 12])) # [1,2,3,4,7,9,12]",
  "keyTakeaways": [
   "Two pointers replaces a nested loop on SORTED data — O(n) time, O(1) extra space.",
   "Pair-sum: sum too small → move left up; too big → move right down; equal → done.",
   "Merge sorted lists: one pointer each, append the smaller front, then dump the leftovers.",
   "In-place dedupe uses slow/fast same-direction pointers — no new list needed.",
   "Two-pointer beats a hash map on memory but REQUIRES the input be sorted first."
  ],
  "qa": [
   {
    "q": "Find a pair summing to target in a sorted array using two pointers.",
    "a": "Start `left` at index 0 and `right` at the last index. Compare `arr[left] + arr[right]` to target: if it's too small move `left` up (bigger numbers), too big move `right` down (smaller numbers), equal means found. Each element is touched once, so O(n) time and O(1) space — and it only works because the array is sorted."
   },
   {
    "q": "Merge two sorted lists without using sorted().",
    "a": "Keep one pointer per list. While both have elements, append whichever front element is smaller and advance that list's pointer; when one list empties, extend the result with the remainder of the other. It's O(n + m) and is exactly the merge step of merge sort."
   },
   {
    "q": "Remove duplicates from a sorted array in place.",
    "a": "Use slow/fast pointers moving the same direction. `slow` marks the last kept unique value; `fast` scans ahead. When `arr[fast] != arr[slow]`, increment `slow` and copy `arr[fast]` there. At the end the first `slow + 1` elements are the unique ones. O(n) time, O(1) extra space — no second list."
   },
   {
    "q": "When does two-pointer beat a hash map, and vice versa?",
    "a": "Two-pointer wins when the data is already sorted: it solves pair-sum in O(1) extra space versus the hash map's O(n). The hash map wins on UNsorted data — it's O(n) without paying the O(n log n) to sort first. So: sorted and memory-tight → two pointers; unsorted and speed-first → hash map."
   },
   {
    "q": "What's the cost of sorting first just to use two pointers?",
    "a": "Sorting is O(n log n), so if the data isn't already sorted, a sort-then-two-pointer solution is O(n log n) total — slower than an O(n) hash-map pass. I'd only sort first if the input is already sorted, if I need the sorted order anyway, or if O(1) memory matters more than the log factor."
   }
  ]
 },
 "py-ip-05": {
  "intro": "As an analyst you constantly need \"top customers by spend\" or \"worst-performing campaigns\" — that's just sorting with a custom key. Master `sorted(..., key=...)` and Top-N once and it shows up in every live-coding round.",
  "teach": "`sorted()` returns a new sorted list; `.sort()` sorts in place and returns `None`. The magic is the `key=` argument: a function that maps each element to the value you actually want to sort on. A `lambda` is the quick inline version — `key=lambda r: r['spend']` says \"rank rows by their spend field.\"\n\nDefault sort is ascending. For descending, either pass `reverse=True` or negate a numeric key (`-r['spend']`). Negating is the trick for **multi-key** sorts: `key=lambda r: (-r['spend'], -r['tenure'])` sorts by spend high-to-low, then breaks ties by tenure high-to-low. Python compares tuples element by element, so the first item dominates and later items only matter on ties.\n\nFor **Top-N**, slice after sorting: `sorted(...)[:3]`. That's O(n log n). If n is huge and N is small, `heapq.nlargest(3, rows, key=...)` is O(n log N) and cheaper — but for analyst-sized data, `sorted()[:N]` is clear and fine.\n\nPython's sort is **Timsort**, O(n log n) worst case, and it's *stable* — equal-key elements keep their original order, which is why tie-breakers behave predictably.",
  "showCode": "# Sort customers by spend, descending\ncustomers = [\n    {\"id\": \"C1\", \"spend\": 420, \"tenure\": 8},\n    {\"id\": \"C2\", \"spend\": 980, \"tenure\": 3},\n    {\"id\": \"C3\", \"spend\": 980, \"tenure\": 11},\n]\nby_spend = sorted(customers, key=lambda r: -r[\"spend\"])\nprint([c[\"id\"] for c in by_spend])  # C2/C3 tie at 980",
  "showExplain": "Output is `['C2', 'C3', 'C1']` — C1 (420) lands last; C2 and C3 tie at 980 and keep input order because the sort is stable.",
  "doPrompt": "Given customers as dicts, return the top-3 by spend, breaking ties by tenure (both descending). Hint: `sorted(rows, key=lambda r: (-r['spend'], -r['tenure']))[:3]`.",
  "starterCode": "customers = [\n    {\"id\": \"C1\", \"spend\": 420, \"tenure\": 8},\n    {\"id\": \"C2\", \"spend\": 980, \"tenure\": 3},\n    {\"id\": \"C3\", \"spend\": 980, \"tenure\": 11},\n    {\"id\": \"C4\", \"spend\": 650, \"tenure\": 5},\n]\n\ndef top3(rows):\n    # hint: key=lambda r: (-r['spend'], -r['tenure']), then slice [:3]\n    # TODO\n    pass\n\nprint(top3(customers))",
  "solution": "customers = [\n    {\"id\": \"C1\", \"spend\": 420, \"tenure\": 8},\n    {\"id\": \"C2\", \"spend\": 980, \"tenure\": 3},\n    {\"id\": \"C3\", \"spend\": 980, \"tenure\": 11},\n    {\"id\": \"C4\", \"spend\": 650, \"tenure\": 5},\n]\n\ndef top3(rows):\n    ranked = sorted(rows, key=lambda r: (-r[\"spend\"], -r[\"tenure\"]))\n    return ranked[:3]\n\nfor c in top3(customers):\n    print(c[\"id\"], c[\"spend\"], c[\"tenure\"])\n# C3 (980,11), C2 (980,3), C4 (650,5)",
  "keyTakeaways": [
   "`key=` maps each element to the value you sort on; a lambda is the quick inline form.",
   "Descending: `reverse=True` or negate a numeric key — negation is what enables multi-key sorts.",
   "Tuple keys sort left-to-right: first field dominates, later fields break ties.",
   "Top-N = `sorted(...)[:N]`, O(n log n); use `heapq.nlargest(N, ...)` only when n is huge and N small.",
   "Python's sort is Timsort: O(n log n) and stable (equal keys keep input order)."
  ],
  "qa": [
   {
    "q": "Sort a list of dicts by a field, descending.",
    "a": "`sorted(rows, key=lambda r: r['spend'], reverse=True)`, or negate the key: `sorted(rows, key=lambda r: -r['spend'])`. Both give the same order for numeric fields; `reverse=True` also works for strings/dates where you can't negate."
   },
   {
    "q": "Sort by two keys with a tie-breaker.",
    "a": "Return a tuple from the key: `key=lambda r: (-r['spend'], -r['tenure'])`. Python compares tuples element by element, so it sorts by spend first and only consults tenure when spends are equal. Negate numeric fields you want descending."
   },
   {
    "q": "Get the top-N elements — sorted() vs heapq, when each?",
    "a": "`sorted(rows, key=...)[:N]` is O(n log n) — simplest and best for analyst-sized data. `heapq.nlargest(N, rows, key=...)` is O(n log N), which wins only when n is very large and N is small. For a Top-10 over millions of rows, prefer heapq; otherwise just slice."
   },
   {
    "q": "What's the time complexity of Python's sort?",
    "a": "O(n log n) worst case. CPython uses Timsort, which is also stable (equal-key elements keep their original relative order) and runs near O(n) on already-mostly-sorted input."
   }
  ]
 },
 "py-ip-06": {
  "intro": "Recursion looks scary until you see it's just \"solve a smaller version, plus a base case to stop.\" It's a common interview filter, and memoization is the bridge from naive recursion to the dynamic-programming questions analysts get asked.",
  "teach": "A recursive function calls itself on a smaller input. Two parts are mandatory: a **base case** that returns *without* recursing (the stopper), and a **recursive case** that moves toward the base case. Miss the base case and you get infinite recursion → `RecursionError`.\n\nEach call gets its own frame on the **call stack**. `factorial(3)` pauses to compute `factorial(2)`, which pauses for `factorial(1)`, which returns `1`; then the stack unwinds, multiplying back up: 1 → 2 → 6. Visualizing this stack-and-unwind is the whole mental model.\n\nNaive recursive **Fibonacci** is the classic trap: `fib(n)` calls `fib(n-1)` and `fib(n-2)`, recomputing the same values exponentially — O(2^n). **Memoization** caches results in a dict so each `n` is computed once, collapsing it to O(n). `functools.lru_cache` does this for you, but doing it by hand with a dict shows you understand the idea.\n\nRecursion shines on **naturally nested** data (trees, nested lists, folders). For flat sequential work, plain iteration is usually clearer and avoids stack-depth limits (Python caps recursion around 1000 frames).",
  "showCode": "# Factorial recursively, plus a print to see the stack\ndef fact(n):\n    if n <= 1:          # base case: stop here\n        return 1\n    return n * fact(n - 1)   # recursive case\n\nprint(fact(4))   # 4*3*2*1 = 24",
  "showExplain": "`fact(4)` stacks down to `fact(1)` (the base case returns 1), then unwinds multiplying 1→2→6→24.",
  "doPrompt": "(1) Write `nested_sum(lst)` that recursively sums an irregular nested list. (2) Write `fib_memo(n, cache)` using a dict and confirm it matches a naive `fib`. Hint: every recursion needs a base case that returns WITHOUT recursing.",
  "starterCode": "def nested_sum(lst):\n    # hint: loop items; if isinstance(item, list) recurse, else add\n    total = 0\n    # TODO\n    return total\n\ndef fib_memo(n, cache=None):\n    # hint: base case n < 2 -> n; else cache[n] = fib_memo(n-1)+fib_memo(n-2)\n    # TODO\n    pass\n\nprint(nested_sum([1, [2, 3], [4, [5, 6]]]))  # 21\nprint(fib_memo(10))  # 55",
  "solution": "def nested_sum(lst):\n    total = 0\n    for item in lst:\n        if isinstance(item, list):\n            total += nested_sum(item)   # recurse into sublist\n        else:\n            total += item\n    return total\n\ndef fib_memo(n, cache=None):\n    if cache is None:\n        cache = {}\n    if n < 2:                 # base case\n        return n\n    if n in cache:\n        return cache[n]\n    cache[n] = fib_memo(n - 1, cache) + fib_memo(n - 2, cache)\n    return cache[n]\n\nprint(nested_sum([1, [2, 3], [4, [5, 6]]]))  # 21\nprint(fib_memo(10))  # 55",
  "keyTakeaways": [
   "Every recursive function needs a base case that returns without recursing — otherwise infinite recursion / RecursionError.",
   "The recursive case must move toward the base case (smaller input each call).",
   "Each call adds a frame to the call stack; results unwind back up as calls return.",
   "Naive Fibonacci is O(2^n) from recomputation; a dict cache (memoization) makes it O(n).",
   "Use recursion for nested data (trees, nested lists); prefer iteration for flat sequential work to dodge the ~1000-frame depth limit."
  ],
  "qa": [
   {
    "q": "Write factorial recursively and identify the base case.",
    "a": "`def fact(n): return 1 if n <= 1 else n * fact(n-1)`. The base case is `n <= 1` returning 1 — it stops the recursion. The recursive case multiplies `n` by the factorial of `n-1`, shrinking toward the base case."
   },
   {
    "q": "What's the downside of naive recursive Fibonacci, and how does memoization fix it?",
    "a": "Naive `fib` recomputes the same subproblems exponentially — O(2^n) calls — because `fib(n-1)` and `fib(n-2)` overlap. Memoization caches each result in a dict (or `functools.lru_cache`), so each `n` is computed once, dropping it to O(n) time and O(n) space."
   },
   {
    "q": "Sum a nested/irregular list recursively.",
    "a": "Loop the items; if an item is itself a list, recurse and add the result, otherwise add the value: `total += nested_sum(item) if isinstance(item, list) else item`. The base case is implicit — a list with no sublists just sums its numbers and returns."
   },
   {
    "q": "When would you choose iteration over recursion?",
    "a": "For flat, sequential work (summing a list, a simple loop) iteration is clearer and avoids Python's ~1000-frame recursion limit and per-call overhead. Recursion earns its keep on naturally nested structures — trees, nested lists, file systems — where the recursive shape mirrors the data."
   }
  ]
 },
 "py-ip-07": {
  "intro": "This is the dress rehearsal: a timed, analyst-flavored problem set where you pick the right pattern (count? hash? sort? string?) before writing a line, then state Big-O out loud — exactly how a real screen runs.",
  "teach": "Live coding is graded on *approach*, not just a passing function. The winning move is to **name the pattern first**: is this a counting problem, a hashing problem (trade space for speed), a sorting problem, or a string-scan? Saying that out loud signals you've seen the family before.\n\nThis set has four customer-analytics problems: (1) **churn rate** from a list of 0/1 flags — pure counting, `sum/len`, O(n). (2) **top-3 segments by revenue** — aggregate into a dict, then `sorted(...)[:3]`, O(n log n). (3) **two campaigns whose budgets sum to a cap** — the two-sum hashing pattern, store `seen` values in a set/dict for O(n). (4) **palindrome customer-ID** — string scan with `s == s[::-1]`, O(n).\n\nAlways narrate **complexity** after coding: state time and space, and whether you could do better. The two-sum is the showpiece — the naive double loop is O(n^2), and the hash-set version is O(n) time / O(n) space. Knowing that trade-off cold is the single most-tested idea.\n\nFinally, **mention edge cases**: empty input, ties, a single element, no valid pair. Interviewers care that you'd test them even if you don't write every test.",
  "showCode": "# Pattern 1: churn rate from 0/1 flags (counting, O(n))\nflags = [1, 0, 0, 1, 1, 0, 0, 0]\nchurn_rate = sum(flags) / len(flags) if flags else 0.0\nprint(round(churn_rate, 3))   # 0.375",
  "showExplain": "`sum(flags)` counts the 1s (churned), divided by total — 3/8 = 0.375. The `if flags` guards the empty-input edge case.",
  "doPrompt": "Solve the two-sum variant: return indices of two campaigns whose budgets sum to `cap`, in one pass. Name the pattern and state Big-O. Hint: store `seen[value]=index` and check `cap - value` each step.",
  "starterCode": "def two_campaigns(budgets, cap):\n    # pattern: hashing. one pass, store value->index in `seen`\n    seen = {}\n    # TODO: for i, b in enumerate(budgets): check cap-b in seen\n    return None\n\nprint(two_campaigns([200, 450, 300, 550], 750))  # (1, 2)",
  "solution": "def two_campaigns(budgets, cap):\n    seen = {}                       # value -> index\n    for i, b in enumerate(budgets):\n        need = cap - b\n        if need in seen:\n            return (seen[need], i)\n        seen[b] = i\n    return None                     # no pair -> edge case\n\nprint(two_campaigns([200, 450, 300, 550], 750))  # (1, 2): 450+300\nprint(two_campaigns([100, 200], 999))            # None\n# Pattern: hashing. Time O(n), space O(n).",
  "keyTakeaways": [
   "Pick the pattern first — counting, hashing, sorting, or string — and say it out loud before coding.",
   "Two-sum is the showpiece: hash set turns the O(n^2) double loop into O(n) time / O(n) space.",
   "Always state time AND space complexity after you finish, and whether it can be improved.",
   "Top-N from raw rows = aggregate into a dict, then `sorted(...)[:N]` (O(n log n)).",
   "Call out edge cases — empty input, ties, single element, no valid pair — even if you don't write every test."
  ],
  "qa": [
   {
    "q": "Talk me through your approach before you start coding.",
    "a": "Restate the problem and the input/output, classify the pattern (counting / hashing / sorting / string / two-pointer), state the brute-force and whether a hash or sort improves it, then name edge cases (empty, ties, one element). Only then write code — narrating keeps the interviewer aligned and shows structured thinking."
   },
   {
    "q": "What's the time and space complexity of your solution?",
    "a": "For two-sum it's O(n) time and O(n) space — one pass storing seen values in a hash. Counting churn rate is O(n) time, O(1) extra space. Top-3 segments is O(n) to aggregate plus O(n log n) to sort. Always pair the time bound with the space cost of any dict/set you introduced."
   },
   {
    "q": "Can you make it faster, and what would you trade?",
    "a": "Usually you trade space for time: the O(n^2) nested-loop two-sum becomes O(n) by spending O(n) memory on a hash set. For Top-N over huge data, `heapq.nlargest` cuts sorting from O(n log n) to O(n log N). The honest answer is naming the trade-off, not just claiming 'faster.'"
   },
   {
    "q": "How would you test this with edge cases (empty input, ties, one element)?",
    "a": "Empty list → return a safe default (0.0 churn, None for no pair) instead of crashing on divide-by-zero or an empty sort. Single element → two-sum has no pair, returns None. Ties → confirm the sort's tie-breaker is deterministic. I'd add one assert per case so a regression is caught immediately."
   },
   {
    "q": "How do you decide which pattern a problem needs?",
    "a": "Look at the verb and the data shape: 'how many / what rate' → counting; 'find a pair / does X exist' → hashing (set/dict); 'top-N / rank / order' → sorting; 'reverse / palindrome / first unique char' → string scan; 'sorted array, find pair/merge' → two-pointer. Matching the cue to the family is faster than reinventing the approach each time."
   }
  ]
 },
 "ml-f01": {
  "intro": "Every ML project — churn, LTV, fraud — runs the same 7-step loop. Once you see it as one mental model, every new problem stops being scary and starts being a checklist.",
  "teach": "Think of ML as a repeatable pipeline, not a one-off script. The loop is: **EDA → clean → feature-engineering → split → train → evaluate → iterate**. The first three steps are where you spend 70-80% of your time (the data is always messier than the model); the last four are mostly the same 6 lines of scikit-learn code regardless of the problem.\n\nThe part that surprises analysts coming from SQL is how *small* the modeling code is. The whole train-and-predict step is always the same shape: `model = SomeModel()`, then `model.fit(X_train, y_train)`, then `model.predict(X_test)`. Whether you're predicting house prices with `LinearRegression` or churn with `LogisticRegression`, that skeleton never changes — you just swap the model class and the metric.\n\nThe single most important habit is the **train/test split before you fit**. You train on one slice of customers and evaluate on a slice the model has never seen, so your score estimates real-world performance instead of memorization. The `iterate` arrow is what makes it a loop: a weak score sends you back to feature-engineering, not to a fancier algorithm.\n\nMental model for a churn project: EDA (`df.describe()`, `value_counts()` on Churn) → clean (fix the blank `TotalCharges`) → features (one-hot Contract, derive tenure buckets) → split (70/30) → train (`LogisticRegression().fit`) → evaluate (recall on churners) → iterate (add features, retune).",
  "showCode": "from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import r2_score\n\n# load: think of this as a 'customer LTV' table (X = features, y = target)\nX, y = load_diabetes(return_X_y=True)\n\n# split -> train -> predict -> evaluate (the loop's last 4 steps)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression()\nmodel.fit(Xtr, ytr)\npred = model.predict(Xte)\nprint('R2 on unseen data:', round(r2_score(yte, pred), 3))",
  "showExplain": "Those 6 lines ARE the modeling half of the loop. R2 ~0.45 is computed on the test slice the model never saw — that's your honest performance estimate, not a memorized score.",
  "doPrompt": "Run the identical 6-line sklearn loop on a different bundled dataset (load_wine) to prove the skeleton is dataset-agnostic. Hint: it's a classifier, so swap LinearRegression -> LogisticRegression and r2_score -> accuracy_score.",
  "starterCode": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_wine(return_X_y=True)\n# hint: same skeleton — split, then model = ...; model.fit(...); model.predict(...)\n# TODO: split 70/30 with random_state=0\n# TODO: fit LogisticRegression(max_iter=5000) and predict on the test set\n# TODO: print accuracy_score(yte, pred)",
  "solution": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_wine(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LogisticRegression(max_iter=5000)\nmodel.fit(Xtr, ytr)\npred = model.predict(Xte)\nprint('accuracy on unseen data:', round(accuracy_score(yte, pred), 3))",
  "keyTakeaways": [
   "The ML loop is 7 steps: EDA -> clean -> feature-eng -> split -> train -> evaluate -> iterate.",
   "The modeling code is always the same shape: model = X(); model.fit(X_train, y_train); model.predict(X_test).",
   "Always split before you fit — evaluate on data the model never saw, or your score is fiction.",
   "80% of real effort is the data steps (EDA/clean/features), not the algorithm.",
   "'Iterate' means a weak score usually sends you back to better features, not a fancier model."
  ],
  "qa": [
   {
    "q": "Walk me through your end-to-end ML process.",
    "a": "I run a fixed 7-step loop: EDA to understand the data, cleaning (types, nulls, dupes), feature engineering, a train/test split, training the model, evaluating with a metric that fits the business goal, then iterating. For a churn project that's: explore churn rate and drivers, fix messy columns, encode categoricals and derive tenure buckets, do a stratified 70/30 split, fit a logistic baseline, check recall on churners, and loop back to add features."
   },
   {
    "q": "Where do you spend the most time on a real project, and why?",
    "a": "The data steps — EDA, cleaning, and feature engineering — easily 70-80% of the time. The sklearn fit/predict is only about 6 lines and rarely the bottleneck. Real data has hidden nulls (like Telco's blank TotalCharges stored as strings), wrong dtypes, and leakage risks, and feature quality drives accuracy far more than the choice of algorithm."
   },
   {
    "q": "Why split into train and test instead of just fitting on everything?",
    "a": "Because a model can memorize the data it's trained on, so scoring it on that same data overstates real performance. Holding out a test slice gives an honest estimate of how it'll do on new customers — the only number that matters in production."
   }
  ]
 },
 "ml-f02": {
  "intro": "The fastest way to ship a model that looks amazing in the notebook and flops in production is data leakage. The classic version — scaling before you split — is a one-line mistake that silently inflates every score.",
  "teach": "**Train/test split** holds out a slice of data the model never trains on, so your evaluation estimates real-world performance. The catch: *any* preprocessing that learns from data — scaling, imputing a mean, target encoding, even picking which features to keep — must be fit on the **training set only**. If it sees the test set, information about the answers leaks backward into training and your score becomes fiction.\n\nThe textbook leak is the scaler. `StandardScaler` learns a mean and standard deviation. If you call `scaler.fit_transform(X)` on the *full* dataset before splitting, the training data has already 'seen' the test set's distribution. The fix is a strict order: `scaler.fit_transform(X_train)` to learn AND apply on train, then `scaler.transform(X_test)` to apply the train-learned numbers to test. **Never** `.fit` on test.\n\n**Stratify** keeps the class balance identical in both halves. Churn is imbalanced — about 26.5% in Telco. A plain random split can hand you a test set with, say, 22% churn just by luck, making your recall numbers noisy and not comparable across runs. `train_test_split(..., stratify=y)` forces both halves to keep that 26.5% rate, so the split is fair and reproducible.\n\nRule of thumb to repeat in interviews: **split first, then everything else — fit on train, apply to test.**",
  "showCode": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\n# tiny 'monthly_charges' column with a churn label\nX = np.array([[10.],[12.],[11.],[200.],[13.],[12.]])\ny = np.array([0,0,0,1,0,0])  # imbalanced: one churner\n\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.34, random_state=1)\n\n# LEAK: fit on all data -> mean includes the test rows\nbad = StandardScaler().fit(X).mean_[0]\n# CORRECT: fit on train only\ngood = StandardScaler().fit(Xtr).mean_[0]\nprint('leaked mean (all data):', round(bad,1), '| correct mean (train only):', round(good,1))",
  "showExplain": "The two means differ — the leaked scaler baked test-set info into its parameters. In real models that gap quietly inflates your test score.",
  "doPrompt": "Do a correct stratified split on load_breast_cancer and confirm the positive-class rate is nearly identical in train and test. Hint: pass stratify=y, then compare ytr.mean() to yte.mean().",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)\nprint('full positive rate:', round(y.mean(), 3))\n# hint: stratify=y forces both halves to keep the same class balance\n# TODO: 70/30 split with stratify=y, random_state=0\n# TODO: print ytr.mean() and yte.mean() rounded to 3 — they should match closely",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)\nprint('full positive rate:', round(y.mean(), 3))\nXtr, Xte, ytr, yte = train_test_split(\n    X, y, test_size=0.3, random_state=0, stratify=y)\nprint('train positive rate:', round(ytr.mean(), 3))\nprint('test positive rate:', round(yte.mean(), 3))",
  "keyTakeaways": [
   "Data leakage = test-set information sneaking into training; it inflates scores that then collapse in production.",
   "Fit scalers/imputers/encoders on TRAIN only: scaler.fit_transform(X_train), then scaler.transform(X_test).",
   "Split first, preprocess second — that ordering prevents the most common leak.",
   "Stratify on the label for imbalanced problems so both halves keep the same class rate (e.g. Telco's 26.5% churn).",
   "Set random_state so splits are reproducible and runs are comparable."
  ],
  "qa": [
   {
    "q": "What is data leakage and how do you prevent it?",
    "a": "Leakage is when information from outside the training set (the test set, or the target itself) influences the model, so it looks great in evaluation but fails on new data. Prevent it by splitting first and fitting every learned preprocessing step — scaler, imputer, encoder — on training data only, then merely applying it to test. Wrapping steps in a sklearn Pipeline makes this automatic."
   },
   {
    "q": "Why stratify a split? When does a random split go wrong?",
    "a": "Stratifying keeps the class proportions the same in train and test. On imbalanced data like 26.5% churn, a plain random split can land a test set with a noticeably different churn rate by chance, making metrics like recall noisy and runs non-comparable. The rarer the positive class (fraud especially), the more stratification matters."
   },
   {
    "q": "Should you fit the scaler before or after the split?",
    "a": "After. Fit it on the training set only — scaler.fit_transform(X_train) — then transform the test set with that same fitted scaler. Fitting before the split lets the test distribution leak into the scaler's mean and standard deviation, contaminating the model."
   }
  ]
 },
 "ml-f03": {
  "intro": "A single train/test split is one roll of the dice — your 0.81 accuracy might be 0.76 or 0.85 next seed. K-fold cross-validation rolls the dice K times and reports the average AND the spread, so you know if the model is genuinely good or just lucky.",
  "teach": "**K-fold cross-validation** slices the data into K equal folds. It trains on K-1 of them and tests on the held-out fold, then rotates so every fold gets a turn as the test set. You end up with K scores. Their **mean** is a more stable performance estimate than any one split, and their **standard deviation** tells you how sensitive the model is to which rows it saw — high std = fragile/noisy, low std = trustworthy.\n\nWhy bother over a single split? One split is high-variance: change the random seed and the number moves. If you report '0.81 accuracy' from one split, you can't tell whether the truth is 0.78 ± 0.05 or 0.81 ± 0.01. CV turns a point estimate into a range you can defend in a review.\n\nThe scikit-learn gotcha is the **sign convention**. `cross_val_score` always treats higher = better, so error metrics are returned **negated**: `scoring='neg_mean_squared_error'` gives you negative MSE. To get RMSE you flip the sign back and square-root: `rmse = np.sqrt(-scores)`. Forgetting the minus sign produces a `nan` from the square root — a classic head-scratcher.\n\nFor classification with imbalance, use **stratified** K-fold (the default for classifiers in sklearn) so each fold keeps the class balance. Use **GroupKFold** when rows aren't independent — e.g. multiple transactions per customer — so the same customer never appears in both train and test within a fold.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_diabetes(return_X_y=True)  # treat as an LTV regression\nm = LinearRegression()\n\n# note the minus: cross_val_score returns NEGATIVE MSE (higher=better)\nrmse = np.sqrt(-cross_val_score(m, X, y, scoring='neg_mean_squared_error', cv=5))\nprint('per-fold RMSE:', np.round(rmse, 1))\nprint('mean RMSE:', round(rmse.mean(),1), '+/- std:', round(rmse.std(),1))",
  "showExplain": "Five folds, five RMSEs. The mean is your estimate; the std (the spread) tells you how much that number wobbles fold-to-fold — a single split would hide that.",
  "doPrompt": "Run 5-fold CV on a logistic churn-style classifier (load_breast_cancer) and report mean accuracy ± std. Hint: scoring='accuracy', no minus sign needed since higher is already better.",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_breast_cancer(return_X_y=True)\nm = LogisticRegression(max_iter=5000)\n# hint: accuracy is already higher-is-better, so NO minus sign here\n# TODO: scores = cross_val_score(m, X, y, scoring='accuracy', cv=5)\n# TODO: print per-fold scores, then mean and std",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_breast_cancer(return_X_y=True)\nm = LogisticRegression(max_iter=5000)\nscores = cross_val_score(m, X, y, scoring='accuracy', cv=5)\nprint('per-fold accuracy:', np.round(scores, 3))\nprint('mean acc:', round(scores.mean(),3), '+/- std:', round(scores.std(),3))",
  "keyTakeaways": [
   "K-fold trains on K-1 folds and tests on the held-out fold, rotating so every row is tested once.",
   "Report the MEAN (stable estimate) AND the STD (stability) across folds, not a single-split number.",
   "cross_val_score negates error metrics: use scoring='neg_mean_squared_error' and rmse = np.sqrt(-scores).",
   "Use stratified K-fold for imbalanced classification; use GroupKFold when rows share an entity (e.g. same customer).",
   "A single split is high-variance; CV is how you turn a lucky/unlucky number into a defensible range."
  ],
  "qa": [
   {
    "q": "Why cross-validate instead of one train/test split?",
    "a": "A single split is one noisy sample — the score swings with the random seed. K-fold averages over K different held-out sets, giving a more stable estimate plus a standard deviation that quantifies how much the score wobbles. It also uses the data more efficiently since every row serves as test exactly once."
   },
   {
    "q": "What does the std across folds tell you?",
    "a": "It measures stability. A low std means the model performs consistently regardless of which rows it trained on — trustworthy. A high std means it's sensitive to the data sample, which signals overfitting, a too-small dataset, or an unstable model. I'd report mean ± std, e.g. 0.81 ± 0.01 is far more reassuring than 0.81 ± 0.06."
   },
   {
    "q": "When would you use stratified K-fold or group K-fold?",
    "a": "Stratified K-fold for imbalanced classification — it keeps each fold's class balance equal to the whole, so folds are comparable (sklearn uses it by default for classifiers). Group K-fold when rows aren't independent, like multiple sessions or transactions per customer: it keeps all of one customer's rows in the same fold so the model can't 'cheat' by seeing that customer in both train and test."
   }
  ]
 },
 "ml-f04": {
  "intro": "A regression model spits out RMSE, MAE, and R². If you can't say what each one means to a stakeholder — and which to optimize — you can't defend your model. Here's how to read all three off the same predictions.",
  "teach": "Three metrics, three jobs. **MAE** (mean absolute error) is the average size of your miss in the target's own units: 'on average we're off by $X.' It treats every error equally. **RMSE** (root mean squared error) squares errors before averaging, so big misses count disproportionately — it **punishes outliers** harder than MAE. If RMSE is much larger than MAE, you have a few large errors dragging it up. Both are in the units of the target, so they're directly interpretable.\n\n**R²** is unitless: the fraction of variance in the target your model explains, where 1.0 is perfect and 0.0 is no better than always predicting the mean. R²=0.576 means 'the model explains about 58% of the variation in the outcome; the rest is noise or missing drivers.' That's the stakeholder translation — not '58% accurate.'\n\n**Yes, R² can be negative.** It happens when the model predicts worse than just guessing the mean every time (common on a test set with a badly overfit or mis-specified model). Negative R² is a red flag that the model is actively unhelpful.\n\nWhich to optimize? Use **MAE** when all errors are equally costly and you want robustness to outliers (e.g. typical LTV prediction). Use **RMSE** when large errors are disproportionately bad (e.g. badly under-forecasting a few whales). Report R² alongside to communicate explanatory power. The sklearn trap: `mean_squared_error` returns MSE, so `rmse = np.sqrt(mean_squared_error(y, yhat))`.",
  "showCode": "import numpy as np\nfrom sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score\n\n# 5 predicted vs actual customer LTVs ($)\ny    = np.array([100, 200, 150, 300, 250])\nyhat = np.array([110, 190, 130, 500, 240])  # one big miss at index 3\n\nmae  = mean_absolute_error(y, yhat)\nrmse = np.sqrt(mean_squared_error(y, yhat))   # sqrt of MSE\nr2   = r2_score(y, yhat)\nprint('MAE :', round(mae,1))      # avg miss in $\nprint('RMSE:', round(rmse,1))     # > MAE because of the $200 miss\nprint('R2  :', round(r2,3))       # fraction of variance explained",
  "showExplain": "RMSE (~93) sits well above MAE (~50) because the single $200 miss gets squared — that gap is the tell that outliers dominate. R²~0.40 means the model explains ~40% of LTV variance.",
  "doPrompt": "Fit LinearRegression on load_diabetes, predict on a test split, and report MAE, RMSE, and R². Hint: rmse = np.sqrt(mean_squared_error(yte, pred)).",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score\n\nX, y = load_diabetes(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression().fit(Xtr, ytr)\npred = model.predict(Xte)\n# hint: RMSE is the sqrt of MSE — there's no direct rmse function\n# TODO: compute and print MAE, RMSE, R2 on (yte, pred)",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score\n\nX, y = load_diabetes(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression().fit(Xtr, ytr)\npred = model.predict(Xte)\nprint('MAE :', round(mean_absolute_error(yte, pred), 1))\nprint('RMSE:', round(np.sqrt(mean_squared_error(yte, pred)), 1))\nprint('R2  :', round(r2_score(yte, pred), 3))",
  "keyTakeaways": [
   "MAE = average error in the target's units, all misses weighted equally; robust to outliers.",
   "RMSE squares errors first, so it punishes big misses harder — RMSE >> MAE signals outlier-driven errors.",
   "R² is unitless = fraction of variance explained; 0.576 means 'explains ~58% of the variation,' not '58% accurate.'",
   "R² CAN be negative — it means the model predicts worse than always guessing the mean.",
   "sklearn has no rmse function: rmse = np.sqrt(mean_squared_error(y, yhat))."
  ],
  "qa": [
   {
    "q": "RMSE vs MAE — when do you prefer each?",
    "a": "MAE when every error is equally costly and you want robustness to outliers — it reports the typical miss in dollars. RMSE when large errors are disproportionately bad, because squaring makes big misses dominate. For example, if badly under-forecasting a few high-LTV 'whale' customers is far worse than small misses everywhere, optimize RMSE; if you just want the average miss low, use MAE."
   },
   {
    "q": "What does R²=0.58 actually mean?",
    "a": "It means the model explains about 58% of the variance in the target — 58% of why customers differ in the outcome is captured by the features, and the remaining 42% is noise or drivers you don't have. To a stakeholder I'd phrase it as 'the model accounts for a bit more than half of the variation,' never as '58% accurate.'"
   },
   {
    "q": "Can R² be negative?",
    "a": "Yes. R² is negative when the model does worse than a trivial baseline that always predicts the mean of the target. On a held-out test set this is a clear warning sign — usually a badly overfit or mis-specified model — telling you the model is actively unhelpful and you should rethink features or the approach."
   }
  ]
 },
 "ml-f05": {
  "intro": "On a churn or fraud problem, accuracy is a liar — a model that predicts 'nobody churns' can score 73% and catch zero churners. The confusion matrix is the one table that tells you what your model actually does.",
  "teach": "Every binary classifier sorts predictions into four buckets, laid out as a 2x2 **confusion matrix**. For churn (1 = churned): **TP** (predicted churn, did churn), **FP** (predicted churn, stayed — a false alarm), **FN** (predicted stay, actually churned — a miss), **TN** (predicted stay, stayed). Three metrics fall straight out of those four numbers.\n\n**Precision = TP / (TP + FP)** — of everyone you flagged, what fraction were right? **Recall = TP / (TP + FN)** — of everyone who actually churned, what fraction did you catch? They trade off: flag more aggressively and recall rises but precision drops. **F1** is their harmonic mean (one number when you care about both). **AUC** summarizes performance across all thresholds — 0.5 is a coin flip, 1.0 is perfect; 0.83 means the model ranks a random churner above a random stayer 83% of the time.\n\nWhy accuracy lies: if 26% of customers churn, a model that always says 'stay' is 74% accurate and useless — its churn **recall is 0**. That's the trap. Always compare your model's accuracy to the **majority-class baseline** (here ~74%), and read recall on the class you care about. A logistic model can post 0.81 accuracy yet catch only 56% of churners (recall 0.56) — the accuracy hides the misses.\n\nRule of thumb: report precision/recall on the **positive (rare) class**, not overall accuracy, whenever the classes are imbalanced — which churn, fraud, and default always are.",
  "showCode": "import numpy as np\nfrom sklearn.metrics import confusion_matrix\n\n# 1 = churned, 0 = stayed (10 customers, 30% churn)\ny_true = np.array([1,1,1,0,0,0,0,0,0,0])\ny_pred = np.array([1,0,1,0,1,0,0,0,0,0])  # model's calls\n\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(\"TN FP FN TP =\", tn, fp, fn, tp)\nprint(\"precision =\", tp/(tp+fp))   # of flagged, % right\nprint(\"recall    =\", tp/(tp+fn))   # of churners, % caught",
  "showExplain": "TP=2, FP=1, FN=1, TN=6. Precision 0.67 (2 of 3 flags were real churners), recall 0.67 (caught 2 of 3 actual churners). The 1 FN is a churner the model missed — exactly what accuracy alone would hide.",
  "doPrompt": "Train logistic regression on the breast_cancer dataset, then print accuracy AND precision/recall/F1 for the positive class. Compare accuracy to the majority-class baseline. Hint: baseline = max(class share) = max(y.mean(), 1 - y.mean()).",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score, f1_score\n\nX, y = load_breast_cancer(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# hint: fit, then score + precision/recall/f1; compare acc to majority baseline\nm = LogisticRegression(max_iter=5000).fit(Xtr, ytr)\n# TODO: print acc, baseline, precision, recall, f1\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score, f1_score\n\nX, y = load_breast_cancer(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\nm = LogisticRegression(max_iter=5000).fit(Xtr, ytr)\np = m.predict(Xte)\n\nbaseline = max(yte.mean(), 1 - yte.mean())\nprint(\"accuracy =\", round(m.score(Xte, yte), 3))\nprint(\"baseline =\", round(baseline, 3))      # always-predict-majority\nprint(\"precision=\", round(precision_score(yte, p), 3))\nprint(\"recall   =\", round(recall_score(yte, p), 3))\nprint(\"f1       =\", round(f1_score(yte, p), 3))\n# acc ~0.93 beats the ~0.63 baseline; recall ~0.94 means few missed positives",
  "keyTakeaways": [
   "The confusion matrix (TP/FP/FN/TN) is the source of every classification metric — read it first.",
   "Precision = of flagged, how many right; Recall = of actual positives, how many caught. They trade off.",
   "Accuracy lies on imbalanced data — always compare to the majority-class baseline and read recall on the rare class.",
   "AUC measures ranking quality across all thresholds; 0.5 = random, 0.83 = ranks a random positive above a random negative 83% of the time.",
   "For churn/fraud, report precision/recall on the positive class, not overall accuracy."
  ],
  "qa": [
   {
    "q": "Why is accuracy misleading for churn/fraud?",
    "a": "Because the positive class is rare. If only 26% churn, a model that predicts 'nobody churns' is 74% accurate but catches zero churners (recall 0). High accuracy can entirely hide that the model misses the cases you actually care about — always check recall on the rare class and compare to the majority-class baseline."
   },
   {
    "q": "Precision vs recall — give a business example of each mattering more.",
    "a": "Recall matters most when a miss is expensive: catching churners before they leave, or fraud before money is lost — you'd tolerate false alarms to avoid misses. Precision matters most when acting on a flag is expensive or annoying: spam filtering (a real email in the spam folder is worse than a spam in the inbox), so you want flagged items to truly be positive."
   },
   {
    "q": "What is AUC and what does 0.83 mean?",
    "a": "AUC is the area under the ROC curve — the probability the model ranks a random positive above a random negative. It's threshold-independent: 0.5 is a coin flip, 1.0 is perfect. 0.83 means that 83% of the time it scores an actual churner higher than an actual stayer, i.e. good but not great separation."
   },
   {
    "q": "How do you derive precision and recall from a confusion matrix?",
    "a": "Precision = TP / (TP + FP): of everything predicted positive, the share that's truly positive. Recall = TP / (TP + FN): of everything actually positive, the share you caught. FP is a false alarm, FN is a miss."
   }
  ]
 },
 "ml-f06": {
  "intro": "The same model can save the company money or waste it — and the only thing you changed was the cutoff. The decision threshold, not the algorithm, sets how many churners you catch and how many false alarms you pay for.",
  "teach": "A classifier outputs a **probability** (`predict_proba`), but a decision needs a yes/no. The **threshold** is the line: `y_pred = (proba >= t)`. Lower the threshold and you flag more customers — recall goes up, but precision goes down (more false alarms). Raise it and the opposite happens. Default `0.5` is almost never the business-optimal choice.\n\nThe right way to pick `t` is **expected value**, not a metric. Assign dollars to outcomes. For retention: a **true catch** is worth the value you save by keeping a churner (say $500); a **false alarm** costs the retention offer you wasted on someone who'd have stayed (say $50). Then **Net = caught × save − false_alarms × offer**. Sweep thresholds, compute net at each, pick the max.\n\nThis reframes the precision/recall trade-off in money. A low threshold catches almost everyone (high recall) but burns offers on stayers; a high threshold is precise but lets churners slip. The profit-max point sits wherever the marginal value of one more catch equals the marginal cost of the extra false alarms it brings — and that depends entirely on your save/offer ratio. When saving a customer is worth 10x the offer cost, you'll set the threshold *low* and accept false alarms.\n\nThis is also how you break ties: **two models with the same AUC can have very different net value** at the threshold you'd actually deploy, because AUC averages over all thresholds and you only ship one.",
  "showCode": "import numpy as np\n# predicted churn prob + truth for 10 customers\nproba = np.array([.05,.2,.35,.45,.55,.6,.7,.8,.9,.95])\ny     = np.array([ 0,  0,  1,  0,  1,  0, 1, 1, 1, 1])\nsave, offer = 500, 50   # $ saved per catch, $ wasted per false alarm\n\nfor t in [0.3, 0.5, 0.7]:\n    pred = (proba >= t).astype(int)\n    caught       = ((pred==1) & (y==1)).sum()\n    false_alarms = ((pred==1) & (y==0)).sum()\n    net = caught*save - false_alarms*offer\n    print(f\"t={t}: caught={caught} false={false_alarms} net=${net}\")",
  "showExplain": "t=0.3 nets $2900 (6 caught, 2 false alarms), beating t=0.5 ($2450) and t=0.7 ($2000). Because saving a customer ($500) dwarfs a wasted offer ($50), the lower, more aggressive threshold wins — exactly what plain accuracy would never tell you.",
  "doPrompt": "Sweep thresholds 0.1→0.9 on the same proba/y arrays and find the profit-max threshold for save=$500, offer=$50. Then re-run with offer=$300 and watch the optimal threshold rise. Hint: collect net for each t in a list, then pick the t with max net.",
  "starterCode": "import numpy as np\nproba = np.array([.05,.2,.35,.45,.55,.6,.7,.8,.9,.95])\ny     = np.array([ 0,  0,  1,  0,  1,  0, 1, 1, 1, 1])\n\ndef best_threshold(save, offer):\n    results = []\n    for t in np.arange(0.1, 0.95, 0.1):\n        pred = (proba >= t).astype(int)\n        # TODO: caught, false_alarms, net -> results.append((t, net))\n        pass\n    # hint: max(results, key=lambda r: r[1])\n    return None\n\nprint(best_threshold(500, 50))\nprint(best_threshold(500, 300))",
  "solution": "import numpy as np\nproba = np.array([.05,.2,.35,.45,.55,.6,.7,.8,.9,.95])\ny     = np.array([ 0,  0,  1,  0,  1,  0, 1, 1, 1, 1])\n\ndef best_threshold(save, offer):\n    results = []\n    for t in np.arange(0.1, 0.95, 0.1):\n        pred = (proba >= t).astype(int)\n        caught       = ((pred==1) & (y==1)).sum()\n        false_alarms = ((pred==1) & (y==0)).sum()\n        net = caught*save - false_alarms*offer\n        results.append((round(t,1), int(net)))\n    return max(results, key=lambda r: r[1])\n\nprint(best_threshold(500, 50))    # cheap offers -> low threshold, flag widely\nprint(best_threshold(500, 300))   # pricey offers -> higher threshold, be choosy\n# raising the false-alarm cost pushes the optimal threshold up",
  "keyTakeaways": [
   "The threshold, not the algorithm, sets your catch rate — default 0.5 is rarely optimal.",
   "Lowering the threshold raises recall and lowers precision (more false alarms); raising it does the reverse.",
   "Pick the threshold by expected value: Net = caught × save − false_alarms × offer, then take the max over a sweep.",
   "The optimal threshold depends on the save/offer ratio — cheap interventions justify aggressive (low) thresholds.",
   "Two models with equal AUC can differ in deployed net value, because you ship one threshold, not the whole curve."
  ],
  "qa": [
   {
    "q": "How do you choose a classification threshold?",
    "a": "Not by leaving it at 0.5. Assign dollar values to outcomes — value saved per true catch, cost per false alarm — then sweep thresholds and pick the one that maximizes Net = caught × save − false_alarms × offer. The optimal cutoff falls out of the business economics, not a metric."
   },
   {
    "q": "Two models have the same AUC — how do you pick between them?",
    "a": "AUC averages performance over all thresholds, but you deploy only one. Pick the threshold you'd actually use, then compare the models on the business metric there — expected net value, or precision at the recall you need. The one that makes more money (or hits the operating point you require) wins, even at identical AUC."
   },
   {
    "q": "How do you turn a probability model into a business decision?",
    "a": "Get probabilities with predict_proba, choose a threshold by expected value (weighing the cost of a false alarm against the value of a true catch), then act on customers above that line — e.g. send a retention offer. The probability is the input; the threshold plus the cost structure is the decision rule."
   },
   {
    "q": "Why might the profit-max threshold be far below 0.5?",
    "a": "When a true catch is worth far more than a false alarm costs (e.g. saving a $500 customer vs. a $50 offer), each extra catch pays for many wasted offers, so you flag aggressively with a low threshold. The cheaper and more valuable the intervention, the lower the optimal cutoff."
   }
  ]
 },
 "ml-f07": {
  "intro": "Linear regression, logistic regression, and every neural net learn the same way: roll downhill. Gradient descent is that downhill walk — and the learning rate decides whether you reach the bottom, crawl, or fly off the cliff.",
  "teach": "Training a model = minimizing a **cost function** J (how wrong the model is). Gradient descent finds the minimum by repeatedly stepping **opposite the gradient** (the slope), because the gradient points uphill. The update is one line: **`x = x - lr * gradient(x)`**, looped until the cost stops changing.\n\nThe **learning rate (lr)** is the step size, and it's the knob that matters most. **Too small** (0.01): you converge correctly but painfully slowly — may not arrive in your iteration budget. **Just right** (0.1–0.5): smooth, fast descent to the minimum. **Too large** (>1 here): you overshoot the bottom each step and the cost *diverges* — values explode toward infinity. There's no universal 'good' lr; it depends on the curvature of J, which is why people tune it.\n\nThink of J as a valley. The gradient tells you which way is downhill and how steep. A sensible step glides toward the floor; a giant step launches you up the far wall higher than you started, then higher still next time. That blow-up is the single most common training failure, and the fix is almost always 'lower the learning rate.'\n\n**Variants** differ only in how much data you use per gradient: **batch** (all rows — accurate, slow), **stochastic/SGD** (one row — noisy, fast), **mini-batch** (a small chunk — the practical default that powers deep learning).",
  "showCode": "# minimize J(x) = (x-5)^2 + 3  ->  gradient = 2*(x-5), true min at x=5\ndef grad(x):\n    return 2*(x - 5)\n\nfor lr in [0.01, 0.1, 0.5, 1.05]:\n    x = 0.0\n    for _ in range(50):\n        x = x - lr*grad(x)      # the one update rule\n    print(f\"lr={lr}: x={x:.3f}\")",
  "showExplain": "lr=0.01 stalls at 3.18 (too slow, didn't reach 5 in 50 steps), lr=0.1 and 0.5 nail x=5.000, and lr=1.05 diverges to -582 — overshooting worse every step. Same algorithm, four outcomes, decided entirely by the step size.",
  "doPrompt": "Modify the loop to record the cost J(x) at every step for lr=0.1 and lr=1.05, and print the first 5 cost values of each. Confirm one decreases and one explodes. Hint: J = (x-5)**2 + 3; append it inside the loop before updating x.",
  "starterCode": "def grad(x):\n    return 2*(x - 5)\ndef cost(x):\n    return (x - 5)**2 + 3\n\ndef descend(lr, steps=50):\n    x, history = 0.0, []\n    for _ in range(steps):\n        history.append(cost(x))\n        # TODO: update x with the gradient-descent rule\n    return history\n\n# hint: print the first 5 entries of each history\nprint(\"lr=0.1 :\", descend(0.1)[:5])\nprint(\"lr=1.05:\", descend(1.05)[:5])",
  "solution": "def grad(x):\n    return 2*(x - 5)\ndef cost(x):\n    return (x - 5)**2 + 3\n\ndef descend(lr, steps=50):\n    x, history = 0.0, []\n    for _ in range(steps):\n        history.append(cost(x))\n        x = x - lr*grad(x)      # step downhill\n    return history\n\nprint(\"lr=0.1 :\", [round(c,2) for c in descend(0.1)[:5]])   # 28 -> ... shrinking toward 3\nprint(\"lr=1.05:\", [round(c,2) for c in descend(1.05)[:5]])  # grows each step -> diverges",
  "keyTakeaways": [
   "Gradient descent minimizes the cost by stepping opposite the gradient: x = x - lr * gradient(x), repeated.",
   "The same update rule trains linear/logistic regression and neural nets — only the cost function changes.",
   "Learning rate is the key knob: too small = slow/stuck, too large = overshoot and diverge, just right = fast convergence.",
   "Diverging cost (exploding to infinity) almost always means the learning rate is too high — lower it.",
   "Batch (all data), SGD (one row), and mini-batch (a chunk) differ only in how much data per gradient step; mini-batch is the deep-learning default."
  ],
  "qa": [
   {
    "q": "Explain gradient descent in one minute.",
    "a": "It's how models learn: define a cost function measuring error, compute its gradient (the uphill slope) at the current parameters, then step in the opposite direction by `x = x - lr * gradient`. Repeat until the cost stops dropping. You're rolling downhill in the loss landscape toward the minimum-error parameters."
   },
   {
    "q": "What happens if the learning rate is too large? Too small?",
    "a": "Too large: you overshoot the minimum each step and the cost diverges, blowing up toward infinity instead of settling. Too small: you converge correctly but very slowly, and may run out of iterations before reaching the bottom. The fix for divergence is almost always to lower the learning rate."
   },
   {
    "q": "Batch vs stochastic vs mini-batch gradient descent?",
    "a": "They differ in how much data each gradient step uses. Batch uses the entire dataset per step — accurate but slow on big data. Stochastic (SGD) uses one example — fast and noisy, which can help escape shallow minima. Mini-batch uses a small chunk (e.g. 32–256), balancing speed and stability, and is the standard for training neural nets."
   },
   {
    "q": "How do you know when gradient descent has converged?",
    "a": "When the cost stops meaningfully changing between iterations — the gradient is near zero, so steps barely move the parameters. In practice you stop when the cost improvement falls below a small tolerance, or after a fixed number of iterations, or via early stopping on a validation set."
   }
  ]
 },
 "ml-f08": {
  "intro": "Make a model too simple and it ignores the signal; make it too complex and it memorizes the noise. Bias and variance are the two ways to be wrong, and the gap between train and test error tells you which one is hurting you.",
  "teach": "Every model's error splits into **bias** and **variance**. **High bias = underfitting**: the model is too simple to capture the pattern (a straight line through a curve). It's wrong on both train and test, and the two errors are close together but both high. **High variance = overfitting**: the model is so flexible it fits the noise in the training data — train error is tiny but test error is large. The two extremes pull against each other; that's the **bias–variance trade-off**.\n\nThe tell is the **train-vs-test gap**. A small gap with high error → underfit (add complexity). A small train error with a big jump to test error → overfit (reduce complexity or add data/regularization). The sweet spot is the **complexity where test error bottoms out** — beyond it, test error U-turns upward even as train error keeps falling.\n\nYou can watch this directly by fitting polynomials of rising degree to noisy data. Degree 1 is too rigid (underfits); the true degree (here 2) tracks the real curve and minimizes test error; degree 12 wiggles through every noisy point — train error near zero, test error worse. Plotting train and test RMSE against degree shows train sliding down monotonically while test makes its U.\n\n**Fixes for overfitting**: simpler model, more training data, regularization (Ridge/Lasso, dropout), or cross-validation to pick complexity honestly. **Fixes for underfitting**: more complex model, better features, less regularization.",
  "showCode": "import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nfrom sklearn.model_selection import train_test_split\n\nrng = np.random.RandomState(1)\nX = np.sort(rng.rand(40,1)*6 - 3, axis=0)\ny = X[:,0]**2 + rng.randn(40)*1.5        # noisy quadratic\nXtr,Xte,ytr,yte = train_test_split(X,y,test_size=.35,random_state=1)\n\nfor d in [1, 2, 6, 12]:\n    Z = PolynomialFeatures(d).fit(Xtr)\n    m = LinearRegression().fit(Z.transform(Xtr), ytr)\n    tr = mean_squared_error(ytr, m.predict(Z.transform(Xtr)))**0.5\n    te = mean_squared_error(yte, m.predict(Z.transform(Xte)))**0.5\n    print(f\"deg={d}: train_rmse={tr:.2f} test_rmse={te:.2f}\")",
  "showExplain": "Train RMSE falls monotonically (2.83 → 0.78) but test RMSE U-turns: 2.96 (deg1 underfit) → 1.25 (deg2, the sweet spot) → 1.89 (deg12 overfit). The widening train-vs-test gap at high degree is overfitting in plain sight.",
  "doPrompt": "Extend the sweep to degrees 1–10, store train and test RMSE per degree, and print the degree with the lowest test RMSE. Hint: track the best with min over a list of (degree, test_rmse).",
  "starterCode": "import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nfrom sklearn.model_selection import train_test_split\n\nrng = np.random.RandomState(1)\nX = np.sort(rng.rand(40,1)*6 - 3, axis=0)\ny = X[:,0]**2 + rng.randn(40)*1.5\nXtr,Xte,ytr,yte = train_test_split(X,y,test_size=.35,random_state=1)\n\nscores = []\nfor d in range(1, 11):\n    Z = PolynomialFeatures(d).fit(Xtr)\n    m = LinearRegression().fit(Z.transform(Xtr), ytr)\n    # TODO: compute test rmse, append (d, test_rmse) to scores\n# hint: best = min(scores, key=lambda s: s[1])\nprint(scores)",
  "solution": "import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nfrom sklearn.model_selection import train_test_split\n\nrng = np.random.RandomState(1)\nX = np.sort(rng.rand(40,1)*6 - 3, axis=0)\ny = X[:,0]**2 + rng.randn(40)*1.5\nXtr,Xte,ytr,yte = train_test_split(X,y,test_size=.35,random_state=1)\n\nscores = []\nfor d in range(1, 11):\n    Z = PolynomialFeatures(d).fit(Xtr)\n    m = LinearRegression().fit(Z.transform(Xtr), ytr)\n    te = mean_squared_error(yte, m.predict(Z.transform(Xte)))**0.5\n    scores.append((d, round(te, 2)))\n\nbest = min(scores, key=lambda s: s[1])\nprint(\"per-degree test RMSE:\", scores)\nprint(\"best degree:\", best)   # ~degree 2 — matches the true data-generating curve",
  "keyTakeaways": [
   "Error = bias + variance. High bias = underfit (too simple); high variance = overfit (fits the noise).",
   "The train-vs-test gap is the diagnostic: high error with small gap = underfit; tiny train error with a big test jump = overfit.",
   "As complexity rises, train error falls monotonically but test error U-turns — the bottom of the U is the right complexity.",
   "Fix overfitting with a simpler model, more data, or regularization; fix underfitting with more complexity or better features.",
   "Pick complexity by cross-validation, not by train error — train error always favors the most complex model."
  ],
  "qa": [
   {
    "q": "Define bias and variance.",
    "a": "Bias is error from an overly simple model that can't capture the true pattern (underfitting) — it's consistently wrong. Variance is error from an overly flexible model that fits the training noise (overfitting) — it changes a lot with different training samples. Total error trades the two off; the goal is the complexity that minimizes their sum."
   },
   {
    "q": "How do you detect overfitting? How do you fix it?",
    "a": "Detect it by the train-vs-test gap: very low training error but much higher test/validation error means the model memorized noise. Fix it by reducing complexity, adding more training data, applying regularization (Ridge/Lasso, dropout, max_depth), or using cross-validation to choose model complexity honestly."
   },
   {
    "q": "Why does more model complexity eventually hurt?",
    "a": "Past a point, extra flexibility stops fitting real signal and starts fitting the random noise unique to the training set. Train error keeps dropping, but the model generalizes worse, so test error turns back upward — variance grows faster than bias shrinks. That's why the test-error curve is U-shaped in complexity."
   },
   {
    "q": "Why can't you choose model complexity using training error?",
    "a": "Training error falls monotonically as complexity rises, so it always points to the most complex model — straight into overfitting. You need an independent estimate of generalization (a validation set or cross-validation) to see test error U-turn and pick the complexity at the bottom of the U."
   }
  ]
 },
 "ml-f09": {
  "intro": "The same algorithm can go from mediocre to great just by reshaping the inputs you feed it. Feature engineering and scaling are where analysts add the most value before any model is tuned.",
  "teach": "Real columns are rarely model-ready. Three moves cover most cases.\n\n**1. Log-transform skew.** Money columns (spend, LTV, revenue) are right-skewed: a few whales dwarf everyone. Models that assume roughly symmetric inputs get dragged around by those outliers. `np.log1p(x)` compresses the long tail and (unlike plain `log`) safely handles zeros. The skew statistic drops toward 0 as the column becomes more symmetric.\n\n**2. Encode categories.** Text like `contract = month-to-month / one-year / two-year` must become numbers. **One-hot** (`pd.get_dummies`) makes one 0/1 column per category — correct when there's no order. **Label encoding** maps to 0,1,2 — only safe for genuinely ordered categories (or for tree models, which don't read the numbers as magnitudes). Use `drop_first=True` to avoid the redundant column (the dummy-variable trap) for linear/logistic models.\n\n**3. Scale when distance or coefficients care.** `StandardScaler` re-centers each column to mean 0, std 1. This matters for **KNN, SVM, K-Means, and regularized logistic/linear** — anything using distances or penalizing coefficient size, where a column measured in thousands would otherwise dominate one measured in single digits. **Trees and forests don't care** — they split on thresholds, so monotonic rescaling changes nothing. Critical: `fit` the scaler on train only, then `transform` test (fitting on all data leaks).",
  "showCode": "import numpy as np, pandas as pd\n\n# skewed spend + a 3-category channel\ndf = pd.DataFrame({\n    \"spend\":   [10, 12, 15, 9, 800],          # one whale -> right skew\n    \"channel\": [\"email\", \"ads\", \"email\", \"sms\", \"ads\"],\n})\n\ndf[\"log_spend\"] = np.log1p(df[\"spend\"])        # log1p handles 0 safely\ndummies = pd.get_dummies(df[\"channel\"], drop_first=True)  # k-1 cols\n\nprint(\"raw skew :\", round(df[\"spend\"].skew(), 2))\nprint(\"log skew :\", round(df[\"log_spend\"].skew(), 2))\nprint(dummies)",
  "showExplain": "Raw spend is heavily right-skewed (~2.2) thanks to the 800 whale; `log1p` pulls it toward symmetry. `get_dummies(drop_first=True)` turns the 3 channels into 2 clean 0/1 columns the model can read.",
  "doPrompt": "On `load_breast_cancer`, show that scaling matters for logistic regression but log-transform changes one skewed column. Compute 5-fold accuracy unscaled vs StandardScaler-scaled, and log1p the most-skewed feature. Hint: `StandardScaler().fit_transform(X)` then `cross_val_score(LogisticRegression(max_iter=5000), Xs, y, cv=5)`.",
  "starterCode": "import numpy as np, pandas as pd\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\n\n# hint: skew() finds the most-skewed column; log1p compresses it\nskewy = X.skew().idxmax()\nprint(\"most skewed:\", skewy, round(X[skewy].skew(), 2))\n\n# TODO: unscaled 5-fold accuracy\nraw = ...\n# TODO: scaled 5-fold accuracy (fit StandardScaler, then CV)\nscaled = ...\nprint(\"raw   :\", round(raw, 3))\nprint(\"scaled:\", round(scaled, 3))",
  "solution": "import numpy as np, pandas as pd\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\n\nskewy = X.skew().idxmax()                       # most right-skewed feature\nprint(\"most skewed:\", skewy, round(X[skewy].skew(), 2))\nprint(\"after log1p:\", round(np.log1p(X[skewy]).skew(), 2))\n\nm = LogisticRegression(max_iter=5000)\nraw = cross_val_score(m, X, y, cv=5).mean()     # unscaled\nXs = StandardScaler().fit_transform(X)          # center+scale\nscaled = cross_val_score(m, Xs, y, cv=5).mean() # scaled\nprint(\"raw   :\", round(raw, 3))                 # ~0.95\nprint(\"scaled:\", round(scaled, 3))              # ~0.98",
  "keyTakeaways": [
   "`np.log1p` tames right-skewed money columns and handles zeros; check `.skew()` before/after to confirm it moved toward 0.",
   "One-hot (`get_dummies`, no order) vs label encoding (ordered only); use `drop_first=True` for linear/logistic to dodge the dummy trap.",
   "Scaling matters for distance/penalty models (KNN, SVM, K-Means, regularized logistic) and is irrelevant for trees and forests.",
   "Fit the scaler on train, transform test — fitting on all data leaks and inflates your score.",
   "Feature prep often moves the metric more than swapping algorithms."
  ],
  "qa": [
   {
    "q": "Why log-transform a skewed target?",
    "a": "A right-skewed target (like spend or sale price) lets a handful of huge values dominate the loss, so the model chases outliers and underperforms on the typical case. `log1p` compresses the long tail toward symmetry, stabilizes variance, and makes errors more proportional. You predict in log space, then `expm1` back to dollars to report."
   },
   {
    "q": "One-hot vs label encoding — when each?",
    "a": "One-hot (one 0/1 column per category) when there's no inherent order — channels like email/ads/sms — so the model never infers a fake ranking. Label encoding (0,1,2) only for genuinely ordered categories (small/medium/large) or when feeding tree models, which read splits not magnitudes. Giving a linear model label-encoded nominal categories implies ads is 'twice' email, which is nonsense."
   },
   {
    "q": "Which models need feature scaling and which don't?",
    "a": "Need it: anything using distances or coefficient penalties — KNN, SVM, K-Means, PCA, and regularized linear/logistic regression — because a large-range column would otherwise dominate. Don't need it: decision trees, random forests, and gradient boosting, which split on thresholds and are invariant to monotonic rescaling. When unsure, scaling rarely hurts, so it's a safe default for non-tree models."
   },
   {
    "q": "How do you avoid leaking information when scaling?",
    "a": "Fit the scaler on the training fold only (`scaler.fit(X_train)`), then apply it to test with `scaler.transform(X_test)`. Fitting on the full dataset lets test statistics bleed into training and silently inflates your reported score. In practice, wrap the scaler and model in a `Pipeline` so cross-validation refits the scaler on each fold automatically."
   }
  ]
 },
 "ml-f10": {
  "intro": "You've picked a model — now which settings make it sing? Hyperparameter tuning is the systematic, leak-free way to find them, and GridSearchCV bakes cross-validation right in.",
  "teach": "**Parameters vs hyperparameters.** Parameters are learned from data during `fit` (a regression's coefficients, a tree's split points). **Hyperparameters** are knobs *you* set before training — Ridge's `alpha`, a forest's `n_estimators` and `max_depth`. They control model complexity, and the best values are data-dependent, so you search for them.\n\n**GridSearchCV = grid + cross-validation, automated.** You hand it a model, a `param_grid` dict of values to try, and a `cv` fold count. It trains every combination on each fold, averages the validation score, and exposes `best_params_` and `best_score_`. Because scoring happens on held-out folds, you tune without ever touching a final test set — that's the leak-free part. Always pass `scoring=` explicitly (e.g. `'roc_auc'` for churn, `'neg_mean_squared_error'` for regression) so it optimizes the metric you actually care about, not default accuracy.\n\n**Train / validation / test discipline.** Cross-validation inside GridSearchCV uses train data to pick hyperparameters (the folds act as rotating validation sets). You still keep a separate **test set** untouched until the very end to get an honest estimate of the tuned model — otherwise you've optimized *to* your test set and your reported number is optimistic.\n\n**Grid vs Randomized search.** GridSearchCV tries every combination — exhaustive but explodes combinatorially (4 values x 4 values x 4 values = 64 fits x folds). `RandomizedSearchCV` samples a fixed number of random combinations from ranges; with many hyperparameters it finds near-best settings far cheaper, which is why it's the default for large spaces.",
  "showCode": "from sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import Ridge\nfrom sklearn.model_selection import GridSearchCV\n\nX, y = load_diabetes(return_X_y=True)\ngrid = {\"alpha\": [0.01, 0.1, 1, 10, 100]}   # the knob to search\ngs = GridSearchCV(Ridge(), grid, cv=5,\n                  scoring=\"neg_mean_squared_error\").fit(X, y)\n\nprint(\"best alpha:\", gs.best_params_)\nprint(\"best CV score (neg MSE):\", round(gs.best_score_, 2))",
  "showExplain": "GridSearchCV fit a Ridge model at each alpha across 5 folds and reports the winner. Scores are negative MSE (sklearn maximizes, so 'less negative' = better); the best alpha is the one whose held-out error was lowest.",
  "doPrompt": "Tune a RandomForest on `load_breast_cancer` over `n_estimators` x `max_depth` with 5-fold CV scored by ROC-AUC, and print the CV-best params and score. Hint: `GridSearchCV(model, param_grid, cv=5, scoring='roc_auc').fit(X, y)` then read `best_params_` / `best_score_`.",
  "starterCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\nX, y = load_breast_cancer(return_X_y=True)\n\n# hint: two knobs -> a small grid; score by roc_auc not accuracy\ngrid = {\"n_estimators\": [50, 100], \"max_depth\": [3, 5, None]}\nrf = RandomForestClassifier(random_state=0)\n\n# TODO: build GridSearchCV, fit, print best_params_ and best_score_\ngs = ...",
  "solution": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\nX, y = load_breast_cancer(return_X_y=True)\n\ngrid = {\"n_estimators\": [50, 100], \"max_depth\": [3, 5, None]}\nrf = RandomForestClassifier(random_state=0)\ngs = GridSearchCV(rf, grid, cv=5, scoring=\"roc_auc\").fit(X, y)\n\nprint(\"best params:\", gs.best_params_)          # e.g. depth 3, 50 trees\nprint(\"best CV AUC:\", round(gs.best_score_, 4))  # ~0.99",
  "keyTakeaways": [
   "Hyperparameters are set by you before fit (alpha, n_estimators, max_depth); parameters are learned during fit.",
   "GridSearchCV searches every combo with CV built in and exposes `best_params_` / `best_score_` — no manual fold loops.",
   "Always pass `scoring=` to optimize your real metric (roc_auc for churn, neg_mean_squared_error for regression).",
   "Tune on train via CV, then evaluate the winner on a held-out test set so your final number is honest.",
   "Grid is exhaustive but blows up combinatorially; RandomizedSearchCV samples a budget of combos and scales to big spaces."
  ],
  "qa": [
   {
    "q": "How do you tune hyperparameters without leaking the test set?",
    "a": "Run the search (GridSearchCV/RandomizedSearchCV) only on training data — its internal cross-validation folds act as rotating validation sets to pick the best settings. Keep a separate test set sealed until the very end and score the tuned model on it once. If you tune against the test set, you're fitting to it and your reported metric is optimistically biased. A Pipeline keeps preprocessing inside each CV fold so scaling/encoding don't leak either."
   },
   {
    "q": "Grid vs random search — trade-offs?",
    "a": "Grid search is exhaustive and guarantees it tries every listed combination, but the cost multiplies across hyperparameters (the curse of dimensionality) and wastes time on clearly-bad regions. Randomized search samples a fixed budget of random combinations from ranges — it usually finds near-optimal settings much faster when you have many knobs, and lets you control runtime directly. Rule of thumb: grid for 1-2 small grids, random for larger spaces."
   },
   {
    "q": "What's a validation set for if you already cross-validate?",
    "a": "They serve the same purpose — both estimate performance on data the model didn't train on, to pick hyperparameters. A single validation split is fast but noisy (one unlucky split misleads you); k-fold CV averages over k splits for a more stable estimate plus a variance. CV is essentially repeated validation. Either way, you still hold out a final test set the tuning never sees, so the headline number stays honest."
   },
   {
    "q": "What's the difference between a parameter and a hyperparameter?",
    "a": "Parameters are learned from the data during training — regression coefficients, a tree's split thresholds, a forest's node values. Hyperparameters are configuration you choose before training that shapes how learning happens — regularization strength (alpha), number of trees, max depth, learning rate. You can't learn hyperparameters by fitting; you search over them with cross-validation."
   }
  ]
 },
 "ml-z01": {
  "intro": "Linear regression is the baseline every other model has to beat. If a fancy model can't outrun a tuned line, you don't ship the fancy model. Here you'll fit OLS + Ridge + Lasso and read the result like an interviewer expects.",
  "teach": "Linear regression fits the best straight line (hyperplane) through your data by minimizing squared error. Each coefficient is a **weight**: holding everything else fixed, a 1-unit increase in that feature moves the prediction by `coef` units. The intercept is the prediction when every feature is 0.\n\n**Ridge (L2)** and **Lasso (L1)** are OLS with a penalty on coefficient size. Ridge shrinks all coefficients toward zero (good when features are correlated / multicollinear); Lasso can zero some out entirely (built-in feature selection). The penalty strength is `alpha` — bigger alpha = more shrinkage = more bias, less variance.\n\nThe **log-target trick**: house prices, LTV, and income are right-skewed (a few huge values). Predicting `log1p(price)` makes errors multiplicative and stabilizes variance, so RMSE in log space (\"log-RMSE\") is what Kaggle's Ames competition scores. You train on `np.log1p(y)`, predict, then `np.expm1` to get back to dollars.\n\nResiduals (actual − predicted) are your diagnostic. Plot residuals vs predicted: you want a shapeless cloud centered on 0. A funnel shape means non-constant variance; a curve means you're missing a non-linear term.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import r2_score, mean_squared_error\n\nX, y = load_diabetes(return_X_y=True)   # disease progression ~ LTV stand-in\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\nm = LinearRegression().fit(Xtr, ytr)    # the universal 3-step sklearn loop\np = m.predict(Xte)\nprint('R2  ', round(r2_score(yte, p), 3))\nprint('RMSE', round(mean_squared_error(yte, p) ** 0.5, 1))\nprint('coef on feature 2:', round(m.coef_[2], 1))",
  "showExplain": "R2~0.39 means the line explains 39% of variance in the target; RMSE is the typical error in target units. `coef_[2]` is one weight — its sign and size tell you that feature's pull on the prediction.",
  "doPrompt": "On `load_diabetes`, log-transform the target, then CV-score OLS vs Ridge vs Lasso in log space and print each model's mean log-RMSE. Hint: `np.sqrt(-cross_val_score(m, X, np.log1p(y), scoring='neg_mean_squared_error', cv=5)).mean()`.",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import LinearRegression, Ridge, Lasso\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_diabetes(return_X_y=True)\nylog = np.log1p(y)            # log-target trick: tame the right skew\n\nmodels = {'OLS': LinearRegression(), 'Ridge': Ridge(alpha=1.0), 'Lasso': Lasso(alpha=0.01)}\nfor name, m in models.items():\n    # TODO: 5-fold CV with scoring='neg_mean_squared_error', take sqrt of -scores, print mean\n    pass",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import LinearRegression, Ridge, Lasso\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_diabetes(return_X_y=True)\nylog = np.log1p(y)\n\nmodels = {'OLS': LinearRegression(), 'Ridge': Ridge(alpha=1.0), 'Lasso': Lasso(alpha=0.01)}\nfor name, m in models.items():\n    scores = cross_val_score(m, X, ylog, scoring='neg_mean_squared_error', cv=5)\n    print(name, 'log-RMSE', round(np.sqrt(-scores).mean(), 3))\n# OLS ~0.405, Ridge ~0.43, Lasso ~0.489 -> here plain OLS is the baseline to beat",
  "keyTakeaways": [
   "OLS minimizes squared error; each coefficient is the per-unit weight of a feature, holding others fixed.",
   "Ridge (L2) shrinks all coefficients; Lasso (L1) can zero them out (feature selection). `alpha` controls strength.",
   "Log-transform a skewed target with `np.log1p`, predict, then `np.expm1` back — score RMSE in log space.",
   "Residuals-vs-predicted should be a flat, shapeless cloud at 0; a funnel or curve flags broken assumptions.",
   "Always report the baseline (plain OLS / mean predictor) before claiming a fancier model wins."
  ],
  "qa": [
   {
    "q": "What assumptions does linear regression make?",
    "a": "Linearity (target is a linear function of features), independent errors, homoscedasticity (constant error variance), roughly normal residuals, and low multicollinearity. You check them with a residuals-vs-fitted plot (shapeless cloud = good) and by watching for unstable coefficients when features are correlated. For inference (p-values, confidence intervals) these matter a lot; for pure prediction you care most about generalization error."
   },
   {
    "q": "How do you interpret a coefficient?",
    "a": "It's the expected change in the target for a 1-unit increase in that feature, holding all other features constant. Sign gives direction, magnitude gives strength — but only comparable across features if they're on the same scale, so standardize first if you want to rank drivers. Example: a churn-spend model with `coef=-12` on tenure means each extra month of tenure lowers predicted spend-risk by 12 units, all else equal."
   },
   {
    "q": "Ridge vs Lasso vs plain OLS?",
    "a": "Plain OLS has no penalty and can overfit or blow up when features are correlated. Ridge (L2) shrinks coefficients smoothly toward zero — best when many features each contribute a little and they're collinear. Lasso (L1) drives some coefficients exactly to zero, doing automatic feature selection — best when you believe only a few features matter and want a sparse, interpretable model. ElasticNet blends both."
   },
   {
    "q": "Why log-transform the target, and how do you get dollars back?",
    "a": "Skewed targets like price or LTV have a long right tail, so a few huge values dominate squared error. `np.log1p(y)` compresses that tail, makes errors multiplicative, and stabilizes variance — which is exactly why Kaggle scores Ames in log-RMSE. You train and predict in log space, then `np.expm1(pred)` converts back to the original units for the stakeholder."
   }
  ]
 },
 "ml-z02": {
  "intro": "Logistic regression is the interpretable churn baseline: fast, hard to overfit, and it hands you odds ratios you can put in a slide. Master it and you can explain *why* a customer is flagged, not just that they are.",
  "teach": "Despite the name, logistic regression is a **classifier**. It computes a linear score `z = b0 + b1*x1 + ...` (the **log-odds**) and squashes it through the **sigmoid** `1/(1+e^-z)` into a probability between 0 and 1. The decision threshold (default 0.5) then turns that probability into a class.\n\nThe payoff is interpretability. A coefficient is a change in log-odds; exponentiate it (`np.exp(coef)`) and you get an **odds ratio**. An odds ratio of 1.5 on \"month-to-month contract\" means: holding everything else fixed, that feature multiplies the odds of churn by 1.5x. That sentence is exactly what an interviewer or a VP wants to hear.\n\n**Scaling matters** because the optimizer (and any L2 penalty sklearn applies by default) treats all coefficients on the same footing — standardize features so a big-range column doesn't dominate. Use `predict_proba(X)[:, 1]` to get P(class=1), not just `predict`, so you control the threshold yourself.\n\n**Class imbalance** (churn is ~26%, fraud is <1%) makes the model lazy — it can score high accuracy by always predicting \"no churn.\" `class_weight='balanced'` up-weights the rare class in the loss so the model actually learns to catch positives, usually trading some precision for much-needed recall.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import roc_auc_score\n\nd = load_breast_cancer()             # malignant/benign ~ churn/stay stand-in\nXtr, Xte, ytr, yte = train_test_split(d.data, d.target, test_size=0.3,\n                                      random_state=0, stratify=d.target)\nsc = StandardScaler().fit(Xtr)       # fit on TRAIN only\nm = LogisticRegression(max_iter=5000).fit(sc.transform(Xtr), ytr)\nproba = m.predict_proba(sc.transform(Xte))[:, 1]   # P(class=1)\nprint('AUC', round(roc_auc_score(yte, proba), 3))",
  "showExplain": "`predict_proba(...)[:, 1]` gives each customer's probability of the positive class; AUC near 1.0 means the ranked probabilities separate the two classes almost perfectly.",
  "doPrompt": "Fit a class-weight-balanced logistic model on `load_breast_cancer` (scaled), then print the 3 features with the largest odds ratios. Hint: `odds = np.exp(model.coef_[0])`, then sort with the feature names.",
  "starterCode": "import numpy as np, pandas as pd\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\n\nd = load_breast_cancer()\nXtr, Xte, ytr, yte = train_test_split(d.data, d.target, test_size=0.3,\n                                      random_state=0, stratify=d.target)\nsc = StandardScaler().fit(Xtr)\n# TODO: fit LogisticRegression(class_weight='balanced', max_iter=5000) on scaled train\n# TODO: odds = np.exp(model.coef_[0]); build a Series indexed by d.feature_names; show top 3",
  "solution": "import numpy as np, pandas as pd\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\n\nd = load_breast_cancer()\nXtr, Xte, ytr, yte = train_test_split(d.data, d.target, test_size=0.3,\n                                      random_state=0, stratify=d.target)\nsc = StandardScaler().fit(Xtr)\nm = LogisticRegression(class_weight='balanced', max_iter=5000).fit(sc.transform(Xtr), ytr)\n\nodds = pd.Series(np.exp(m.coef_[0]), index=d.feature_names)\nprint(odds.sort_values(ascending=False).head(3))\n# Each value is an odds ratio: >1 pushes toward class 1, <1 pushes away, per 1 SD of the feature",
  "keyTakeaways": [
   "Logistic regression predicts a probability via sigmoid(log-odds); it's a classifier, not a regressor.",
   "`exp(coef)` = odds ratio — the most interview-friendly, stakeholder-friendly output any model gives you.",
   "Use `predict_proba(X)[:,1]` to get P(class=1) and control the threshold yourself; default 0.5 is rarely optimal.",
   "Scale features (and stratify the split) so no single column or class dominates training.",
   "`class_weight='balanced'` raises recall on the rare class (churn/fraud) at some cost to precision."
  ],
  "qa": [
   {
    "q": "How is logistic regression different from linear regression?",
    "a": "Linear regression predicts an unbounded continuous number by minimizing squared error; logistic regression predicts a probability in [0,1] by passing a linear score through the sigmoid and minimizing log-loss (cross-entropy). So logistic is for classification, linear for regression. They share the linear core — both are weighted sums of features — but logistic interprets that sum as log-odds rather than a direct prediction."
   },
   {
    "q": "What does a logistic coefficient mean?",
    "a": "A coefficient is the change in the log-odds of the positive class for a 1-unit increase in that feature, all else equal. It's easier to read after exponentiating: `exp(coef)` is the odds ratio. For example, an odds ratio of 1.8 on 'month-to-month contract' means that contract type multiplies a customer's odds of churning by 1.8x versus the baseline contract, holding tenure and charges fixed."
   },
   {
    "q": "How do you handle class imbalance in logistic regression?",
    "a": "First, stop trusting accuracy and look at recall/precision/PR-AUC on the rare class. Then re-weight: `class_weight='balanced'` inflates the minority class's contribution to the loss so the model is penalized for missing positives. Alternatives are resampling (SMOTE/undersampling) and — critically — lowering the decision threshold below 0.5 to catch more positives, choosing the cutoff by expected business value (save value vs offer cost)."
   },
   {
    "q": "Why use predict_proba instead of predict for a churn model?",
    "a": "`predict` bakes in a fixed 0.5 cutoff, which is almost never the profit-maximizing line for imbalanced, asymmetric-cost problems. `predict_proba(X)[:,1]` returns the raw P(churn) so you can rank customers, set a custom threshold from threshold economics, and feed probabilities into a retention-spend decision. It also lets you compute AUC and PR curves, which need scores, not hard labels."
   }
  ]
 },
 "ml-z03": {
  "intro": "KNN is the simplest model that still teaches the two ideas behind half of ML: distance and the bias-variance dial. It does no training at all — and that's both its charm and its downfall.",
  "teach": "K-Nearest Neighbors makes a prediction by finding the **k closest points** in the training set (by distance, usually Euclidean) and taking a majority vote (classification) or average (regression). There is no fitted equation — it's a **lazy learner**: `fit()` just memorizes the data, and all the work happens at predict time.\n\nTwo things control everything. **Scaling**: distance is dominated by whatever feature has the biggest range, so a column in dollars (0–5000) will drown out a column in years (0–10) unless you `StandardScaler` first. Skip scaling and KNN is effectively using one feature.\n\n**k is the bias-variance dial**. `k=1` fits the training data perfectly but is jumpy and overfits (high variance) — one noisy neighbor flips the answer. Large k averages over many neighbors, smoothing the decision boundary toward the global majority (high bias, can underfit). You pick k by cross-validation: sweep a range and take the k with the best CV score, favoring odd k for binary votes to avoid ties.\n\nKNN also suffers the **curse of dimensionality**: in high dimensions, distances between points become almost equal, so \"nearest\" stops being meaningful — which is why KNN shines on a handful of well-scaled features and struggles on wide, sparse data.",
  "showCode": "from sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_iris(return_X_y=True)       # 3 'segments' from 4 features\nfor k in [1, 5, 15]:\n    pipe = make_pipeline(StandardScaler(),                 # scale FIRST\n                         KNeighborsClassifier(n_neighbors=k))\n    acc = cross_val_score(pipe, X, y, cv=5).mean()\n    print('k =', k, 'CV acc', round(acc, 3))",
  "showExplain": "k=1 overfits (jumpy), large k oversmooths; the middle k usually wins. The pipeline guarantees the scaler is fit on each CV fold's train only — no leakage.",
  "doPrompt": "Sweep k from 1 to 25 (odd values) on scaled `load_iris`, record CV accuracy for each, and print the best k. Hint: build a `make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))` inside the loop and `max(...)` on the scores.",
  "starterCode": "from sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_iris(return_X_y=True)\nresults = {}\nfor k in range(1, 26, 2):     # odd k avoids vote ties\n    # TODO: pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))\n    # TODO: results[k] = cross_val_score(pipe, X, y, cv=5).mean()\n    pass\n# TODO: print best k = max(results, key=results.get) and its score",
  "solution": "from sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_iris(return_X_y=True)\nresults = {}\nfor k in range(1, 26, 2):\n    pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))\n    results[k] = cross_val_score(pipe, X, y, cv=5).mean()\n\nbest = max(results, key=results.get)\nprint('best k =', best, 'CV acc', round(results[best], 3))\nfor k, acc in results.items():\n    print(f'k={k:2d}  {acc:.3f}')   # small k jumpy, large k smooths toward majority",
  "keyTakeaways": [
   "KNN predicts by majority vote / average of the k nearest training points — it's a lazy learner with no real training step.",
   "Always StandardScaler first: distance is hijacked by the largest-range feature otherwise.",
   "k is the bias-variance dial — small k overfits (high variance), large k underfits (high bias); pick it by CV.",
   "Use a pipeline so the scaler is fit per CV fold, preventing leakage.",
   "The curse of dimensionality makes distances meaningless in high dimensions, so keep features few and relevant."
  ],
  "qa": [
   {
    "q": "How does KNN make a prediction?",
    "a": "It stores all training points, then for a new point computes the distance (usually Euclidean) to every training point, takes the k closest, and votes: the majority class for classification, or the mean of the neighbors' values for regression. There's no model equation — the training data *is* the model, so predicting is just a search for nearest neighbors."
   },
   {
    "q": "Why must you scale features for KNN?",
    "a": "KNN ranks neighbors by distance, and distance is dominated by whichever feature has the largest numeric range. If 'monthly charges' spans 0–5000 and 'tenure' spans 0–10, the charges feature alone decides who's 'near' and tenure is ignored. StandardScaler puts every feature on a comparable scale (mean 0, SD 1) so all of them contribute to the distance."
   },
   {
    "q": "How do you choose k, and what does small vs large k do?",
    "a": "Sweep a range of k with cross-validation and pick the value with the best CV score, often using odd k to avoid tie votes. Small k (like 1) hugs the training data — low bias, high variance, jumpy boundaries that overfit noise. Large k averages over many neighbors — smoother boundaries, higher bias, and eventually it just predicts the overall majority and underfits. The CV-best k sits in the sweet spot between."
   },
   {
    "q": "When does KNN break down?",
    "a": "It struggles with high-dimensional or large data. In high dimensions the curse of dimensionality makes all pairwise distances nearly equal, so 'nearest' loses meaning and accuracy collapses. And because every prediction scans the whole training set, predict time grows with data size — slow and memory-heavy at scale. For wide or big data you'd prefer trees, boosting, or a linear model."
   }
  ]
 },
 "ml-z04": {
  "intro": "Same KNN, new data type: images. This is the bridge from tabular rows to pixel vectors — and the lesson where KNN's 'lazy' nature finally bites, because prediction gets slow.",
  "teach": "An image is just numbers. A grayscale digit that's 8x8 pixels **flattens** into a 64-length feature vector (full MNIST is 28x28 = 784). Each pixel's brightness becomes one feature, and suddenly an image is a row you can feed any tabular model — including KNN, which treats two images as 'similar' if their pixel vectors are close in Euclidean distance. (We use sklearn's bundled 8x8 `load_digits` here because full MNIST needs an internet download; the idea is identical, just fewer pixels.)\n\nKNN works surprisingly well on digits because similar digits really do have similar pixel patterns. But this is where its **lazy-learner cost** shows up: `fit()` is instant (it just stores the data), while every single `predict` must compute distance from the test image to **all** training images and sort them. Predict time scales with training-set size — the opposite of a model like logistic regression, which is slow to train once but predicts instantly from a fixed set of weights.\n\nThat's the headline interview point: **KNN doesn't scale at prediction time.** On big image data you'd reach for a CNN (convolutional neural net), which learns reusable spatial filters, trains once, and predicts fast — or at least use approximate-nearest-neighbor indexes or dimensionality reduction (PCA) to make KNN tractable. KNN on pixels is a great intuition-builder and baseline, not a production image model.",
  "showCode": "import time\nfrom sklearn.datasets import load_digits\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_digits(return_X_y=True)      # 8x8 images -> 64-length pixel vectors\nprint('one image is a vector of length', X.shape[1])\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)\nm = KNeighborsClassifier(n_neighbors=3).fit(Xtr, ytr)   # 'fit' just memorizes\nt = time.time(); pred = m.predict(Xte); dt = time.time() - t\nprint('acc', round(accuracy_score(yte, pred), 3), '| predict took', round(dt, 3), 's')",
  "showExplain": "Each 8x8 image became 64 features; `fit` is instant but `predict` does the real work — scanning all training images per test point — which is why timing the predict step is the whole point.",
  "doPrompt": "On `load_digits`, time KNN's predict step for k=3 with two training sizes (e.g. 200 rows vs all rows) and show predict time grows with training size while accuracy stays high. Hint: slice `Xtr[:200]`, `ytr[:200]` for the small fit; wrap each `predict` in `time.time()`.",
  "starterCode": "import time\nfrom sklearn.datasets import load_digits\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_digits(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)\n\nfor n in [200, len(Xtr)]:\n    # TODO: fit KNeighborsClassifier(n_neighbors=3) on Xtr[:n], ytr[:n]\n    # TODO: time the predict(Xte) call, then print n, accuracy, and seconds\n    pass",
  "solution": "import time\nfrom sklearn.datasets import load_digits\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_digits(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)\n\nfor n in [200, len(Xtr)]:\n    m = KNeighborsClassifier(n_neighbors=3).fit(Xtr[:n], ytr[:n])\n    t = time.time(); pred = m.predict(Xte); dt = time.time() - t\n    print(f'train_size={n:4d}  acc={accuracy_score(yte, pred):.3f}  predict={dt:.4f}s')\n# Bigger training set -> better acc but slower predict: KNN's cost lives at predict time",
  "keyTakeaways": [
   "An image is flattened into a pixel vector — an 8x8 digit becomes 64 features, MNIST's 28x28 becomes 784 — so any tabular model can ingest it.",
   "KNN's fit is instant (it memorizes); the real compute happens at predict, scanning all training points per query.",
   "Predict time grows with the training-set size — KNN does not scale at inference, unlike weight-based models.",
   "KNN on pixels is a solid intuition baseline, but CNNs are the right tool for real image data.",
   "To make KNN tractable: subsample, reduce dimensions with PCA, or use approximate-nearest-neighbor search."
  ],
  "qa": [
   {
    "q": "Why is KNN expensive at prediction time?",
    "a": "Because it does no real training — `fit` just stores the data — so every prediction must compute the distance from the query point to every training point and then sort to find the k nearest. That's roughly O(n*d) work per prediction (n training rows, d features), and it grows with the training set. Weight-based models like logistic regression pay their cost once at training and then predict in constant time from fixed coefficients."
   },
   {
    "q": "How do images become model features?",
    "a": "You flatten the pixel grid into a 1-D vector: each pixel's intensity becomes one feature. An 8x8 grayscale digit becomes a 64-length vector; a 28x28 MNIST digit becomes 784 features; color adds 3 channels per pixel. The model never 'sees' a picture — it sees a numeric row, and KNN judges two images similar when their pixel vectors are close in distance."
   },
   {
    "q": "What would you use instead of KNN for images, and why?",
    "a": "A convolutional neural network (CNN). CNNs learn local spatial filters (edges, curves) that are reused across the image, so they capture structure that flat pixel-distance ignores, are far more accurate on real image data, and predict fast after a one-time training cost. KNN treats pixels as independent features, scales badly at predict time, and is hurt by the curse of dimensionality on high-resolution images."
   },
   {
    "q": "If KNN is slow at predict, how would you make it usable on larger data?",
    "a": "Three common moves: subsample or use prototypes to shrink the training set; reduce dimensions with PCA so distance computations are cheaper and more meaningful; and swap brute-force search for an approximate-nearest-neighbor index (KD-tree, ball-tree, or libraries like FAISS) that prunes the search. Each trades a little accuracy for a large speedup at prediction time."
   }
  ]
 },
 "ml-z05": {
  "intro": "Spam filters were one of the first ML wins, and the workhorse behind them is the simplest probabilistic classifier there is. Naive Bayes trains in milliseconds, needs little data, and still makes a shockingly strong text baseline you should always run before anything fancier.",
  "teach": "Naive Bayes flips the question around with **Bayes' theorem**: instead of asking \"given these words, is it spam?\" directly, it asks \"if this WERE spam, how likely are these words?\" and combines that with how common spam is overall. Formally: `P(spam | words) ∝ P(words | spam) · P(spam)`. It picks whichever class makes the observed words most probable.\n\nThe \"naive\" part is the shortcut: it assumes every word is **independent** of the others given the class. That's obviously false in real language (\"credit\" and \"card\" travel together), but the wrongness mostly cancels out, and the simplification makes the math trivially fast — just multiply per-word probabilities. For text, the features are **bag-of-words** counts (`CountVectorizer`) or **TF-IDF** weights (`TfidfVectorizer`), which downweight common words like \"the\".\n\nFor spam, **precision matters more than recall**: a false positive (a real invoice dumped in the junk folder) is far costlier than letting one spam through. Same logic applies to a fintech \"flag this transaction note as fraud-language\" filter — you don't want to freeze a legit customer's note.\n\n`MultinomialNB` is the variant for word counts; `BernoulliNB` for binary present/absent; `GaussianNB` for continuous features. For text you almost always want Multinomial.",
  "showCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\n# toy 'support ticket' spam vs ham\ntexts = [\"win free cash now\", \"claim your prize money\",\n         \"meeting at noon tomorrow\", \"can we reschedule the call\"]\nlabels = [1, 1, 0, 0]  # 1=spam\n\nvec = TfidfVectorizer()\nX = vec.fit_transform(texts)\nnb = MultinomialNB().fit(X, labels)\n\ntest = [\"free prize cash\", \"reschedule the meeting\"]\nprint(nb.predict(vec.transform(test)))  # -> [1 0]",
  "showExplain": "TF-IDF turns each message into a sparse word-weight vector; MultinomialNB learns P(word|class) and outputs [1 0] — first test reads as spam, second as ham, exactly as expected.",
  "doPrompt": "Build a spam classifier on an inline mini-corpus and report precision (not just accuracy). Hint: fit TfidfVectorizer + MultinomialNB on train, then call precision_score on held-out predictions.",
  "starterCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.metrics import precision_score, accuracy_score\n\ntrain_txt = [\"free money now\", \"win a free prize\", \"claim cash reward\",\n             \"lunch at one\", \"send me the report\", \"call you later\"]\ntrain_y   = [1, 1, 1, 0, 0, 0]\ntest_txt  = [\"free cash prize\", \"the report is ready\", \"win money\", \"call me at noon\"]\ntest_y    = [1, 0, 1, 0]\n\n# hint: fit_transform on train, transform on test (never fit on test)\nvec = ___\nXtr = ___\nnb  = ___\n\npred = nb.predict(vec.transform(test_txt))\nprint(\"accuracy :\", accuracy_score(test_y, pred))\nprint(\"precision:\", precision_score(test_y, pred))  # TODO: confirm it's high",
  "solution": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.metrics import precision_score, accuracy_score\n\ntrain_txt = [\"free money now\", \"win a free prize\", \"claim cash reward\",\n             \"lunch at one\", \"send me the report\", \"call you later\"]\ntrain_y   = [1, 1, 1, 0, 0, 0]\ntest_txt  = [\"free cash prize\", \"the report is ready\", \"win money\", \"call me at noon\"]\ntest_y    = [1, 0, 1, 0]\n\nvec = TfidfVectorizer()\nXtr = vec.fit_transform(train_txt)        # fit only on train\nnb  = MultinomialNB().fit(Xtr, train_y)\n\npred = nb.predict(vec.transform(test_txt))  # transform test with the SAME vectorizer\nprint(\"accuracy :\", accuracy_score(test_y, pred))   # 1.0\nprint(\"precision:\", precision_score(test_y, pred))  # 1.0 -> no ham misflagged as spam",
  "keyTakeaways": [
   "Naive Bayes = Bayes' theorem + a 'words are independent given the class' shortcut that's wrong but works.",
   "It's the go-to fast/cheap text baseline; train first, beat it later if you can.",
   "Features come from CountVectorizer (counts) or TfidfVectorizer (downweighted common words); use MultinomialNB for both.",
   "Fit the vectorizer on TRAIN only, then transform test — fitting on test leaks vocabulary/IDF.",
   "For spam, optimize precision: a misfiled real message hurts more than one spam slipping through."
  ],
  "qa": [
   {
    "q": "State Bayes' theorem and what 'naive' refers to.",
    "a": "P(class | features) = P(features | class)·P(class) / P(features). It updates a prior belief about the class using how likely the observed features are under that class. 'Naive' is the assumption that all features are conditionally independent given the class — e.g. it treats 'credit' and 'card' as unrelated — which is rarely true but makes the math fast and usually doesn't hurt classification much."
   },
   {
    "q": "Why is Naive Bayes good for text?",
    "a": "Text produces thousands of sparse word features; NB just estimates one P(word|class) per word, so it trains in one pass, handles high dimensionality gracefully, and works well even with little data. It's a strong baseline that's hard to beat by much on simple spam/topic tasks."
   },
   {
    "q": "When does the independence assumption hurt you?",
    "a": "When feature correlations carry real signal that the model double-counts. Phrases and word order matter for sentiment or sarcasm, and NB ignores them — 'not good' looks like 'good' plus 'not'. For those tasks logistic regression on n-grams or a transformer will beat it; NB is a baseline, not a ceiling."
   },
   {
    "q": "Why care more about precision than recall for spam?",
    "a": "A false positive means a legitimate message (a real invoice, a customer's note) lands in junk and may never be seen — high cost. A false negative just means one spam reaches the inbox — annoying but recoverable. So you tune the threshold toward high precision and accept lower recall."
   }
  ]
 },
 "ml-z06": {
  "intro": "A decision tree is the one model you can hand to a stakeholder and they'll read it like a flowchart: 'contract is month-to-month AND tenure < 6 months -> likely churn.' That readability is its superpower — and its overfitting habit is its weakness.",
  "teach": "A decision tree learns by **recursively splitting** the data. At each node it scans every feature and threshold and picks the split that makes the two resulting groups as **pure** as possible — mostly one class on each side. Purity is measured by **Gini impurity** or **entropy**; both reward splits that separate classes cleanly. It repeats until groups are pure or a stopping rule kicks in.\n\nThe catch: a tree left to grow fully will keep splitting until every leaf is one customer — it memorizes the training set, including its noise. That's why an **unpruned tree overfits**: train accuracy looks great, test accuracy sags, and on imbalanced churn the recall on the rare class collapses (a deep Telco tree can land at churn recall ~0.46). The tell is the **train-vs-test gap**.\n\nYou control overfitting by **pruning** — limiting growth with `max_depth`, `min_samples_leaf`, or `min_samples_split`. Tune `max_depth` by cross-validation: as you raise it, train error keeps dropping but test error U-turns. Pick the depth at the bottom of that U.\n\nTrees need no feature scaling (splits are threshold-based, so units don't matter), handle non-linear relationships and interactions for free, and the top split tells you the single most predictive feature at a glance.",
  "showCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.tree import DecisionTreeClassifier, export_text\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\ndeep = DecisionTreeClassifier(random_state=0).fit(Xtr, ytr)          # unpruned\nshallow = DecisionTreeClassifier(max_depth=3, random_state=0).fit(Xtr, ytr)\n\nprint(\"deep    train/test:\", round(deep.score(Xtr,ytr),3), round(deep.score(Xte,yte),3))\nprint(\"shallow train/test:\", round(shallow.score(Xtr,ytr),3), round(shallow.score(Xte,yte),3))\nprint(export_text(shallow, max_depth=1).split('\\n')[0])  # the top split",
  "showExplain": "The deep tree scores ~1.0 on train but lower on test (a memorization gap); the depth-3 tree gives up a little train score for steadier test score. The printed line is the single most predictive split the tree chose first.",
  "doPrompt": "Find the best max_depth by validation: loop depths 1-10, fit a tree at each, and print train vs test accuracy so the overfitting U-turn is visible. Hint: store both scores per depth and eyeball where test peaks.",
  "starterCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\n# hint: vary max_depth and watch train climb while test eventually dips\nfor d in range(1, 11):\n    tree = ___                      # DecisionTreeClassifier with max_depth=d\n    tree.fit(Xtr, ytr)\n    tr = ___                        # train accuracy\n    te = ___                        # test accuracy\n    print(f\"depth {d:2d}  train {tr:.3f}  test {te:.3f}\")\n# TODO: which depth gives the best TEST score?",
  "solution": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nbest_d, best_te = None, -1\nfor d in range(1, 11):\n    tree = DecisionTreeClassifier(max_depth=d, random_state=0)\n    tree.fit(Xtr, ytr)\n    tr = tree.score(Xtr, ytr)\n    te = tree.score(Xte, yte)\n    print(f\"depth {d:2d}  train {tr:.3f}  test {te:.3f}\")\n    if te > best_te:\n        best_te, best_d = te, d\n\nprint(f\"best test accuracy {best_te:.3f} at max_depth={best_d}\")\n# train keeps rising toward 1.0; test rises then plateaus/dips -> pick the peak",
  "keyTakeaways": [
   "A tree recursively splits to maximize node purity, measured by Gini or entropy.",
   "Unpruned trees memorize training data — watch the train-vs-test gap for overfitting.",
   "Prune with max_depth / min_samples_leaf and tune by cross-validation; pick the bottom of the test-error U.",
   "No scaling needed: splits are thresholds, so feature units are irrelevant.",
   "The top split is the single most predictive feature — great for explaining the model to stakeholders."
  ],
  "qa": [
   {
    "q": "How does a decision tree decide where to split?",
    "a": "At each node it evaluates candidate (feature, threshold) splits and picks the one that most reduces impurity — i.e. produces child groups that are as close to single-class as possible. It greedily repeats this top-down until a stopping rule or pure leaves."
   },
   {
    "q": "Gini vs entropy?",
    "a": "Both measure node impurity and usually give nearly identical trees. Gini is the probability a random sample is misclassified by the node's class distribution; entropy is the information content. Gini is slightly faster (no log), entropy can be marginally more sensitive to class probabilities. In practice the choice rarely matters — depth and pruning matter far more."
   },
   {
    "q": "Why do single trees overfit and how do you control it?",
    "a": "Left unconstrained, a tree keeps splitting until each leaf is a single training point, so it fits the noise and the train-vs-test gap blows up. Control it by limiting growth (max_depth, min_samples_leaf, min_samples_split) or pruning, tuned by cross-validation — or move to an ensemble like a random forest that averages many trees to cut variance."
   },
   {
    "q": "Do decision trees need feature scaling?",
    "a": "No. Splits are 'is feature > threshold?', so the scale or units of a feature don't change which rows fall on each side. This is a real convenience versus KNN/SVM/logistic, which all require scaling."
   }
  ]
 },
 "ml-z07": {
  "intro": "One tree overfits; a forest of slightly different trees, voting together, doesn't. Random Forest is the model you reach for first on messy tabular data because it's accurate out of the box, needs almost no tuning, and hands you a feature-importance ranking for free.",
  "teach": "A random forest is **bagging** (bootstrap aggregating) applied to decision trees, plus one extra trick. Each tree is trained on a **bootstrap sample** (rows sampled with replacement) AND at each split only sees a **random subset of features**. Because every tree is grown on different data and different features, their errors are *decorrelated* — and averaging many high-variance, decorrelated trees cancels out the noise. Same bias, much lower variance: that's why the forest beats any single tree.\n\n**Out-of-bag (OOB) scoring** is a freebie: each tree didn't see ~1/3 of rows (its out-of-bag rows), so those serve as a built-in validation set — `oob_score=True` gives you an honest estimate without a separate holdout.\n\n**Feature importance** comes from how much each feature reduces impurity across all trees (`feature_importances_`). It's great for ranking churn drivers, with one caveat: impurity-based importance is biased toward high-cardinality features, so cross-check with permutation importance when stakes are high.\n\nKnobs that matter: `n_estimators` (more trees = more stable, diminishing returns, never overfits from this alone), `max_depth` / `min_samples_leaf` (per-tree complexity), and `max_features` (how many features each split considers — the decorrelation dial). On Telco churn a default forest lands around ~0.78 accuracy and reliably beats both a single tree and logistic regression.",
  "showCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\nimport pandas as pd\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\ntree = DecisionTreeClassifier(random_state=0).fit(Xtr, ytr)\nrf   = RandomForestClassifier(n_estimators=200, oob_score=True, random_state=0).fit(Xtr, ytr)\n\nprint(\"one tree  test:\", round(tree.score(Xte, yte), 3))\nprint(\"forest    test:\", round(rf.score(Xte, yte), 3), \" oob:\", round(rf.oob_score_, 3))\nprint(pd.Series(rf.feature_importances_, index=X.columns).sort_values().tail(3))",
  "showExplain": "The forest beats the single tree on test accuracy, oob_score_ gives a no-extra-holdout validation estimate, and the bottom three of the sorted importances are the strongest predictors.",
  "doPrompt": "Fit a random forest, then rank the top-5 drivers by feature_importances_ and confirm the forest beats a single tree on test accuracy. Hint: wrap importances in a pd.Series indexed by X.columns and sort_values().",
  "starterCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\nimport pandas as pd\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nrf   = ___                          # RandomForestClassifier(n_estimators=200, random_state=0)\nrf.fit(Xtr, ytr)\ntree = DecisionTreeClassifier(random_state=0).fit(Xtr, ytr)\n\n# hint: Series(importances, index=columns).sort_values()\ntop5 = ___\nprint(\"top 5 drivers:\\n\", top5)\nprint(\"forest test:\", round(rf.score(Xte, yte), 3),\n      \"  tree test:\", round(tree.score(Xte, yte), 3))  # TODO: forest should win",
  "solution": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\nimport pandas as pd\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nrf = RandomForestClassifier(n_estimators=200, random_state=0).fit(Xtr, ytr)\ntree = DecisionTreeClassifier(random_state=0).fit(Xtr, ytr)\n\ntop5 = pd.Series(rf.feature_importances_, index=X.columns).sort_values().tail(5)\nprint(\"top 5 drivers:\\n\", top5)\nprint(\"forest test:\", round(rf.score(Xte, yte), 3),\n      \"  tree test:\", round(tree.score(Xte, yte), 3))  # forest > single tree",
  "keyTakeaways": [
   "Random forest = bagging trees + random feature subsets per split, which decorrelates errors and slashes variance.",
   "Averaging many decorrelated trees beats any single tree without raising bias.",
   "OOB score (oob_score=True) is a free validation estimate from each tree's unseen ~1/3 of rows.",
   "feature_importances_ ranks drivers cheaply; cross-check with permutation importance since impurity importance favors high-cardinality features.",
   "Strong, low-fuss default for tabular data; needs no scaling and rarely overfits from adding trees."
  ],
  "qa": [
   {
    "q": "What is bagging and how does it reduce variance?",
    "a": "Bagging = bootstrap aggregating: train many models on different bootstrap samples (rows drawn with replacement) and average their predictions. Each model is high-variance on its own, but because their errors are partly independent, averaging cancels the noise — lowering variance while keeping bias roughly the same."
   },
   {
    "q": "Why is a random forest better than one tree?",
    "a": "A single deep tree overfits — high variance. A forest grows many trees on different rows and random feature subsets, so their mistakes are decorrelated; the majority vote is far more stable and accurate, and OOB scoring lets you validate without a separate holdout."
   },
   {
    "q": "How does a random forest compute feature importance?",
    "a": "By default it sums how much each feature reduces impurity (Gini/entropy) across all splits in all trees, normalized to sum to 1. It's fast but biased toward high-cardinality and continuous features, so for trustworthy rankings cross-check with permutation importance, which measures the accuracy drop when a feature's values are shuffled."
   },
   {
    "q": "Does adding more trees cause overfitting?",
    "a": "No — more trees only stabilize the average and plateau in performance; they don't increase variance. Overfitting in a forest comes from per-tree complexity (max_depth, min_samples_leaf), not from n_estimators. You set n_estimators as high as compute allows, then tune the depth knobs."
   }
  ]
 },
 "ml-z08": {
  "intro": "If a Kaggle tabular competition is won by a single model, it's almost always gradient boosting. Where a random forest builds independent trees and votes, boosting builds trees in sequence — each one fixing the last one's mistakes — and that error-chasing is what makes XGBoost the tabular winner.",
  "teach": "**Boosting builds trees sequentially.** Tree 1 makes predictions; tree 2 is trained to correct tree 1's residual errors; tree 3 corrects what's still wrong, and so on. Each tree is small (a 'weak learner', often `max_depth=3`), and the model is the weighted sum of all of them. This is the opposite of bagging: bagging reduces *variance* by averaging parallel trees; boosting reduces *bias* by stacking corrective trees.\n\nThe key knobs trade off against each other:\n- **learning_rate** shrinks each tree's contribution. Lower = more careful, needs more trees, generalizes better.\n- **n_estimators** = number of trees. With a low learning rate you want many; together they set total model capacity.\n- **max_depth** controls each tree's complexity (boosting likes shallow trees, 3-6).\n\nBecause boosting keeps chasing residuals, it *can* overfit if you add too many trees — so you use **early stopping**: watch validation loss on a holdout and stop when it stops improving (`early_stopping_rounds`). For class imbalance like churn, **scale_pos_weight** (roughly neg/pos ratio, e.g. ~2.8 on Telco) tells the model to weight the rare class more — pushing recall up, usually at the cost of precision.\n\n**XGBoost** and **LightGBM** are the production-grade implementations (regularization, smart split-finding, native missing-value handling; LightGBM is the faster cousin via leaf-wise growth). The concepts are identical to sklearn's `GradientBoostingClassifier`, which is what the runnable example below uses since it ships with scikit-learn.",
  "showCode": "# sklearn's GradientBoostingClassifier = same idea as XGBoost, batteries included\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import GradientBoostingClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import roc_auc_score\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nfor lr in [0.05, 0.3]:\n    gb = GradientBoostingClassifier(learning_rate=lr, n_estimators=200,\n                                    max_depth=3, random_state=0).fit(Xtr, ytr)\n    auc = roc_auc_score(yte, gb.predict_proba(Xte)[:, 1])\n    print(f\"lr={lr}  test AUC={auc:.3f}\")",
  "showExplain": "Two learning rates, same number of shallow trees: the slower lr=0.05 usually generalizes at least as well as the aggressive lr=0.3 — the core learning_rate vs n_estimators trade-off, shown live.",
  "doPrompt": "Tune for imbalance and watch the recall/precision trade. Loop a few sample_weight settings (or learning rates) and print recall + precision so you see one rise as the other falls. Hint: pass sample_weight to .fit() to upweight the positive class, then compare recall_score vs precision_score.",
  "starterCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import GradientBoostingClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import recall_score, precision_score\nimport numpy as np\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\n# treat the rare class (malignant=0) as positive to mimic churn imbalance\ny = (y == 0).astype(int)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nfor w in [1, 3, 6]:                  # weight applied to positive class\n    sw = np.where(ytr == 1, w, 1)    # hint: upweight positives in training\n    gb = ___                         # GradientBoostingClassifier(random_state=0)\n    gb.fit(Xtr, ytr, sample_weight=sw)\n    pred = gb.predict(Xte)\n    rec  = ___                       # recall_score(yte, pred)\n    prec = ___                       # precision_score(yte, pred)\n    print(f\"pos_weight={w}  recall={rec:.3f}  precision={prec:.3f}\")\n# TODO: note recall climbing while precision slips as weight rises",
  "solution": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import GradientBoostingClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import recall_score, precision_score\nimport numpy as np\n\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\ny = (y == 0).astype(int)            # rare class = positive (imbalance mimic)\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)\n\nfor w in [1, 3, 6]:\n    sw = np.where(ytr == 1, w, 1)   # upweight the positive (rare) class\n    gb = GradientBoostingClassifier(random_state=0)\n    gb.fit(Xtr, ytr, sample_weight=sw)\n    pred = gb.predict(Xte)\n    rec  = recall_score(yte, pred)\n    prec = precision_score(yte, pred)\n    print(f\"pos_weight={w}  recall={rec:.3f}  precision={prec:.3f}\")\n# as the weight rises, the model catches more positives (recall up)\n# but raises more false alarms (precision down) -- the classic trade.\n# In XGBoost the equivalent knob is scale_pos_weight=neg/pos (~2.8 on Telco).",
  "keyTakeaways": [
   "Boosting builds trees sequentially, each correcting the previous trees' residual errors — it reduces bias (bagging reduces variance).",
   "learning_rate and n_estimators trade off: lower rate + more trees generalizes better; together they set capacity.",
   "Boosting can overfit with too many trees, so use early stopping on a validation set.",
   "For imbalance, scale_pos_weight (~neg/pos ratio) upweights the rare class, lifting recall at the cost of precision.",
   "XGBoost/LightGBM are the production winners on tabular data; sklearn's GradientBoostingClassifier shares the exact same concept."
  ],
  "qa": [
   {
    "q": "Bagging vs boosting — explain the difference.",
    "a": "Bagging trains many trees in parallel on bootstrap samples and averages them — it decorrelates errors to cut variance (random forest). Boosting trains trees sequentially, each one fixing the previous ensemble's mistakes — it reduces bias by gradually building a strong learner from weak ones. Bagging is robust and parallelizable; boosting is usually more accurate but more sensitive to tuning and overfitting."
   },
   {
    "q": "What do learning_rate and n_estimators trade off?",
    "a": "learning_rate shrinks each tree's contribution; n_estimators is how many trees you add. A small learning rate makes each step cautious so you need more trees, but it generalizes better; a large rate converges fast but risks overshooting and overfitting. The standard recipe is a low learning rate with many trees plus early stopping to find the right count."
   },
   {
    "q": "How does XGBoost handle imbalanced classes?",
    "a": "Mainly via scale_pos_weight, set roughly to the negative/positive ratio (e.g. ~2.8 on Telco churn), which makes errors on the rare class count more during training — raising recall, typically lowering precision. You can also resample (SMOTE/undersampling) or, often more directly, tune the decision threshold on predicted probabilities to hit your target recall while watching the cost of false alarms."
   },
   {
    "q": "Why is boosting so dominant on tabular data?",
    "a": "It directly minimizes a chosen loss with greedy, error-correcting trees, captures complex feature interactions automatically, needs no scaling, and the modern libraries (XGBoost/LightGBM) add regularization, missing-value handling, and speed. For structured/tabular problems it consistently outperforms both linear models and single-pass ensembles like random forests, which is why it wins most tabular competitions."
   }
  ]
 },
 "ml-z09": {
  "intro": "When 0.17% of transactions are fraud, a model that predicts \"never fraud\" scores 99.8% accuracy and catches zero criminals. This lesson is about the metrics and tricks that survive extreme imbalance.",
  "teach": "**The trap:** with extreme class imbalance (fraud, rare churn, rare disease), accuracy is useless and even ROC-AUC flatters you. ROC-AUC uses the *false-positive rate* (FP / all-negatives). When negatives are 99.8% of the data, even thousands of false alarms barely move that rate, so AUC looks great while your fraud queue is mostly noise.\n\n**The right metric: PR-AUC** (a.k.a. average precision). Precision-recall curves ignore the giant true-negative pile and focus on the two numbers that matter operationally — of the alerts you raise, how many are real (precision), and of the real fraud, how much you catch (recall). Use `average_precision_score` and `precision_recall_curve`.\n\n**Fixing the imbalance — three levers:** (1) `scale_pos_weight` in XGBoost (cheap, no data change — set it to neg/pos ratio); (2) `class_weight='balanced'` in sklearn models (same idea); (3) SMOTE, which synthesizes new minority rows. SMOTE can help but risks leaking patterns if applied before the split, and it inflates training size. Rule: weights first (simple, fast), SMOTE only if it actually moves PR-AUC on a clean held-out set.\n\n**Threshold under asymmetric cost:** a missed fraud might cost $500; a false alarm costs a $5 review. That asymmetry, not the default 0.5, sets your cutoff. Sweep thresholds and pick the one that maximizes expected value or hits a recall target the fraud team can staff.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score, average_precision_score\n\n# Load data, then DOWNSAMPLE positives to fake 1% imbalance (mimics fraud)\nX, y = load_breast_cancer(return_X_y=True)\nrng = np.random.RandomState(0)\npos = np.where(y == 1)[0]\nkeep = rng.choice(pos, size=int(0.01 * (y == 0).sum()), replace=False)\nidx = np.concatenate([np.where(y == 0)[0], keep])\nX, y = X[idx], y[idx]\nprint(\"positive rate:\", round(y.mean(), 4))\n\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n# class_weight handles the imbalance\nm = LogisticRegression(max_iter=5000, class_weight='balanced').fit(Xtr, ytr)\np = m.predict_proba(Xte)[:, 1]\nprint(\"ROC-AUC:\", round(roc_auc_score(yte, p), 3))\nprint(\"PR-AUC :\", round(average_precision_score(yte, p), 3))",
  "showExplain": "ROC-AUC sits near ~0.99 even on this skewed set, while PR-AUC is noticeably lower and more honest about how hard the minority class is — that gap is exactly why you report PR-AUC on imbalanced problems.",
  "doPrompt": "Build a fraud-style classifier on the imbalanced toy set: fit XGBoost (or LogisticRegression) with `scale_pos_weight` / `class_weight`, then pick a threshold that maximizes expected value given save=$500 per caught fraud and cost=$5 per false alarm. Hint: loop `precision_recall_curve` thresholds and compute `tp*500 - fp*5` at each.",
  "starterCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_recall_curve, average_precision_score\n\nX, y = load_breast_cancer(return_X_y=True)\nrng = np.random.RandomState(0)\npos = np.where(y == 1)[0]\nkeep = rng.choice(pos, size=int(0.01 * (y == 0).sum()), replace=False)\nidx = np.concatenate([np.where(y == 0)[0], keep])\nX, y = X[idx], y[idx]\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# hint: class_weight='balanced' is the cheap imbalance fix\nm = LogisticRegression(max_iter=5000, class_weight='balanced').fit(Xtr, ytr)\nproba = m.predict_proba(Xte)[:, 1]\nprint(\"PR-AUC:\", round(average_precision_score(yte, proba), 3))\n\n# TODO: sweep thresholds, compute net value = tp*500 - fp*5 at each, print the best threshold\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import average_precision_score\n\nX, y = load_breast_cancer(return_X_y=True)\nrng = np.random.RandomState(0)\npos = np.where(y == 1)[0]\nkeep = rng.choice(pos, size=int(0.01 * (y == 0).sum()), replace=False)\nidx = np.concatenate([np.where(y == 0)[0], keep])\nX, y = X[idx], y[idx]\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\nm = LogisticRegression(max_iter=5000, class_weight='balanced').fit(Xtr, ytr)\nproba = m.predict_proba(Xte)[:, 1]\nprint(\"PR-AUC:\", round(average_precision_score(yte, proba), 3))\n\nSAVE, COST = 500, 5\nbest_t, best_val = 0.5, -1e9\nfor t in np.linspace(0.05, 0.95, 19):\n    pred = (proba >= t).astype(int)\n    tp = int(((pred == 1) & (yte == 1)).sum())\n    fp = int(((pred == 1) & (yte == 0)).sum())\n    val = tp * SAVE - fp * COST\n    if val > best_val:\n        best_val, best_t = val, t\nprint(f\"best threshold={best_t:.2f}  net value=${best_val}\")",
  "keyTakeaways": [
   "On extreme imbalance, accuracy and ROC-AUC mislead — report PR-AUC (average precision) instead.",
   "ROC-AUC stays optimistic because false-positive rate barely moves when negatives dominate; PR curves ignore the true-negative pile.",
   "Fix imbalance cheaply with scale_pos_weight / class_weight='balanced' before reaching for SMOTE.",
   "The decision threshold, set by the cost of a miss vs a false alarm, matters as much as the model.",
   "Always apply SMOTE only on the training fold, never before the split, or you leak synthetic patterns into test."
  ],
  "qa": [
   {
    "q": "How do you evaluate a model when 0.2% of cases are positive?",
    "a": "Don't use accuracy — a predict-all-negative model scores 99.8%. Use PR-AUC / average precision, plus precision and recall at the operating threshold. ROC-AUC is also too forgiving here because the huge true-negative count keeps the false-positive rate tiny. I'd report the full precision-recall curve and pick a threshold by the fraud team's capacity or expected value."
   },
   {
    "q": "SMOTE vs class weights vs undersampling — trade-offs?",
    "a": "Class weights (scale_pos_weight / class_weight='balanced') are free, don't change the data, and are my default. Undersampling is fast but throws away majority data and adds variance. SMOTE synthesizes minority rows so the model sees more variety, but it can create unrealistic points and must run only on the training fold to avoid leakage. I start with weights and only adopt SMOTE if it actually lifts held-out PR-AUC."
   },
   {
    "q": "Why prefer PR-AUC over ROC-AUC under heavy imbalance?",
    "a": "ROC-AUC uses the false-positive rate (FP over all negatives). When negatives are 99.8% of the data, thousands of false alarms barely change that rate, so AUC looks great even when your alert queue is mostly noise. PR-AUC uses precision, which directly reflects how many flagged cases are real — it's the metric that tracks the operational pain of a fraud team."
   },
   {
    "q": "Your fraud model has recall 0.85 but precision 0.10. Is that good?",
    "a": "It depends entirely on cost asymmetry. Precision 0.10 means 9 of every 10 alerts are false — fine if a review is cheap ($5) and a missed fraud is expensive ($500), because catching 85% of fraud dominates the math. If reviews are costly or the team can't handle the volume, I'd raise the threshold to trade recall for precision. I'd defend the choice with an expected-value calculation, not the raw metric."
   }
  ]
 },
 "ml-z10": {
  "intro": "An SVM doesn't just separate the classes — it finds the widest possible street between them, and only a handful of points (the support vectors) decide where that street goes.",
  "teach": "**Maximum margin:** a linear SVM draws the boundary that maximizes the distance (margin) to the nearest points of each class. Those nearest points are the **support vectors** — the only training rows that matter. Move a far-away point and nothing changes; nudge a support vector and the boundary shifts. That's why SVMs are robust but sensitive to the few points on the frontier.\n\n**The kernel trick:** real data often isn't linearly separable. Instead of manually adding polynomial features, a kernel computes similarity in a higher-dimensional space *without ever building it* — the boundary is curved in the original space. `linear` for roughly-separable data; `rbf` (Gaussian) for complex blobs, the most common default.\n\n**C and gamma — the two dials:** `C` is the regularization strength (low C = wide soft margin, more tolerant of misclassification, less overfit; high C = hard margin, fits training tightly). `gamma` (RBF only) is how far one point's influence reaches — low gamma = smooth, broad boundary; high gamma = wiggly boundary that hugs individual points and overfits. Grid-search the pair together.\n\n**Always scale.** SVMs measure distances, so a feature on a 0–100000 scale (income) drowns a 0–1 feature (churn flag). `StandardScaler` first, every time — same reason KNN needs it. SVMs shine on small-to-medium, clean, high-dimensional data; they get slow on very large datasets.",
  "showCode": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_wine(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# scaling lives INSIDE the pipeline so test data is never fit on\nlin = make_pipeline(StandardScaler(), SVC(kernel='linear')).fit(Xtr, ytr)\nrbf = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=10, gamma='scale')).fit(Xtr, ytr)\nprint(\"linear acc:\", round(lin.score(Xte, yte), 3))\nprint(\"rbf    acc:\", round(rbf.score(Xte, yte), 3))\nprint(\"# support vectors per class:\", rbf.named_steps['svc'].n_support_)",
  "showExplain": "Both kernels score high on clean Wine data; `n_support_` shows only a handful of points per class actually define each boundary — the rest of the training set is irrelevant to the model.",
  "doPrompt": "Tune an RBF SVM on the Wine dataset: scale inside a pipeline, grid-search C and gamma with CV, and compare the tuned RBF accuracy to a plain linear SVM. Hint: GridSearchCV over `svc__C` and `svc__gamma` on a make_pipeline(StandardScaler(), SVC()).",
  "starterCode": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_wine(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# baseline linear SVM\nlin = make_pipeline(StandardScaler(), SVC(kernel='linear')).fit(Xtr, ytr)\nprint(\"linear acc:\", round(lin.score(Xte, yte), 3))\n\npipe = make_pipeline(StandardScaler(), SVC(kernel='rbf'))\n# hint: param names are 'svc__C' and 'svc__gamma'\ngrid = {'svc__C': [0.1, 1, 10, 100], 'svc__gamma': [0.001, 0.01, 0.1, 'scale']}\n# TODO: GridSearchCV(pipe, grid, cv=5), fit, print best_params_ and test accuracy\n",
  "solution": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_wine(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\nlin = make_pipeline(StandardScaler(), SVC(kernel='linear')).fit(Xtr, ytr)\nprint(\"linear acc:\", round(lin.score(Xte, yte), 3))\n\npipe = make_pipeline(StandardScaler(), SVC(kernel='rbf'))\ngrid = {'svc__C': [0.1, 1, 10, 100], 'svc__gamma': [0.001, 0.01, 0.1, 'scale']}\ngs = GridSearchCV(pipe, grid, cv=5).fit(Xtr, ytr)\nprint(\"best params:\", gs.best_params_)\nprint(\"rbf tuned acc:\", round(gs.score(Xte, yte), 3))",
  "keyTakeaways": [
   "An SVM maximizes the margin; only the support vectors (boundary points) define the decision boundary.",
   "The kernel trick fits a curved boundary by computing similarity in a higher dimension without building it explicitly.",
   "C trades training fit vs generalization; gamma (RBF) controls how local the boundary is — tune them together.",
   "SVMs are distance-based, so StandardScaler before fitting is mandatory.",
   "Use linear kernels for roughly-separable data; RBF for complex shapes — but SVMs slow down on very large datasets."
  ],
  "qa": [
   {
    "q": "What is the margin and what are support vectors?",
    "a": "The margin is the width of the empty street between the two classes — the SVM picks the boundary that makes it as wide as possible. Support vectors are the training points sitting right on the edge of that street; they're the only points that determine the boundary. Remove a point far from the margin and the model is unchanged; move a support vector and the boundary shifts."
   },
   {
    "q": "Explain the kernel trick.",
    "a": "Many datasets aren't separable by a straight line, but they often are in a higher-dimensional space. The kernel trick computes the dot products in that higher space directly via a kernel function, so you get a curved decision boundary without ever materializing the extra dimensions. RBF, for example, behaves like an infinite-dimensional feature map — you get the flexibility without the compute cost of building the features."
   },
   {
    "q": "What do C and gamma control in an RBF SVM?",
    "a": "C is regularization: low C allows a wider, softer margin that tolerates some misclassification (less overfit), high C forces a tight fit to the training data. Gamma sets how far a single training point's influence reaches — low gamma gives a smooth, broad boundary, high gamma makes a wiggly boundary that hugs individual points and overfits. You grid-search them jointly because they interact."
   },
   {
    "q": "Why must you scale features before an SVM?",
    "a": "SVMs decide boundaries using distances between points, so a feature with a large numeric range (like income in dollars) will dominate a small-range feature (like a 0/1 flag) purely because of scale, not importance. StandardScaler puts every feature on comparable footing. I put the scaler inside a pipeline so it's fit on training data only and never leaks into the test fold."
   }
  ]
 },
 "ml-z11": {
  "intro": "No labels, no target — just thousands of customers. K-Means is how you find the natural segments hiding in that data and turn them into personas marketing can actually use.",
  "teach": "**Unsupervised learning:** K-Means groups rows into `k` clusters with no target column. It picks `k` centroids, assigns each point to its nearest centroid, recomputes each centroid as the mean of its members, and repeats until assignments stop moving. The output is a cluster label per customer — you interpret what each cluster *means*.\n\n**Choosing k — two tools:** (1) the **elbow method**: plot inertia (total within-cluster distance) vs k; it always falls, so look for the \"elbow\" where extra clusters stop buying much improvement. (2) **silhouette score**: measures how tight-and-separated clusters are, from -1 to 1; pick the k with the highest silhouette. Use both — the elbow is judgment, silhouette is a number.\n\n**Scaling is mandatory.** K-Means uses Euclidean distance, so an income feature (0–150k) will completely dominate an age feature (18–70) unless you `StandardScaler` first — same distance logic as KNN and SVM.\n\n**From clusters to personas:** the deliverable isn't cluster IDs, it's *names*. Group by cluster label, look at the mean of each feature, and translate — \"cluster 2 = high income, low spend → untapped premium prospects.\" That persona table is what a stakeholder remembers. Caveats: K-Means assumes roughly round, similar-sized clusters and you must pick k up front.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\nX = load_iris().data  # ignore the labels - pretend it's unlabeled customers\nXs = StandardScaler().fit_transform(X)\n\nfor k in range(2, 6):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)\n    sil = silhouette_score(Xs, km.labels_)\n    print(f\"k={k}  inertia={km.inertia_:6.1f}  silhouette={sil:.3f}\")",
  "showExplain": "Inertia keeps dropping as k rises (it always does), but silhouette peaks at a specific k — that peak is your data-driven cluster count, confirming the elbow you'd eyeball on the inertia curve.",
  "doPrompt": "Segment the (unlabeled) Iris/Wine features with K-Means: scale, sweep k via the elbow + silhouette to choose k, fit the final model, and print a persona table (mean of each feature per cluster). Hint: after fitting, do a groupby on cluster labels and look at feature means to name each segment.",
  "starterCode": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_iris\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\nd = load_iris()\nX, cols = d.data, d.feature_names\nXs = StandardScaler().fit_transform(X)\n\n# hint: pick k where silhouette is highest\nfor k in range(2, 6):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)\n    print(k, round(silhouette_score(Xs, km.labels_), 3))\n\nbest_k = 0  # TODO: set from the loop above\n# TODO: fit KMeans with best_k, build a DataFrame of original X + cluster, print groupby mean\n",
  "solution": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_iris\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\nd = load_iris()\nX, cols = d.data, d.feature_names\nXs = StandardScaler().fit_transform(X)\n\nscores = {}\nfor k in range(2, 6):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)\n    scores[k] = silhouette_score(Xs, km.labels_)\nbest_k = max(scores, key=scores.get)\nprint(\"chosen k:\", best_k)\n\nkm = KMeans(n_clusters=best_k, n_init=10, random_state=0).fit(Xs)\ndf = pd.DataFrame(X, columns=cols)\ndf['cluster'] = km.labels_\nprint(df.groupby('cluster').mean().round(2))  # persona table: read feature means to name segments",
  "keyTakeaways": [
   "K-Means is unsupervised: it groups rows with no target by iterating assign-to-nearest-centroid then recompute-centroid.",
   "Choose k with the elbow (inertia vs k) plus silhouette score — don't pick k arbitrarily.",
   "Scale features first; K-Means uses Euclidean distance so unscaled large-range features dominate.",
   "The real deliverable is named personas — read each cluster's feature means and translate to business language.",
   "K-Means assumes roughly round, similar-sized clusters and needs k chosen up front; it won't find arbitrary shapes."
  ],
  "qa": [
   {
    "q": "How does K-Means assign and update clusters?",
    "a": "It starts with k centroids (often k-means++ initialization), assigns every point to its nearest centroid by Euclidean distance, then moves each centroid to the mean of the points assigned to it. It repeats assign-then-update until assignments stop changing or it hits max iterations. It's minimizing total within-cluster squared distance (inertia)."
   },
   {
    "q": "How do you choose the number of clusters?",
    "a": "Two complementary tools. The elbow method plots inertia against k and looks for the bend where adding clusters stops meaningfully reducing within-cluster distance. The silhouette score quantifies how tight and well-separated clusters are, so I pick the k with the highest silhouette. I also sanity-check that the resulting segments are interpretable — if k=8 is mathematically marginally better but yields personas nobody can act on, I'd take k=4."
   },
   {
    "q": "Why scale features before clustering?",
    "a": "K-Means measures distance, so a feature with a big numeric range (income, 0–150k) swamps a small-range feature (age, 18–70) and effectively becomes the only thing the clustering sees. StandardScaler puts each feature on comparable units so they contribute fairly. It's the same reason KNN and SVM need scaling."
   },
   {
    "q": "How do you turn clusters into something a stakeholder can use?",
    "a": "Group customers by their cluster label and look at the mean of each feature per cluster, then translate those numbers into named personas — for example 'high income, low spend = untapped premium' or 'young, frequent, low-basket = price-sensitive regulars'. A short persona table with one actionable line per segment is far more memorable than cluster IDs and lets marketing target each group differently."
   }
  ]
 },
 "ml-z12": {
  "intro": "Thirty correlated features, a model that's slow and hard to plot. PCA rotates that data into a handful of new axes that capture most of the signal — fewer dimensions, same story.",
  "teach": "**What PCA computes:** it finds new axes (principal components) that are linear combinations of your original features, ordered so the first captures the most variance, the second the next most, and so on — each orthogonal (uncorrelated) to the last. You then keep the first few components and drop the rest. It's a rotation that concentrates the signal into the leading axes.\n\n**Explained-variance ratio:** each component reports the fraction of total variance it captures. Summing them tells you how much information you keep. A common rule: keep enough components to reach ~90–95% cumulative variance, or pass `PCA(n_components=0.9)` to let sklearn choose for you.\n\n**When to reduce:** (1) **speed** — fewer features means faster training; (2) **visualization** — squash to 2D/3D to plot clusters or classes; (3) **multicollinearity** — PCA produces uncorrelated components, which can stabilize linear models when features are highly correlated.\n\n**The catch — interpretability.** Components are blends of original features (\"0.4×income + 0.3×tenure − 0.2×age...\"), so you lose the clean \"this coefficient = this driver\" story. Use PCA when prediction/speed/viz matters more than explaining individual features. **Always scale first** — PCA chases variance, and an unscaled large-range feature would hijack the first component. Standard move: `PCA` then feed components into a classifier in a pipeline.",
  "showCode": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\n\nX, y = load_breast_cancer(return_X_y=True)  # 30 features\nXs = StandardScaler().fit_transform(X)\n\npca = PCA().fit(Xs)\ncum = np.cumsum(pca.explained_variance_ratio_)\nprint(\"variance by 1st 3 comps:\", pca.explained_variance_ratio_[:3].round(3))\nprint(\"components to reach 90%:\", int(np.argmax(cum >= 0.90) + 1), \"of\", X.shape[1])",
  "showExplain": "The first few components alone capture most of the variance — far fewer than the 30 original features are needed to hit 90%, which is exactly the compression PCA buys you.",
  "doPrompt": "PCA-compress the Breast-Cancer (or Wine) features: scale, keep enough components for ~90% variance, train a classifier on the components, and compare its accuracy to the same model on all original features. Hint: PCA(n_components=0.9) inside a pipeline lets sklearn pick the component count for you.",
  "starterCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.linear_model import LogisticRegression\n\nX, y = load_breast_cancer(return_X_y=True)\n\n# baseline: all 30 features\nfull = make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000))\nprint(\"full acc:\", round(cross_val_score(full, X, y, cv=5).mean(), 3))\n\n# hint: PCA(n_components=0.9) keeps ~90% of variance automatically\n# TODO: build a pipeline scaler -> PCA(0.9) -> LogisticRegression, cross_val_score it, compare\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.linear_model import LogisticRegression\n\nX, y = load_breast_cancer(return_X_y=True)\n\nfull = make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000))\nprint(\"full acc:\", round(cross_val_score(full, X, y, cv=5).mean(), 3))\n\nreduced = make_pipeline(StandardScaler(), PCA(n_components=0.9),\n                        LogisticRegression(max_iter=5000))\nprint(\"PCA acc :\", round(cross_val_score(reduced, X, y, cv=5).mean(), 3))\n\n# how many components survived\nreduced.fit(X, y)\nprint(\"components kept:\", reduced.named_steps['pca'].n_components_, \"of\", X.shape[1])",
  "keyTakeaways": [
   "PCA finds orthogonal axes ordered by variance captured; keep the leading few to reduce dimensions.",
   "Use the explained-variance ratio (cumulative ~90–95%) to decide how many components to keep.",
   "PCA helps with speed, 2D/3D visualization, and multicollinearity — components are uncorrelated.",
   "It costs interpretability: components are blends of features, so you lose clean per-feature explanations.",
   "Always StandardScale before PCA, since PCA maximizes variance and would otherwise be hijacked by large-range features."
  ],
  "qa": [
   {
    "q": "What does PCA actually compute?",
    "a": "It finds a new set of axes — principal components — that are linear combinations of the original features, ordered so the first captures the most variance, the next the second most, and each is orthogonal to the others. Mathematically it's the eigenvectors of the feature covariance matrix. You then project the data onto the leading components, which concentrates the signal into a few uncorrelated dimensions."
   },
   {
    "q": "How do you decide how many components to keep?",
    "a": "I look at the cumulative explained-variance ratio and keep enough components to reach a threshold like 90–95% — or just pass n_components=0.9 and let sklearn pick. A scree plot (variance per component) helps spot the elbow. If the goal is plotting, I keep 2 or 3; if it's speed or denoising, I keep whatever hits my variance target."
   },
   {
    "q": "When does PCA help and when does it hurt interpretability?",
    "a": "PCA helps when you care about speed, visualization, denoising, or taming multicollinearity — the uncorrelated components can stabilize a linear model. It hurts interpretability because each component is a blend of many original features, so you lose the clean 'this coefficient equals this business driver' story. If a stakeholder needs to know which features drive the outcome, I'd keep the original features or use a tree-based importance instead."
   },
   {
    "q": "Why must you scale before PCA?",
    "a": "PCA maximizes variance, and variance is scale-dependent. An unscaled feature with a large range (income in dollars) would carry most of the raw variance and dominate the first component regardless of how informative it actually is. StandardScaler puts every feature on equal variance footing so PCA reflects structure, not units."
   }
  ]
 },
 "ml-a01": {
  "intro": "Interviewers rarely ask 'can you code XGBoost' — they ask 'which model would you reach for and why.' A one-page decision framework lets you answer in 10 seconds and sound senior.",
  "teach": "Model choice is mostly a lookup, not a guess. Three questions narrow it fast: **(1) What is the target?** A number you predict (LTV, sale price) is *regression*; a label (churn yes/no, fraud) is *classification*; no label at all (find segments) is *clustering*. **(2) How big and clean is the data?** Small/clean and you want to explain it: linear or logistic regression. Big/messy with mixed feature types: tree ensembles (Random Forest, XGBoost). **(3) Do you need to explain it or maximize accuracy?** A churn model the retention team must trust → logistic regression with odds-ratio drivers. A fraud scorer judged on catch-rate → gradient boosting.\n\nThe non-negotiable discipline is **baseline first**. Before any fancy model, state the dumb baseline: for churn, 'always predict the majority class' (73% accuracy if 27% churn). For LTV, 'predict the mean.' Your real model only earns its keep by beating that — and naming the baseline is how you show you won't be fooled by a 73%-accuracy model that catches zero churners.\n\nA rough cheat for fintech work: **churn/fraud → logistic (interpretable) then XGBoost (accuracy); LTV/spend forecast → linear/Ridge then gradient boosting; segmentation → K-Means.** When in doubt on tabular data, a Random Forest is the strong no-fuss default that rarely embarrasses you.\n\nWhen you'd NOT use XGBoost: tiny datasets (it overfits and a linear model is more honest), when the stakeholder needs a coefficient-level explanation, or when a single transparent rule is a regulatory requirement.",
  "showCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)  # 0/1 label -> classification\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=.3, random_state=0)\n\n# baseline FIRST, then the real model\nbase = DummyClassifier(strategy='most_frequent').fit(Xtr, ytr)\nmodel = LogisticRegression(max_iter=5000).fit(Xtr, ytr)\nprint('baseline acc :', round(base.score(Xte, yte), 3))\nprint('logistic acc :', round(model.score(Xte, yte), 3))",
  "showExplain": "The target is a 0/1 label, so this is classification and logistic regression is the interpretable starting pick. The baseline (~0.63, always-guess-majority) proves the logistic model (~0.95) is actually learning, not just riding class imbalance.",
  "doPrompt": "Write `pick_model(target_type, data_size, need_explain)` that returns a recommended starting model string, then call it for the 5 fintech prompts (churn, fraud, LTV, segmentation, spam). Hint: branch on target_type first ('number'/'label'/'none'), then refine 'label' by need_explain.",
  "starterCode": "# hint: target_type in {'number','label','none'}; refine on data_size + need_explain\ndef pick_model(target_type, data_size, need_explain):\n    # TODO: return a model name string\n    pass\n\nprompts = [\n    ('churn',        'label',  'small', True),\n    ('fraud',        'label',  'big',   False),\n    ('LTV',          'number', 'big',   False),\n    ('segmentation', 'none',   'big',   False),\n    ('spam',         'label',  'big',   False),\n]\nfor name, t, size, expl in prompts:\n    print(name, '->', pick_model(t, size, expl))",
  "solution": "def pick_model(target_type, data_size, need_explain):\n    if target_type == 'none':\n        return 'K-Means (clustering)'\n    if target_type == 'number':\n        return 'Linear/Ridge' if need_explain or data_size == 'small' else 'Gradient Boosting'\n    # target_type == 'label' (classification)\n    if need_explain or data_size == 'small':\n        return 'Logistic Regression'\n    return 'XGBoost / Random Forest'\n\nprompts = [\n    ('churn',        'label',  'small', True),\n    ('fraud',        'label',  'big',   False),\n    ('LTV',          'number', 'big',   False),\n    ('segmentation', 'none',   'big',   False),\n    ('spam',         'label',  'big',   False),\n]\nfor name, t, size, expl in prompts:\n    print(name, '->', pick_model(t, size, expl))\n# churn->Logistic (explainable), fraud->XGBoost, LTV->Gradient Boosting,\n# segmentation->K-Means, spam->XGBoost (Naive Bayes also a classic text baseline)",
  "keyTakeaways": [
   "Three questions decide the model: target type (number/label/none) → data size & cleanliness → interpretability need.",
   "Always state the dumb baseline (majority class, or predict the mean) before the fancy model — it's how you avoid being fooled by accuracy.",
   "Interpretable defaults: logistic for churn, linear/Ridge for LTV; accuracy defaults: XGBoost/Random Forest on tabular data; K-Means for segments.",
   "Skip XGBoost on tiny data, when a coefficient-level explanation is required, or when a transparent rule is a compliance requirement."
  ],
  "qa": [
   {
    "q": "Given problem X, which model would you start with and why?",
    "a": "I map it through three questions: what's the target (number → regression, label → classification, none → clustering), how big/clean is the data, and do I need to explain it. For churn I'd start with logistic regression because the retention team needs to trust the drivers, then benchmark XGBoost for accuracy. I always name a baseline first — majority-class for churn — so I know the model actually adds value."
   },
   {
    "q": "When would you NOT use XGBoost?",
    "a": "On very small datasets where it overfits and a linear/logistic model is more honest; when the stakeholder needs coefficient-level interpretability; or when regulation requires a transparent, auditable rule. XGBoost shines on big, messy, mixed-type tabular data — outside that its complexity isn't worth it."
   },
   {
    "q": "How do you justify model choice to a non-technical stakeholder?",
    "a": "I frame it as a trade-off they care about: 'This logistic model is a bit less accurate but tells us exactly which factors drive churn — month-to-month contract roughly triples the odds — so the retention team can act on it.' I tie the choice to the business decision (explain vs. catch-rate), not to algorithm internals."
   },
   {
    "q": "Why insist on a baseline before building a real model?",
    "a": "Because metrics are meaningless without a reference. A churn model with 73% accuracy sounds great until you realize always-predict-'stay' also gets 73%. The baseline tells you whether the model learned anything and frames the lift you're actually delivering."
   }
  ]
 },
 "ml-a02": {
  "intro": "A churn model isn't a notebook number — it's a live decision. This lesson connects each slider move (tenure, contract, charges) to a probability, and the probability to a retention action via the threshold.",
  "teach": "A logistic churn model outputs a **probability** P(churn) between 0 and 1, computed from the customer's features. Each feature has a learned weight (coefficient); pushing a high-risk feature up pushes the probability up. In the ChurnDemo, dragging **tenure down**, **contract to month-to-month**, and **monthly charges up** should all raise P(churn) — and that should match the odds-ratio drivers from the logistic lesson (month-to-month contract and short tenure are the loudest signals).\n\nThe model never makes a decision by itself. You set a **threshold** t: if P(churn) ≥ t, flag the customer for a retention offer; otherwise leave them alone. Lower t = catch more churners but waste more offers on people who'd have stayed (false alarms). Higher t = fewer wasted offers but you miss real churners. The threshold is a *business* dial, not a model property.\n\nIn production this becomes a pipeline: features stream in → model scores P(churn) nightly → anyone above threshold lands on the retention team's call list with their top risk drivers attached. The narration that wins interviews is: 'This month-to-month customer with 3 months tenure and \\$95 charges scores 0.78; that's above our 0.5 threshold, so they get a save offer — and the driver breakdown tells the agent to pitch an annual contract.'\n\nKey instinct: the same model serves many thresholds. If retention budget shrinks, you raise the threshold to call only the highest-risk customers — no retraining needed.",
  "showCode": "import numpy as np\n\n# tiny hand-built logistic churn scorer (weights ~ odds-ratio drivers)\ndef p_churn(tenure, month_to_month, monthly_charges):\n    z = -1.0 - 0.05*tenure + 1.3*month_to_month + 0.02*monthly_charges\n    return 1 / (1 + np.exp(-z))  # sigmoid -> probability\n\nfor t, m2m, chg in [(3, 1, 95), (24, 0, 60), (1, 1, 80)]:\n    p = p_churn(t, m2m, chg)\n    print(f'tenure={t:>2} m2m={m2m} charge=${chg}  P(churn)={p:.2f}  ->',\n          'FLAG' if p >= 0.5 else 'keep')",
  "showExplain": "Short tenure + month-to-month + high charges drives P(churn) up (~0.78); a loyal 24-month annual customer drops near ~0.2. The 0.5 threshold turns each probability into a concrete FLAG/keep retention action.",
  "doPrompt": "Reuse `p_churn` and write `retention_action(p, threshold, save_value, offer_cost)` that returns 'offer' only when flagged AND the offer is worth it, then sweep thresholds 0.3/0.5/0.7 on the 3 customers. Hint: only offer when p>=threshold; expected save is p*save_value vs offer_cost.",
  "starterCode": "import numpy as np\ndef p_churn(tenure, m2m, charges):\n    z = -1.0 - 0.05*tenure + 1.3*m2m + 0.02*charges\n    return 1/(1+np.exp(-z))\n\n# hint: flag if p>=threshold; only worth it if p*save_value > offer_cost\ndef retention_action(p, threshold, save_value, offer_cost):\n    # TODO: return 'offer' or 'skip'\n    pass\n\ncusts = [(3,1,95), (24,0,60), (1,1,80)]\nfor th in (0.3, 0.5, 0.7):\n    print('threshold', th, [retention_action(p_churn(*c), th, 500, 50) for c in custs])",
  "solution": "import numpy as np\ndef p_churn(tenure, m2m, charges):\n    z = -1.0 - 0.05*tenure + 1.3*m2m + 0.02*charges\n    return 1/(1+np.exp(-z))\n\ndef retention_action(p, threshold, save_value, offer_cost):\n    if p >= threshold and p * save_value > offer_cost:\n        return 'offer'\n    return 'skip'\n\ncusts = [(3,1,95), (24,0,60), (1,1,80)]\nfor th in (0.3, 0.5, 0.7):\n    print('threshold', th, [retention_action(p_churn(*c), th, 500, 50) for c in custs])\n# lower threshold -> more 'offer's (catch more, waste more); higher -> only top risk",
  "keyTakeaways": [
   "A logistic model outputs a probability; each feature nudges it via its coefficient (short tenure + month-to-month + high charges = higher P(churn)).",
   "The threshold, not the model, converts a probability into an action — and it's a business dial you tune without retraining.",
   "Lower threshold catches more churners but wastes more offers; higher threshold is stingier but misses some.",
   "In production: score nightly, flag everyone above threshold, attach the top risk drivers so the agent knows what to pitch."
  ],
  "qa": [
   {
    "q": "Walk me through how your churn model would be used in production.",
    "a": "Features for active customers stream in and the model scores P(churn) on a schedule, say nightly. Anyone above the chosen threshold lands on the retention team's outreach list with their top risk drivers attached. The threshold is set by economics — value of a save vs. cost of an offer — and we can raise it when budget is tight without retraining the model."
   },
   {
    "q": "Which inputs move the prediction most, and does that make business sense?",
    "a": "Contract type (month-to-month vs. annual) and tenure move it most, with monthly charges third — exactly the odds-ratio drivers from the logistic model. It makes sense: a brand-new month-to-month customer paying a high bill has every reason and zero friction to leave, while a long-tenure annual customer is locked in and habituated."
   },
   {
    "q": "Why output a probability instead of a yes/no churn label directly?",
    "a": "A probability lets the business choose its own cutoff and rank customers by risk for limited budget. With a hard label you've baked in one threshold and lost the ability to triage — a 0.92 and a 0.51 would look identical even though one is far more urgent."
   }
  ]
 },
 "ml-a03": {
  "intro": "This is the capstone that turns a pile of lessons into one portfolio deliverable: take Telco from raw CSV to a model bake-off to a one-page retention memo with a profit-maximizing threshold an executive could sign off on.",
  "teach": "The capstone stitches the whole curriculum into a single reproducible flow: **EDA → clean & feature-engineer → train/test split → model bake-off → threshold economics → stakeholder recommendation.** The skill being graded is judgment, not any single model.\n\nThe **bake-off** trains three contenders on the same split — logistic regression (interpretable baseline), Random Forest (no-fuss default), XGBoost (accuracy ceiling) — and compares them on the metric that matches the business goal. For churn that's **recall on the churn class** (are we catching the people who actually leave?), not raw accuracy, because a lazy 'predict stays' model already scores ~73%. You report a results table side by side so the choice is defensible.\n\nThe model only produces probabilities; **threshold economics** turns them into money. Define `Net value = caught × save − false_alarms × offer`, sweep the threshold, and pick the profit-max point. This is what makes the recommendation business-grade: you're not optimizing an abstract metric, you're maximizing retained revenue net of offer cost.\n\nThe deliverable is three things: a **reproducible repo** (run it on next month's CSV and get the same answer), a **results table** (models × metrics), and a **one-page memo** ('We recommend XGBoost at threshold 0.35, projected to retain \\$X/month net of offer cost, driven by month-to-month contracts'). The memo, not the notebook, is what gets you hired.",
  "showCode": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import recall_score\n\n# stand-in for Telco: same bake-off shape on a bundled 0/1 dataset\nX, y = load_breast_cancer(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=.3, stratify=y, random_state=0)\n\nmodels = {'logistic': LogisticRegression(max_iter=5000),\n          'forest':   RandomForestClassifier(random_state=0)}\nfor name, m in models.items():\n    m.fit(Xtr, ytr)\n    print(f'{name:8s} recall={recall_score(yte, m.predict(Xte)):.3f}')",
  "showExplain": "Same split, two models, one business-aligned metric (recall) printed side by side — that's the bake-off pattern. On Telco you'd add XGBoost and pick by churn recall plus expected value, not accuracy.",
  "doPrompt": "Write `net_value(proba, y_true, threshold, save, offer)` computing caught×save − false_alarms×offer, then sweep thresholds and pick the profit-max point on a fitted model's predicted probabilities. Hint: caught = (pred & y_true).sum(); false_alarms = (pred & ~y_true).sum().",
  "starterCode": "import numpy as np\n# proba: P(churn) array; y_true: 0/1 actual churn\ndef net_value(proba, y_true, threshold, save, offer):\n    pred = (proba >= threshold).astype(int)\n    # hint: caught = predicted-1 AND actually-1 ; false_alarms = predicted-1 AND actually-0\n    # TODO: return caught*save - false_alarms*offer\n    pass\n\n# toy probabilities + truth to test the sweep\nproba = np.array([0.1, 0.4, 0.6, 0.8, 0.35, 0.9])\ny_true = np.array([0,   1,   0,   1,   1,    1])\nfor t in (0.3, 0.5, 0.7):\n    print(t, net_value(proba, y_true, t, save=500, offer=50))",
  "solution": "import numpy as np\ndef net_value(proba, y_true, threshold, save, offer):\n    pred = (proba >= threshold).astype(int)\n    caught = int(((pred == 1) & (y_true == 1)).sum())\n    false_alarms = int(((pred == 1) & (y_true == 0)).sum())\n    return caught * save - false_alarms * offer\n\nproba = np.array([0.1, 0.4, 0.6, 0.8, 0.35, 0.9])\ny_true = np.array([0,   1,   0,   1,   1,    1])\nscores = {t: net_value(proba, y_true, t, 500, 50) for t in (0.3, 0.5, 0.7)}\nbest = max(scores, key=scores.get)\nprint(scores, '-> pick threshold', best)\n# pick the threshold that maximizes retained value net of offer cost",
  "keyTakeaways": [
   "The capstone is judgment across the full pipeline: EDA → features → bake-off → threshold economics → memo, all reproducible.",
   "Bake off logistic / Random Forest / XGBoost on one split and compare on the business metric (churn recall), not accuracy.",
   "Pick the threshold with Net value = caught×save − false_alarms×offer — optimize money, not an abstract score.",
   "Deliver three artifacts: a rerunnable repo, a models×metrics results table, and a one-page business memo with the recommended model + threshold."
  ],
  "qa": [
   {
    "q": "Walk me through a project end to end.",
    "a": "On Telco churn I start with EDA and cleaning (TotalCharges has blank strings to coerce), engineer tenure buckets and a 0/1 churn flag, then a stratified train/test split. I bake off logistic, Random Forest, and XGBoost on the same split, compare them on churn recall, then sweep the decision threshold by expected value. The deliverable is a reproducible repo, a results table, and a one-page memo recommending a model and threshold with the projected dollar impact."
   },
   {
    "q": "How did you choose your final model and threshold?",
    "a": "Model by the business-aligned metric — churn recall plus expected value, not accuracy, since a lazy model already hits ~73%. The threshold by economics: I compute Net value = caught×save − false_alarms×offer across thresholds and pick the profit-max point. That keeps the choice defensible to finance, not just to a data-science reviewer."
   },
   {
    "q": "What would you do next to improve it?",
    "a": "Add features (usage trends, support-ticket counts, payment failures), try probability calibration so the threshold economics are trustworthy, monitor for drift month over month, and run an A/B test on the actual retention offer to validate that the predicted saves materialize. I'd also revisit the threshold as offer costs or save value change."
   },
   {
    "q": "Why recall over accuracy for the churn model?",
    "a": "Because the cost of missing a churner (lost lifetime value) usually dwarfs the cost of a wasted retention offer. Accuracy is dominated by the majority 'stays' class, so a model can look great while catching almost no churn. Recall directly measures the share of real churners we flag, which is what the retention program is paid to do."
   }
  ]
 },
 "ml-a04": {
  "intro": "Interviews test whether you can *say* the concept crisply, not just code it. This drill turns every lesson's interview list into rapid-fire cards you answer out loud in 2-3 sentences with one customer-analytics example.",
  "teach": "The format that wins ML interviews is **concept + one-line why + one concrete example**, landed in two or three sentences. Rambling signals shaky understanding; a tight answer with a churn/fraud example signals you've actually done the work. This lesson is a self-quiz: answer the card aloud, then check against the model answer.\n\nThe high-frequency cards cluster into a few themes. **Bias vs. variance:** bias is underfitting (model too simple, misses the signal), variance is overfitting (model memorizes noise); the tell is the train-vs-test gap. **Regularization:** a penalty on coefficient size to fight overfitting — L2/Ridge shrinks weights smoothly, L1/Lasso can zero them out (feature selection). **Imbalance:** accuracy lies, so use recall/PR-AUC and tools like class weights, `scale_pos_weight`, or resampling. **Bagging vs. boosting:** bagging trains trees in parallel on bootstrap samples to cut variance (Random Forest); boosting trains them sequentially, each fixing the last one's errors, to cut bias (XGBoost).\n\n**How each model predicts**, in one line each: linear/logistic = weighted sum of features (logistic squashed through a sigmoid to a probability); KNN = vote of the k closest points; decision tree = follow yes/no splits to a leaf; random forest = average many trees; boosting = sum of error-correcting trees; K-Means = nearest centroid; Naive Bayes = pick the class with highest probability under a word-independence assumption.\n\n**Why scale:** distance- and gradient-based models (KNN, SVM, logistic) are sensitive to feature magnitude, so a \\$5,000 charges column would swamp a 12-month tenure column; tree models don't care because they split on order, not distance.",
  "showCode": "# flashcard self-quiz harness: prompt, reveal, score\ncards = [\n    ('Bias vs variance?',\n     'Bias = underfit (too simple); variance = overfit (memorizes noise). Tell: train-vs-test gap.'),\n    ('L1 vs L2 regularization?',\n     'Both penalize big coefficients; L2/Ridge shrinks smoothly, L1/Lasso zeros some out (feature selection).'),\n    ('Handle class imbalance?',\n     'Use recall/PR-AUC not accuracy; class_weight / scale_pos_weight / resampling; tune the threshold.'),\n]\nfor i, (q, a) in enumerate(cards, 1):\n    print(f'Q{i}: {q}')\n    print(f'    A: {a}\\n')  # say it out loud BEFORE reading the A",
  "showExplain": "A trivial harness loops question/answer cards — the point is to answer aloud first, then reveal. Real drill draws ~20 cards from every lesson's interview list and checks each against a 2-3 sentence model answer.",
  "doPrompt": "Build a `quiz(cards, shuffle=True)` that prints each question, waits (here: prints a blank line for your spoken answer), then reveals the model answer; add 2 of your own cards. Hint: random.shuffle a copy of the list so you don't memorize order.",
  "starterCode": "import random\ncards = [\n    ('Bagging vs boosting?', 'Bagging: parallel trees on bootstraps, cuts variance (RF). Boosting: sequential, each fixes prior errors, cuts bias (XGBoost).'),\n    ('Why scale for KNN/SVM but not trees?', 'Distance/gradient models are magnitude-sensitive; trees split on order so scale is irrelevant.'),\n    # TODO: add 2 more cards (q, model-answer)\n]\n# hint: shuffle a COPY, then loop; print q, a blank 'your answer' line, then the model answer\ndef quiz(cards, shuffle=True):\n    pass\nquiz(cards)",
  "solution": "import random\ncards = [\n    ('Bagging vs boosting?', 'Bagging: parallel trees on bootstraps, cuts variance (RF). Boosting: sequential, each fixes prior errors, cuts bias (XGBoost).'),\n    ('Why scale for KNN/SVM but not trees?', 'Distance/gradient models are magnitude-sensitive; trees split on order so scale is irrelevant.'),\n    ('What does R^2=0.58 mean?', 'The model explains 58% of the variance in the target vs. just predicting the mean.'),\n    ('Why is accuracy misleading for churn?', 'With 27% churn, always-predict-stay scores 73% yet catches zero churners; use recall/PR-AUC instead.'),\n]\n\ndef quiz(cards, shuffle=True):\n    deck = cards[:]\n    if shuffle:\n        random.shuffle(deck)\n    for i, (q, a) in enumerate(deck, 1):\n        print(f'Q{i}: {q}')\n        print('    (say your answer out loud)')\n        print(f'    model answer: {a}\\n')\n\nquiz(cards)",
  "keyTakeaways": [
   "Winning interview answers are concept + one-line why + one customer-analytics example, in 2-3 sentences — practice them out loud.",
   "Bias = underfit, variance = overfit; the train-vs-test gap is the diagnostic.",
   "Regularization penalizes big coefficients: L2/Ridge shrinks smoothly, L1/Lasso zeros some (feature selection); bagging cuts variance, boosting cuts bias.",
   "Scaling matters for distance/gradient models (KNN, SVM, logistic), not for trees, which split on order."
  ],
  "qa": [
   {
    "q": "Explain bias vs variance.",
    "a": "Bias is underfitting — the model is too simple to capture the pattern, so it's wrong on both train and test. Variance is overfitting — it memorizes noise, nailing train but failing on test. The tell is the gap: a churn tree that scores 0.99 on train and 0.72 on test is high-variance, and I'd prune it or add regularization."
   },
   {
    "q": "What is regularization and how do L1/L2 differ?",
    "a": "Regularization adds a penalty on coefficient size to discourage overfitting. L2 (Ridge) shrinks all weights smoothly toward zero; L1 (Lasso) can push some weights exactly to zero, doing automatic feature selection. On a wide churn feature set, Lasso is handy for dropping noise features down to the handful that actually drive churn."
   },
   {
    "q": "Bagging vs boosting.",
    "a": "Bagging trains many trees in parallel on bootstrap samples and averages them to cut variance — that's a Random Forest. Boosting trains trees sequentially, each one correcting the previous tree's errors, which cuts bias — that's XGBoost. Forests are the robust default; boosting usually squeezes out the top tabular accuracy on something like churn."
   },
   {
    "q": "How would you handle class imbalance?",
    "a": "First stop trusting accuracy and switch to recall and PR-AUC, since with 27% churn a do-nothing model already hits 73%. Then I'd apply class weights or scale_pos_weight, consider resampling like SMOTE, and tune the decision threshold by expected value. The goal is catching churners, not inflating a misleading accuracy number."
   },
   {
    "q": "How does each classic model make a prediction?",
    "a": "Linear/logistic: a weighted sum of features, logistic squashed to a probability by the sigmoid. KNN: majority vote of the k nearest points. Decision tree: follow yes/no splits to a leaf; random forest averages many such trees; boosting sums error-correcting trees. K-Means assigns the nearest centroid, and Naive Bayes picks the class with highest probability under a feature-independence assumption."
   },
   {
    "q": "Why do some models need feature scaling and others don't?",
    "a": "Distance- and gradient-based models — KNN, SVM, logistic regression — are sensitive to feature magnitude, so an unscaled \\$5,000 charges column would dominate a 0-72 tenure column and distort the result. Tree-based models split on the order of values, not their scale, so scaling them is unnecessary."
   }
  ]
 },
 "nlp-01": {
  "intro": "Every text model you'll ever use — spam filters, sentiment scorers, churn-reason taggers — starts with the same problem: a model does math, and \"Great app, love it!\" is not a number. This lesson is the bridge from raw text to a feature matrix you can hand to scikit-learn.",
  "teach": "A model is just arithmetic on numbers (multiply, add, optimize). It literally cannot consume the string `\"love it\"` — there's no number to multiply. So every NLP pipeline does one job before any modeling: **turn text into numbers**. That conversion is called *vectorization*.\n\nThe core pipeline is four steps: **raw text -> tokens -> vocabulary -> vectors -> model**. (1) *Tokenize*: split each document into pieces (usually words). (2) *Build a vocabulary*: the sorted set of all unique tokens across your corpus — this fixes the column order. (3) *Vectorize*: turn each document into a row of numbers, one slot per vocab word. The simplest scheme is a **count vector** (Bag-of-Words): slot = how many times that word appears. (4) Feed the resulting matrix to any model you already know — logistic regression, random forest, etc.\n\nThink of it like one-hot encoding a categorical column, but the \"categories\" are words and a document can contain several. If your vocab is `[app, buggy, great, love]`, then `\"love the great app\"` becomes `[1, 0, 1, 1]` — same shape as a row in a churn feature table. Once text is a matrix of rows x features, NLP *is* just the tabular ML you already do.\n\nThe catch: this throws away word order (\"not good\" and \"good not\" look identical) and treats every word as independent. That's fine for a first baseline and is exactly what TF-IDF + logistic regression — a shockingly strong text baseline — runs on. Later lessons refine each step (better tokenization, cleaning, smarter weights).",
  "showCode": "# Bag-of-Words by hand on 3 toy reviews\nreviews = [\"Great app love it\", \"App is buggy buggy\", \"Love the great app\"]\ntokens = [r.lower().split() for r in reviews]            # 1. tokenize\nvocab = sorted({t for toks in tokens for t in toks})    # 2. vocabulary\nidx = {w: i for i, w in enumerate(vocab)}\n\ndef to_vec(toks):                                        # 3. vectorize\n    v = [0] * len(vocab)\n    for t in toks:\n        v[idx[t]] += 1\n    return v\n\nprint(vocab)\nfor r, toks in zip(reviews, tokens):\n    print(to_vec(toks), r)",
  "showExplain": "`vocab` becomes the column order `['app','buggy','great','is','it','love','the']`. Each review is now a 7-number row — `[1,2,0,1,0,0,0]` means review 2 has 'app' once and 'buggy' twice. That matrix is model-ready.",
  "doPrompt": "Add a 4th review and a `count_in_corpus(word)` helper that returns how many documents contain a given word (document frequency). Hint: loop the token lists and count how many contain the word — that's `df`, the number you'll need for TF-IDF later.",
  "starterCode": "reviews = [\"Great app love it\", \"App is buggy buggy\", \"Love the great app\",\n           \"buggy app crashed\"]  # added a 4th\ntokens = [r.lower().split() for r in reviews]\nvocab = sorted({t for toks in tokens for t in toks})\n\n# hint: count DOCUMENTS containing the word, not total occurrences\ndef count_in_corpus(word):\n    # TODO: return number of token-lists that contain `word`\n    pass\n\nfor w in [\"app\", \"buggy\", \"love\"]:\n    print(w, count_in_corpus(w))",
  "solution": "reviews = [\"Great app love it\", \"App is buggy buggy\", \"Love the great app\",\n           \"buggy app crashed\"]\ntokens = [r.lower().split() for r in reviews]\nvocab = sorted({t for toks in tokens for t in toks})\n\ndef count_in_corpus(word):\n    return sum(1 for toks in tokens if word in toks)\n\nfor w in [\"app\", \"buggy\", \"love\"]:\n    print(w, count_in_corpus(w))\n# app 4  (in every doc)  buggy 2  love 2",
  "keyTakeaways": [
   "Models do math, not language — every NLP pipeline must first turn text into numbers (vectorization).",
   "The pipeline is raw text -> tokens -> vocabulary -> vectors -> model; the vocabulary fixes the column order.",
   "Bag-of-Words = one column per vocab word, value = count; it's one-hot encoding generalized to multi-word rows.",
   "Once text is a rows x features matrix, you reuse the exact tabular models (logistic regression, RF) you already know.",
   "BoW ignores word order and word meaning — good enough for a baseline, refined by later lessons."
  ],
  "qa": [
   {
    "q": "What is NLP and why can't a model take raw text as input?",
    "a": "NLP (natural language processing) is getting machines to work with human language. A model is numeric — it multiplies and sums numbers to make predictions — so it can't consume a raw string like 'love it'. We must first convert text into numbers (vectorize) before any model can use it."
   },
   {
    "q": "Walk me through the steps of a basic text-classification pipeline.",
    "a": "Tokenize each document into words; build a vocabulary (the set of unique tokens) to fix the feature columns; vectorize each document into a numeric row (e.g., word counts for Bag-of-Words, or TF-IDF weights); then train a standard classifier like logistic regression on that matrix and evaluate. For example, turning customer reviews into TF-IDF vectors and predicting a 1-star vs 5-star label."
   },
   {
    "q": "What does it mean to 'vectorize' text?",
    "a": "To represent each document as a fixed-length vector of numbers so a model can process it. In Bag-of-Words, each position corresponds to a vocabulary word and the value is its count in that document; TF-IDF uses weighted values instead of raw counts. Every document maps to the same-length vector, giving you a rows-by-features matrix just like any tabular dataset."
   },
   {
    "q": "What information does Bag-of-Words throw away, and why might that be okay?",
    "a": "It discards word order and any sense of meaning or similarity between words — 'service was not good' and 'good was not service' look identical, and 'great' and 'excellent' are treated as unrelated columns. It's okay as a baseline because for many tasks (spam, topic, coarse sentiment) word presence alone is highly predictive, and a BoW/TF-IDF + logistic regression baseline is fast, interpretable, and often hard to beat."
   }
  ]
 },
 "nlp-02": {
  "intro": "`text.split()` feels like tokenization until your first real review: `\"Don't!! LOVE it 5/5\"`. Split it and you get garbage tokens like `\"Don't!!\"` and `\"5/5\"`. Tokenization is the unglamorous step that quietly decides how good every downstream model can be.",
  "teach": "**Tokenization** is splitting text into the units a model will count. Naive `.split()` only breaks on whitespace, so punctuation stays glued to words (`\"it!\"` != `\"it\"`), casing fragments the vocab (`\"LOVE\"` != `\"love\"`), and contractions/symbols become noise tokens. Each variant becomes its own vocabulary column, bloating the feature space and splitting signal that should be combined.\n\nThe quick fix is a regex word tokenizer: lowercase, then pull out word-character runs with `re.findall(r\"\\w+\", text)`. This drops punctuation and unifies casing — production libraries like NLTK's `word_tokenize` or spaCy do a smarter version (keeping `\"don't\"` sensible, handling URLs, etc.), but the regex captures the idea and runs anywhere.\n\nThere are three granularities. **Word-level**: intuitive, but the vocabulary explodes and every unseen word at prediction time is out-of-vocabulary (OOV) — invisible to the model. **Character-level**: tiny vocab (~100 symbols), zero OOV, but sequences get very long and each token carries little meaning. **Subword** (BPE / WordPiece): the modern middle ground — common words stay whole, rare words split into reusable pieces (`\"unhappiness\"` -> `\"un\"`, `\"happi\"`, `\"ness\"`). A made-up word still tokenizes into known pieces, so there's effectively no OOV.\n\nThis is why transformers (BERT, GPT) use subword tokenization: a fixed ~30k-token vocabulary covers any input, balances sequence length against meaning, and gracefully handles typos and novel words. For your classic TF-IDF baselines, a regex/NLTK word tokenizer is the right tool; subword is what to reach for once you move into the deep-learning track.",
  "showCode": "import re\ntext = \"Don't!! LOVE it 5/5\"\n\nprint(\"split() :\", text.split())                 # punctuation glued on, casing kept\nprint(\"regex   :\", re.findall(r\"\\w+\", text.lower()))\n\n# vocab impact across a tiny corpus\ndocs = [\"LOVE it!\", \"i love it\", \"Love, love it.\"]\nnaive = {w for d in docs for w in d.split()}\nclean = {w for d in docs for w in re.findall(r\"\\w+\", d.lower())}\nprint(\"vocab naive:\", sorted(naive))\nprint(\"vocab regex:\", sorted(clean))",
  "showExplain": "`.split()` yields `\"Don't!!\"`, `\"LOVE\"`, `\"5/5\"` — three junk tokens. The regex gives clean lowercase word tokens. Across the corpus, naive splitting creates 6+ variants of 'love'/'it'; the regex collapses them to a 2-word vocab `['it','love']` — denser signal, smaller matrix.",
  "doPrompt": "Write `tokenize(text)` that lowercases and regex-tokenizes, then compute the vocabulary-size reduction (naive split vs your tokenizer) over the 5 messy reviews. Hint: `re.findall(r\"\\w+\", text.lower())`; vocab size is `len(set(...))`.",
  "starterCode": "import re\nreviews = [\"Don't!! LOVE it 5/5\", \"Love, love the APP.\", \"buggy... so BUGGY!!\",\n           \"its OK i guess\", \"Worst app EVER!!!\"]\n\ndef tokenize(text):\n    # TODO: lowercase + regex word tokens\n    pass\n\nnaive_vocab = {w for r in reviews for w in r.split()}\nclean_vocab = set()  # TODO: fill using tokenize\nprint(\"naive:\", len(naive_vocab), \"clean:\", len(clean_vocab))",
  "solution": "import re\nreviews = [\"Don't!! LOVE it 5/5\", \"Love, love the APP.\", \"buggy... so BUGGY!!\",\n           \"its OK i guess\", \"Worst app EVER!!!\"]\n\ndef tokenize(text):\n    return re.findall(r\"\\w+\", text.lower())\n\nnaive_vocab = {w for r in reviews for w in r.split()}\nclean_vocab = {w for r in reviews for w in tokenize(r)}\nprint(\"naive:\", len(naive_vocab), \"clean:\", len(clean_vocab))\n# clean vocab is smaller: casing + punctuation no longer fragment words",
  "keyTakeaways": [
   "Tokenization decides the units a model counts — naive .split() leaves punctuation attached and casing un-normalized, fragmenting the vocabulary.",
   "A regex word tokenizer (lowercase + re.findall(r'\\w+', ...)) is a cheap, portable fix; NLTK/spaCy do a smarter production version.",
   "Three granularities: word (big vocab, OOV problem), character (tiny vocab, long sequences), subword (the practical middle).",
   "Subword tokenization (BPE/WordPiece) keeps common words whole, splits rare ones into reusable pieces, and nearly eliminates out-of-vocabulary tokens.",
   "Transformers use subword because a fixed ~30k vocab covers any input; classic TF-IDF baselines are fine with word-level tokenization."
  ],
  "qa": [
   {
    "q": "What is tokenization and why is it harder than splitting on spaces?",
    "a": "Tokenization splits text into the units (tokens) a model will count. Splitting on spaces fails because punctuation stays glued to words ('it!' vs 'it'), casing creates duplicates ('LOVE' vs 'love'), and contractions, numbers, hyphenations, and emoji need real handling. A regex or library tokenizer normalizes these so the same word maps to one token."
   },
   {
    "q": "Word-level vs. subword (BPE/WordPiece) vs. character tokenization — tradeoffs?",
    "a": "Word-level is intuitive but yields a huge vocabulary and treats any unseen word as out-of-vocabulary. Character-level has a tiny vocabulary and no OOV, but produces very long sequences with little meaning per token. Subword sits in between: common words stay whole, rare words split into reusable pieces — a modest fixed vocab, short-ish sequences, and almost no OOV."
   },
   {
    "q": "Why do modern transformers use subword tokenization?",
    "a": "It gives a fixed, manageable vocabulary (~30k tokens) that can represent essentially any input, including typos and novel words, by composing known pieces. That balances sequence length against meaningful tokens and removes the OOV problem that plagues word-level models, which is critical for a model meant to generalize to arbitrary text."
   },
   {
    "q": "How would tokenization handle out-of-vocabulary words differently across these schemes?",
    "a": "Word-level maps an unseen word to a single UNK token, losing all its information. Character-level always represents it (every character is known) but spreads it over many low-information tokens. Subword splits it into known sub-pieces (e.g., 'cryptohodler' -> 'crypto','hod','ler'), retaining partial meaning and reusing existing vocabulary, which is why it generalizes best."
   }
  ]
 },
 "nlp-03": {
  "intro": "After tokenizing, half your columns are words like 'the', 'is', 'a' — frequent everywhere, predictive of nothing. Cleaning is how you shrink the vocabulary down to the words that actually carry signal, making models faster and often more accurate.",
  "teach": "Text **normalization** collapses surface variants of a word into one canonical form so the model sees signal instead of noise. The usual moves: lowercase, strip punctuation, drop **stopwords** (ultra-common function words like 'the', 'is', 'and' that appear in nearly every document), and reduce inflected forms to a root.\n\nThere are two ways to reach a root. **Stemming** chops suffixes with crude rules (Porter stemmer: 'running'/'runs'/'ran'... -> 'run', but also 'better' -> 'better' and sometimes 'university' -> 'univers'). It's fast and aggressive — the output isn't always a real word. **Lemmatization** maps a word to its dictionary headword using vocabulary and part-of-speech ('better' -> 'good', 'mice' -> 'mouse', 'was' -> 'be'). It's slower and needs linguistic resources but produces real, correct roots.\n\nWhy bother? Every distinct token is a feature column. Normalizing merges 'Running', 'running', 'runs', 'ran' into one column instead of four — a smaller, denser matrix that trains faster, needs less data per feature, and reduces overfitting on rare spellings. On a real corpus like SMS spam, lowercasing + stopword removal + stemming routinely cuts vocabulary size by a third or more.\n\nThe judgment call: cleaning is lossy. Removing stopwords destroys negation and phrasing ('not good' -> 'good'), which wrecks sentiment; 'to be or not to be' becomes empty. Aggressive stemming can merge words that shouldn't be (e.g., 'universe'/'university'). Use heavy normalization for topic/spam classification where presence matters; go light (keep stopwords, prefer lemmatization) when meaning and order matter. In production you'd use NLTK (`stopwords`, `PorterStemmer`, `WordNetLemmatizer`) or spaCy; the runnable example below uses a small inline stopword set and a crude stemmer so it works anywhere.",
  "showCode": "import re\nSTOP = {\"the\",\"is\",\"a\",\"it\",\"i\",\"to\",\"and\",\"of\",\"for\",\"in\",\"this\",\"so\"}\ndocs = [\"I love the app it is great\", \"This app is the worst\",\n        \"Great great support team\", \"The fees are too high\",\n        \"Love love the new update\"]\n\ndef clean(t):\n    toks = re.findall(r\"\\w+\", t.lower())\n    return [w for w in toks if w not in STOP]        # drop stopwords\n\ndef stem(w):                                          # crude Porter-style suffix strip\n    for suf in (\"ing\", \"ed\", \"s\"):\n        if w.endswith(suf) and len(w) - len(suf) >= 3:\n            return w[:-len(suf)]\n    return w\n\nbefore = {w for d in docs for w in re.findall(r\"\\w+\", d.lower())}\nafter  = {stem(w) for d in docs for w in clean(d)}\nprint(\"vocab before:\", len(before), \"after clean+stem:\", len(after))\nprint([stem(w) for w in [\"running\", \"loved\", \"fees\"]])",
  "showExplain": "Stopword removal plus stemming shrinks the vocabulary (e.g., 17 -> ~12 unique tokens). 'running'->'runn', 'loved'->'lov', 'fees'->'fee' shows stemming's crudeness — outputs aren't always real words, but matching forms now collapse to one feature.",
  "doPrompt": "Write `pipeline(text)` = lowercase -> regex tokens -> drop stopwords -> stem, and report vocabulary size before vs after over the 5 docs. Hint: chain `clean()` then `stem()`; vocab size = `len(set(...))`.",
  "starterCode": "import re\nSTOP = {\"the\",\"is\",\"a\",\"it\",\"i\",\"to\",\"and\",\"of\",\"for\",\"in\",\"this\",\"so\",\"are\",\"too\",\"new\"}\ndocs = [\"I love the app it is great\", \"This app is the worst\",\n        \"Great great support team\", \"The fees are too high\",\n        \"Love love the new update\"]\n\ndef stem(w):\n    for suf in (\"ing\", \"ed\", \"s\"):\n        if w.endswith(suf) and len(w) - len(suf) >= 3:\n            return w[:-len(suf)]\n    return w\n\ndef pipeline(text):\n    # TODO: lowercase + regex tokens, drop STOP words, stem each\n    pass\n\nbefore = {w for d in docs for w in re.findall(r\"\\w+\", d.lower())}\nafter = set()  # TODO: build from pipeline\nprint(\"before:\", len(before), \"after:\", len(after))",
  "solution": "import re\nSTOP = {\"the\",\"is\",\"a\",\"it\",\"i\",\"to\",\"and\",\"of\",\"for\",\"in\",\"this\",\"so\",\"are\",\"too\",\"new\"}\ndocs = [\"I love the app it is great\", \"This app is the worst\",\n        \"Great great support team\", \"The fees are too high\",\n        \"Love love the new update\"]\n\ndef stem(w):\n    for suf in (\"ing\", \"ed\", \"s\"):\n        if w.endswith(suf) and len(w) - len(suf) >= 3:\n            return w[:-len(suf)]\n    return w\n\ndef pipeline(text):\n    toks = re.findall(r\"\\w+\", text.lower())\n    return [stem(w) for w in toks if w not in STOP]\n\nbefore = {w for d in docs for w in re.findall(r\"\\w+\", d.lower())}\nafter = {w for d in docs for w in pipeline(d)}\nprint(\"before:\", len(before), \"after:\", len(after))\n# vocabulary shrinks: stopwords gone, inflected forms collapsed",
  "keyTakeaways": [
   "Normalization collapses surface variants (case, punctuation, inflection) into canonical forms so the model sees signal, not noise.",
   "Stopword removal drops ultra-common function words that appear everywhere and carry little discriminative value.",
   "Stemming = fast, rule-based suffix chopping (output may not be a real word); lemmatization = slower, dictionary+POS mapping to a real root.",
   "Fewer distinct tokens means a smaller, denser feature matrix — faster training and less overfitting on rare spellings.",
   "Cleaning is lossy: removing stopwords kills negation/phrasing, so go light for sentiment and heavy for topic/spam tasks."
  ],
  "qa": [
   {
    "q": "Stemming vs. lemmatization — what's the difference and when do you use each?",
    "a": "Stemming crudely chops suffixes with rules ('studies' -> 'studi'), so it's fast but can produce non-words and over-merge. Lemmatization maps a word to its real dictionary root using vocabulary and part-of-speech ('studies' -> 'study', 'better' -> 'good'), so it's accurate but slower and needs linguistic resources. Use stemming when speed matters and exact roots don't (large-scale spam/topic models); use lemmatization when correctness and interpretability matter, like a customer-feedback theme report."
   },
   {
    "q": "When is removing stopwords a bad idea?",
    "a": "Whenever the meaning lives in those words. Sentiment depends on negation ('not good' becomes 'good' if you strip 'not'); phrase or intent detection and any task sensitive to word order or function words ('to be or not to be') suffer. Modern transformer models also don't need stopword removal since they model context directly. Drop stopwords mainly for bag-of-words topic/spam classification where word presence is the signal."
   },
   {
    "q": "Why does text normalization reduce vocabulary size, and why does that help a model?",
    "a": "It merges variants — lowercasing unifies casing, stemming/lemmatization collapse 'run/runs/running/ran' into one token, and stopword removal deletes high-frequency noise words — so many surface forms map to a single feature column. A smaller vocabulary means a smaller, denser feature matrix: faster training, more examples per feature, and less overfitting on rare spellings, which usually improves a simple model's generalization."
   }
  ]
 },
 "nlp-04": {
  "intro": "Bag-of-Words treats 'the' and 'fraud' as equally important because both are just counts. TF-IDF fixes that: it up-weights rare, distinctive words and down-weights words that appear everywhere. It's the weighting behind the classic TF-IDF + logistic regression baseline that still beats fancier models on many text tasks.",
  "teach": "**Bag-of-Words (BoW)** represents each document as raw word counts — one column per vocabulary word. Its flaw: common words dominate. 'the' might appear 10 times and a key term like 'refund' once, yet the count says 'the' is 10x more important. **TF-IDF** rebalances this.\n\nTF-IDF = **TF x IDF**. *Term Frequency (TF)* = how often a word appears in this document (its local importance). *Inverse Document Frequency (IDF)* = `log(N / df)`, where N is the number of documents and df is how many documents contain the word — this measures global rarity. A word in every document has `df = N`, so `IDF = log(1) = 0` and its weight vanishes. A word in just one of many documents gets a large IDF. Multiply them: a word that's frequent *in this document* but rare *across the corpus* scores high — exactly the distinctive words you want a model to key on.\n\nWalk it through: 3 docs, the word 'churn' appears in 2 of them. IDF = log(3/2) ≈ 0.41. A word appearing in all 3: log(3/3) = 0 — zeroed out. (scikit-learn uses a smoothed variant, `log((1+N)/(1+df)) + 1`, plus L2-normalizes each row, so its exact numbers differ from the textbook formula but the ranking is the same.)\n\nKnow the limits. TF-IDF still ignores word order and meaning — 'not good' vs 'good not' are identical, and 'great'/'excellent' are unrelated columns. The matrix is huge and **sparse** (most entries zero, since any document uses a tiny slice of the vocabulary), which steers you toward models that handle sparsity well — linear models (logistic regression, linear SVM, Naive Bayes) — and away from distance/tree methods that struggle in thousands of sparse dimensions. Despite all this, TF-IDF + a linear classifier is a fast, interpretable, hard-to-beat baseline; you only reach for embeddings/transformers when capturing meaning and order actually pays off.",
  "showCode": "import numpy as np\nfrom sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer\ndocs = [\"churn risk high\", \"churn churn low\", \"low risk low\"]\n\ncv = CountVectorizer().fit(docs)\nprint(\"vocab:\", cv.get_feature_names_out())\nprint(\"BoW counts:\\n\", cv.transform(docs).toarray())\n\n# by-hand IDF (textbook log(N/df)) for 'churn'\nN, df = 3, 2\nprint(\"IDF churn = log(3/2) =\", round(np.log(N/df), 3))\n\ntfidf = TfidfVectorizer().fit_transform(docs).toarray()\nprint(\"TF-IDF (sklearn, L2-normed):\\n\", np.round(tfidf, 3))",
  "showExplain": "BoW shows raw counts (doc 2 has 'churn' twice). The hand IDF for 'churn' (in 2/3 docs) is ~0.41. In the sklearn TF-IDF rows, 'low' in doc 3 (count 2) gets a high weight while words shared across docs are damped — distinctive words rise, common words fall.",
  "doPrompt": "On a 4-doc toy corpus, compute the by-hand IDF = log(N/df) for each vocab word, then confirm which word gets the highest IDF (rarest) and which gets the lowest. Hint: df = number of docs containing the word; build it with CountVectorizer's matrix > 0.",
  "starterCode": "import numpy as np\nfrom sklearn.feature_extraction.text import CountVectorizer\ndocs = [\"churn risk high\", \"churn churn low\", \"low risk low\", \"high fees churn\"]\n\ncv = CountVectorizer().fit(docs)\nX = cv.transform(docs).toarray()\nvocab = cv.get_feature_names_out()\nN = len(docs)\n\n# hint: df = how many docs have count > 0 for each column\ndf = None     # TODO: (X > 0).sum(axis=0)\nidf = None    # TODO: np.log(N / df)\nfor w, v in sorted(zip(vocab, idf if idf is not None else []), key=lambda t: -t[1]):\n    print(w, round(v, 3))",
  "solution": "import numpy as np\nfrom sklearn.feature_extraction.text import CountVectorizer\ndocs = [\"churn risk high\", \"churn churn low\", \"low risk low\", \"high fees churn\"]\n\ncv = CountVectorizer().fit(docs)\nX = cv.transform(docs).toarray()\nvocab = cv.get_feature_names_out()\nN = len(docs)\n\ndf = (X > 0).sum(axis=0)        # docs containing each word\nidf = np.log(N / df)            # textbook IDF\nfor w, v in sorted(zip(vocab, idf), key=lambda t: -t[1]):\n    print(w, round(v, 3))\n# 'fees' (1 doc) gets the highest IDF; 'churn' (3 docs) the lowest",
  "keyTakeaways": [
   "Bag-of-Words = raw word counts; its weakness is that ubiquitous words like 'the' dominate over distinctive ones.",
   "TF-IDF = TF (local frequency) x IDF (log(N/df), global rarity); a word frequent here but rare across the corpus scores highest.",
   "A word in every document has IDF = log(1) = 0, so TF-IDF automatically zeroes out non-distinctive words.",
   "scikit-learn smooths IDF and L2-normalizes rows, so its numbers differ from textbook log(N/df) but the ranking matches.",
   "The document-term matrix is high-dimensional and sparse, favoring linear models (logistic regression, linear SVM, Naive Bayes) over distance/tree methods."
  ],
  "qa": [
   {
    "q": "Explain TF-IDF — what do TF and IDF each contribute?",
    "a": "TF (term frequency) captures how important a word is within a single document — more occurrences, higher local weight. IDF (inverse document frequency, log(N/df)) captures how rare the word is across the whole corpus — words in few documents get a large weight, words everywhere get near zero. Multiplying them rewards words that are frequent in this document but rare overall, which are the most distinctive, discriminating features."
   },
   {
    "q": "Why does TF-IDF down-weight common words?",
    "a": "Through the IDF term, log(N/df). A word appearing in many documents has a large df, so N/df approaches 1 and its log approaches 0 — collapsing the weight. A word in all documents gets exactly 0. This automatically suppresses uninformative words like 'the' or 'app' (in an app-reviews corpus) without needing a hand-built stopword list."
   },
   {
    "q": "What are the limitations of Bag-of-Words / TF-IDF representations?",
    "a": "They ignore word order ('not good' equals 'good not') and meaning — synonyms like 'great' and 'excellent' are unrelated columns, so there's no notion of similarity. They also produce very high-dimensional, sparse matrices and can't capture context or negation. For tasks where meaning and order matter you move to word embeddings or transformers; TF-IDF remains a strong, cheap, interpretable baseline."
   },
   {
    "q": "How does the document-term matrix's sparsity affect model choice?",
    "a": "The matrix has thousands of columns but each row is mostly zeros, since a document uses only a few vocabulary words. Sparse-friendly linear models — logistic regression, linear SVM, multinomial Naive Bayes — handle this efficiently and well. Distance-based methods (KNN) suffer from the curse of dimensionality, and tree ensembles are slow and weak on thousands of sparse features, so the standard choice for TF-IDF is a linear classifier."
   }
  ]
 },
 "nlp-05": {
  "intro": "Bag-of-words throws every word into a bucket and shakes it — so 'not good' and 'good' look almost identical to your model. N-grams are the cheapest fix: glue adjacent words together so a tiny bit of word order survives.",
  "teach": "**The problem.** A plain bag-of-words (unigram) model treats text as an unordered set of single words. The phrase `not good` becomes two independent tokens `{not, good}` — the negation floats free and never attaches to `good`. For sentiment, churn-reason tagging, or spam, that lost order is exactly the signal you care about.\n\n**The fix: n-grams.** An n-gram is a contiguous run of n tokens. Bigrams (n=2) keep pairs like `not good`, `free prize`, `auto renew`; trigrams (n=3) keep triples like `did not renew`. In scikit-learn you turn this on with one parameter: `ngram_range=(1, 2)` means 'keep unigrams AND bigrams'. Now `not good` exists as its own feature, so the model can learn it means something different from `good`.\n\n**The catch: vocabulary explosion.** Every extra order multiplies the feature space. A 2,000-word unigram vocab can balloon into tens of thousands of columns once you add bigrams and trigrams, because most word pairs are rare and unique to a few documents. More features = slower training, more memory, and more overfitting risk (many n-grams appear once and act like noise). This is the core tradeoff: **bigrams recover local context, but each step up in n inflates dimensionality and sparsity.**\n\n**Practical rule of thumb.** `ngram_range=(1, 2)` is the workhorse — it captures negations and key phrases while staying manageable, especially with `min_df` (drop n-grams seen in too few docs) or `max_features` to cap the blow-up. Going to n=3+ rarely pays off on small/medium text unless you have lots of data.",
  "showCode": "from sklearn.feature_extraction.text import CountVectorizer\n\nreviews = ['not good', 'very good', 'not bad']\n\n# unigrams: 'not' and 'good' float apart\nuni = CountVectorizer()\nuni.fit(reviews)\nprint('unigrams:', uni.get_feature_names_out().tolist())\n\n# bigrams: 'not good' survives as one feature\nbi = CountVectorizer(ngram_range=(2, 2))\nbi.fit(reviews)\nprint('bigrams:', bi.get_feature_names_out().tolist())",
  "showExplain": "Unigrams give `['bad','good','not','very']` — 'not' is just a lone token. Bigrams give `['not bad','not good','very good']`, so 'not good' is now its own feature the model can weight separately from 'good'.",
  "doPrompt": "Build a small spam-like corpus inline, then loop `ngram_range=(1,n)` for n=1,2,3 with TfidfVectorizer, record the vocab size each time, and plot vocab size vs n to see the explosion. Hint: vocab size = `len(vec.get_feature_names_out())`.",
  "starterCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nimport matplotlib.pyplot as plt\n\n# tiny inline corpus (Pyodide has no internet/SMS dataset)\ndocs = [\n    'win a free prize now', 'free entry to win cash', 'claim your free reward today',\n    'are we still meeting today', 'lunch at noon works for me', 'call me when you are free',\n    'limited offer act now free', 'see you tomorrow at the office',\n]\n\nns = [1, 2, 3]\nsizes = []\nfor n in ns:\n    # hint: TfidfVectorizer(ngram_range=(1, n)), fit, then count features\n    # TODO: build vectorizer, fit on docs, append vocab size to `sizes`\n    pass\n\nprint(sizes)\nplt.plot(ns, sizes, marker='o')\nplt.xlabel('max n in ngram_range'); plt.ylabel('vocab size'); plt.show()",
  "solution": "from sklearn.feature_extraction.text import TfidfVectorizer\nimport matplotlib.pyplot as plt\n\ndocs = [\n    'win a free prize now', 'free entry to win cash', 'claim your free reward today',\n    'are we still meeting today', 'lunch at noon works for me', 'call me when you are free',\n    'limited offer act now free', 'see you tomorrow at the office',\n]\n\nns = [1, 2, 3]\nsizes = []\nfor n in ns:\n    vec = TfidfVectorizer(ngram_range=(1, n))  # keep unigrams up through n-grams\n    vec.fit(docs)\n    sizes.append(len(vec.get_feature_names_out()))\n    print(f'ngram_range=(1,{n}) -> {sizes[-1]} features')\n\nplt.plot(ns, sizes, marker='o')\nplt.xlabel('max n in ngram_range'); plt.ylabel('vocab size')\nplt.title('N-gram vocabulary explosion'); plt.show()\n# vocab grows fast (e.g. ~30 -> ~70 -> ~100): each order adds many rare pairs/triples",
  "keyTakeaways": [
   "Unigrams (bag-of-words) lose word order, so 'not good' and 'good' look nearly identical to the model.",
   "N-grams glue adjacent tokens together; bigrams recover local context like negations and key phrases.",
   "Turn it on with one parameter: `ngram_range=(1, 2)` keeps unigrams AND bigrams.",
   "Cost is vocabulary explosion — each step up in n multiplies features, sparsity, memory, and overfit risk.",
   "`(1, 2)` is the practical default; tame the blow-up with `min_df` or `max_features` rather than chasing high n."
  ],
  "qa": [
   {
    "q": "What problem do n-grams solve that bag-of-words can't?",
    "a": "Bag-of-words ignores word order, so 'not good' becomes the independent tokens {not, good} and the negation is lost. N-grams keep contiguous word sequences, so 'not good' survives as a single feature the model can weight differently from 'good' — recovering local context like negations and multi-word phrases (e.g. 'auto renew', 'free prize')."
   },
   {
    "q": "What's the downside of using high-order n-grams?",
    "a": "Vocabulary explosion. Each increase in n adds a flood of mostly-rare word combinations, so the feature space balloons — more memory, slower training, and a sparser matrix where many n-grams appear in just one document. Those one-off features act like noise and raise overfitting risk, usually with little accuracy gain past n=2 on small or medium datasets."
   },
   {
    "q": "How do n-grams trade off context capture against dimensionality?",
    "a": "It's a dial: larger n captures more word order and phrase meaning but multiplies the number of features (dimensionality) and sparsity. Smaller n is compact and fast but blind to order. In practice `ngram_range=(1,2)` hits the sweet spot — it grabs negations and key bigrams while staying tractable, and you cap the rest with `min_df` (drop ultra-rare n-grams) or `max_features`."
   },
   {
    "q": "In scikit-learn, how do you actually add bigrams to a TF-IDF or count model?",
    "a": "Pass `ngram_range=(min_n, max_n)` to the vectorizer, e.g. `TfidfVectorizer(ngram_range=(1, 2))` to keep both unigrams and bigrams, or `(2, 2)` for bigrams only. Check the result with `len(vectorizer.get_feature_names_out())` to see how much the vocabulary grew."
   }
  ]
 },
 "nlp-06": {
  "intro": "This is your first shippable NLP model: feed text in, get a spam/ham label out. The whole thing is two sklearn objects glued together with a Pipeline.",
  "teach": "A text classifier has two jobs: **turn words into numbers**, then **learn a decision boundary** on those numbers. `TfidfVectorizer` does the first part — it builds a vocabulary from your messages and scores each word by TF-IDF (frequent in *this* message, rare across *all* messages = high weight). The output is a big sparse matrix: one row per message, one column per word.\n\nThe second part is a plain classifier. **Multinomial Naive Bayes** treats each message as a bag of word-counts and asks \"which class makes these words most likely?\" It's fast, needs little data, and is a famously strong text baseline. **Logistic Regression** instead learns a weight per word and sums them into a log-odds — often a touch more accurate and its coefficients are readable (positive weight = spammy word).\n\nThe key habit: wrap both steps in a `Pipeline`. That way `fit` learns the vocabulary *and* the classifier together, and `predict` applies the exact same transform to new text. No vocabulary mismatch, no leakage of test words into training. Think of it like a churn pipeline where `StandardScaler -> LogisticRegression` lives in one object — same idea, just TF-IDF instead of scaling.\n\nOne gotcha: always `fit` the vectorizer on **train only**. If you fit it on all data, your test messages' words leak into the vocabulary and your score inflates. The Pipeline handles this automatically when you call `.fit(X_train, y_train)`.",
  "showCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import Pipeline\n\n# tiny toy corpus: spam=1, ham=0\nX = [\"win free cash now\",\"free prize claim now\",\"call me later\",\"see you at lunch\",\"cheap loans now\",\"meeting moved to 3pm\"]\ny = [1,1,0,0,1,0]\n\npipe = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", MultinomialNB())])\npipe.fit(X, y)\nprint(pipe.predict([\"free cash prize\", \"lunch later\"]))  # expect [1 0]",
  "showExplain": "The Pipeline learns the vocabulary and the Naive Bayes model in one `fit`, then labels two new messages: \"free cash prize\" -> 1 (spam), \"lunch later\" -> 0 (ham).",
  "doPrompt": "Split a small SMS corpus into train/test, fit a TF-IDF + MultinomialNB pipeline, print test accuracy, then swap the classifier for LogisticRegression and compare. Hint: only change the `('clf', ...)` step — everything else stays identical.",
  "starterCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nmsgs = [\"win a free iphone now\",\"claim your free prize today\",\"cheap loans approved fast\",\n        \"urgent you won cash click here\",\"limited offer act now free\",\"congrats you are selected winner\",\n        \"hey are we still on for lunch\",\"can you call me after work\",\"meeting moved to 3pm tomorrow\",\n        \"thanks for the help yesterday\",\"see you at the gym later\",\"don't forget mom's birthday\"]\nlabels = [1,1,1,1,1,1, 0,0,0,0,0,0]\n\nXtr, Xte, ytr, yte = train_test_split(msgs, labels, test_size=0.34, random_state=0, stratify=labels)\n\n# TODO: build pipe with TfidfVectorizer + MultinomialNB, fit on train, print test accuracy\n# TODO: rebuild pipe with LogisticRegression, fit, print test accuracy, compare",
  "solution": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nmsgs = [\"win a free iphone now\",\"claim your free prize today\",\"cheap loans approved fast\",\n        \"urgent you won cash click here\",\"limited offer act now free\",\"congrats you are selected winner\",\n        \"hey are we still on for lunch\",\"can you call me after work\",\"meeting moved to 3pm tomorrow\",\n        \"thanks for the help yesterday\",\"see you at the gym later\",\"don't forget mom's birthday\"]\nlabels = [1,1,1,1,1,1, 0,0,0,0,0,0]\n\nXtr, Xte, ytr, yte = train_test_split(msgs, labels, test_size=0.34, random_state=0, stratify=labels)\n\nnb = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", MultinomialNB())])\nnb.fit(Xtr, ytr)\nprint(\"NB acc :\", accuracy_score(yte, nb.predict(Xte)))\n\nlr = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", LogisticRegression(max_iter=1000))])\nlr.fit(Xtr, ytr)\nprint(\"LR acc :\", accuracy_score(yte, lr.predict(Xte)))\n# Same TF-IDF features; only the classifier head changed.",
  "keyTakeaways": [
   "A text classifier = vectorizer (words->numbers) + classifier (numbers->label); a Pipeline bundles them.",
   "TF-IDF up-weights words that are frequent in a message but rare across the corpus.",
   "Naive Bayes is the go-to fast, strong text baseline; logistic regression is comparable and gives readable per-word weights.",
   "Fit the vectorizer on train only — Pipeline.fit does this for you and prevents vocabulary leakage.",
   "Swapping models is just changing the `('clf', ...)` step; the feature pipeline stays the same."
  ],
  "qa": [
   {
    "q": "Why is Naive Bayes a strong baseline for text classification?",
    "a": "Text is high-dimensional and sparse, which suits NB: it just estimates per-class word likelihoods, so it trains fast, needs little data, and rarely overfits. For something like spam or topic tagging it often lands within a few points of fancier models, so it's the baseline you must beat before justifying anything heavier."
   },
   {
    "q": "What's the 'naive' assumption and why does it work anyway on text?",
    "a": "It assumes every word is conditionally independent of every other given the class — clearly false (\"credit\" and \"card\" co-occur). But for classification you only need the *ranking* of class probabilities to be right, not the probabilities themselves. The dependencies tend to push both classes the same direction, so the argmax usually stays correct even though the math is technically wrong."
   },
   {
    "q": "When would you pick logistic regression over Naive Bayes for text?",
    "a": "When you have enough data and want a bit more accuracy or interpretable weights. LR learns a coefficient per word, so it handles correlated features more gracefully and you can read the largest positive coefficients as the 'spammiest' tokens — handy for explaining the model to stakeholders. NB can't do that since it assumes independence."
   },
   {
    "q": "How do you turn TF-IDF features into a trained classifier end to end?",
    "a": "Wrap `TfidfVectorizer` and the classifier in a `Pipeline`, call `.fit(X_train, y_train)` (which learns the vocabulary and the model together on train only), then `.predict(X_new)`, which applies the identical TF-IDF transform before classifying. The Pipeline guarantees train and inference use the same vocabulary and prevents test words from leaking into training."
   },
   {
    "q": "Why fit the vectorizer on train only, not the full dataset?",
    "a": "Fitting on all data lets the vocabulary and IDF weights be informed by test messages, which inflates your score and won't generalize. Using a Pipeline and calling fit on the training split keeps the test set truly unseen — the same discipline as fitting a StandardScaler on train-only in a churn model."
   }
  ]
 },
 "nlp-07": {
  "intro": "Your spam model says 98% accurate — but if 97% of messages are ham, a model that flags nothing scores 97%. Accuracy hides the failures that matter. This lesson is how to actually grade a text classifier.",
  "teach": "When one class is rare (spam, fraud, churn), **accuracy lies**. The fix is to look at the four outcomes in the confusion matrix and the rates built from them. For spam = positive class: **TP** caught spam, **FP** ham wrongly flagged as spam, **FN** spam that slipped through, **TN** correctly-delivered ham.\n\nTwo rates do the heavy lifting. **Precision = TP/(TP+FP)** = of everything you flagged spam, how much really was. **Recall = TP/(TP+FN)** = of all the real spam, how much you caught. They trade off: flag aggressively and recall rises but precision falls (more real messages lost); flag conservatively and the reverse. **F1** is their harmonic mean — one number that punishes a model that's lopsided on either.\n\nThe churn analogy makes it stick: catching churners before they leave is **recall** (don't miss them); not wasting retention budget on people who'd have stayed is **precision**. Same tension, different domain. For spam specifically, a false positive — a real message dumped in the junk folder — is usually worse than letting one spam through, so you often favor precision and pick a stricter threshold.\n\nDon't compute these by memory in an interview — but do know the formulas cold and let `classification_report` print per-class precision/recall/F1 plus support. Always read the **minority class row**, never just the accuracy line.",
  "showCode": "from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score\n\ny_true = [1,1,1,1,0,0,0,0,0,0]   # 1 = spam\ny_pred = [1,1,0,1,0,0,1,0,0,0]   # one spam missed (FN), one ham flagged (FP)\n\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(\"TP\",tp,\"FP\",fp,\"FN\",fn,\"TN\",tn)\nprint(\"precision\", round(precision_score(y_true,y_pred),2))  # tp/(tp+fp)\nprint(\"recall   \", round(recall_score(y_true,y_pred),2))     # tp/(tp+fn)\nprint(\"f1       \", round(f1_score(y_true,y_pred),2))",
  "showExplain": "TP=3, FP=1, FN=1: precision 0.75 (3 of 4 flags were really spam), recall 0.75 (caught 3 of 4 real spams), F1 0.75. Accuracy would be 0.80 and hide that one real message got junked.",
  "doPrompt": "Train the spam pipeline, predict on a held-out set, then print the confusion matrix and a full classification_report. Read off precision and recall for the spam class and state which error is worse for a spam filter. Hint: `confusion_matrix(...).ravel()` returns tn, fp, fn, tp in that order.",
  "starterCode": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import confusion_matrix, classification_report\n\nmsgs = [\"win a free iphone now\",\"claim your free prize today\",\"cheap loans approved fast\",\n        \"urgent you won cash click here\",\"limited offer act now free\",\"congrats you are selected winner\",\n        \"free entry to win tickets\",\"verify your account now or lose access\",\n        \"hey are we still on for lunch\",\"can you call me after work\",\"meeting moved to 3pm tomorrow\",\n        \"thanks for the help yesterday\",\"see you at the gym later\",\"don't forget mom's birthday\",\n        \"the report is attached please review\",\"running late be there in ten\"]\nlabels = [1,1,1,1,1,1,1,1, 0,0,0,0,0,0,0,0]\n\nXtr, Xte, ytr, yte = train_test_split(msgs, labels, test_size=0.5, random_state=1, stratify=labels)\npipe = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", LogisticRegression(max_iter=1000))])\npipe.fit(Xtr, ytr)\npred = pipe.predict(Xte)\n\n# TODO: print confusion_matrix(yte, pred) and unpack tn, fp, fn, tp\n# TODO: print classification_report(yte, pred); read spam-class precision vs recall",
  "solution": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import confusion_matrix, classification_report\n\nmsgs = [\"win a free iphone now\",\"claim your free prize today\",\"cheap loans approved fast\",\n        \"urgent you won cash click here\",\"limited offer act now free\",\"congrats you are selected winner\",\n        \"free entry to win tickets\",\"verify your account now or lose access\",\n        \"hey are we still on for lunch\",\"can you call me after work\",\"meeting moved to 3pm tomorrow\",\n        \"thanks for the help yesterday\",\"see you at the gym later\",\"don't forget mom's birthday\",\n        \"the report is attached please review\",\"running late be there in ten\"]\nlabels = [1,1,1,1,1,1,1,1, 0,0,0,0,0,0,0,0]\n\nXtr, Xte, ytr, yte = train_test_split(msgs, labels, test_size=0.5, random_state=1, stratify=labels)\npipe = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", LogisticRegression(max_iter=1000))])\npipe.fit(Xtr, ytr)\npred = pipe.predict(Xte)\n\ntn, fp, fn, tp = confusion_matrix(yte, pred).ravel()\nprint(\"TP\",tp,\"FP\",fp,\"FN\",fn,\"TN\",tn)\nprint(classification_report(yte, pred, target_names=[\"ham\",\"spam\"]))\n# FP (real message flagged as spam) is the costlier error here -> favor precision.",
  "keyTakeaways": [
   "On imbalanced data accuracy is misleading; a do-nothing model can look great while catching zero positives.",
   "Precision = of flagged, how many right; Recall = of real positives, how many caught — they trade off.",
   "F1 is the harmonic mean of precision and recall; it tanks if either is poor.",
   "`confusion_matrix(...).ravel()` returns tn, fp, fn, tp — remember the order.",
   "For spam, a false positive (lost real message) usually hurts most, so favor precision; for churn save, recall (don't miss leavers) often wins."
  ],
  "qa": [
   {
    "q": "Why is accuracy misleading for imbalanced text problems like spam?",
    "a": "If spam is, say, 3% of messages, a model that predicts 'ham' for everything is 97% accurate while catching zero spam. Accuracy is dominated by the majority class, so it can be high even when the model completely fails at the thing you care about. You have to look at per-class precision/recall on the minority class instead."
   },
   {
    "q": "Precision vs. recall — give a spam example where each matters more.",
    "a": "Recall matters when missing a positive is costly — e.g., a phishing message that gets through and compromises an account; you'd push recall up to catch more. Precision matters when false alarms are costly — e.g., a legit invoice email landing in junk and never seen; you'd push precision up so flagged-spam is almost always really spam. For consumer email, precision usually wins because losing a real message is worse than seeing one spam."
   },
   {
    "q": "What does the F1 score balance and when do you optimize for it?",
    "a": "F1 is the harmonic mean of precision and recall, so it rewards models that are good at both and collapses if either is weak. You optimize for F1 when classes are imbalanced and you have no strong asymmetry in error costs — it's a single, honest summary. If the costs are clearly lopsided, optimize the relevant rate (or expected value) instead."
   },
   {
    "q": "How would you choose a decision threshold for a spam filter?",
    "a": "Get probabilities via `predict_proba`, then sweep the threshold and watch precision/recall trade off. Pick the point that satisfies the business constraint — e.g., hold precision >= 0.99 so almost no real mail is junked, then take the highest recall available at that precision. It's the same expected-value framing as a churn threshold: weigh the cost of a false positive against the value of a catch."
   },
   {
    "q": "What's the difference between micro and macro averaging in classification_report?",
    "a": "Macro averages each class's metric equally regardless of size, so it spotlights performance on the rare class — usually what you want for imbalance. Micro pools all TP/FP/FN across classes, so it's dominated by the majority class and tracks closer to accuracy. For spam, report macro (or the spam-class row directly) so the minority class isn't drowned out."
   }
  ]
 },
 "nlp-08": {
  "intro": "Toy spam was clean. Real tweets are a mess of URLs, @mentions, #hashtags, and slang — and Kaggle's Disaster Tweets competition asks: is this tweet about a real disaster, or just figurative (\"this exam is a disaster\")? You'll build a TF-IDF + Logistic Regression model that beats a 0.78 F1 baseline.",
  "teach": "The classical pipeline doesn't change — TF-IDF into Logistic Regression — but **the cleaning does the work** on noisy social text. URLs and @mentions are near-unique tokens that add noise and bloat the vocabulary, so strip or normalize them (`http\\S+` -> removed, `@\\w+` -> removed). Hashtags carry signal (`#earthquake`), so keep the word, drop the `#`. Lowercase everything so \"FIRE\" and \"fire\" share a column.\n\nTwo TF-IDF knobs matter most. **`ngram_range=(1,2)`** adds bigrams so phrases like \"on fire\" or \"flash flood\" become features, not just isolated words — this is usually the single biggest lift on short text. **`min_df`** drops tokens appearing in too few tweets (typos, handles) to fight overfitting. For the model, tune **`C`** in `LogisticRegression`: lower C = stronger regularization (good when features vastly outnumber rows, which is typical for TF-IDF).\n\nValidation discipline is the same leakage rule as before, just easier to violate with text: split *first*, then fit TF-IDF on the training split only. Never vectorize the whole dataset and then split — the IDF weights would peek at validation tweets. Use a `Pipeline` so a `GridSearchCV` over `ngram_range` and `C` re-fits the vectorizer inside each fold automatically.\n\nReport **F1**, not accuracy: the classes are only mildly imbalanced but the competition scores F1, and it keeps you honest about both missed disasters (recall) and false alarms (precision). Because this is a real Kaggle comp, you'll train on the labeled set, predict on the unlabeled test set, and submit the CSV to get a leaderboard score.",
  "showCode": "import re\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import f1_score\n\ndef clean(t):\n    t = t.lower()\n    t = re.sub(r\"http\\S+\", \" \", t)      # drop URLs\n    t = re.sub(r\"@\\w+\", \" \", t)          # drop mentions\n    t = re.sub(r\"#\", \" \", t)             # keep hashtag word, drop #\n    return re.sub(r\"\\s+\", \" \", t).strip()\n\ntweets = [\"Forest #fire near La Ronge see http://x.co\",\"Evacuate now flash flood warning issued\",\n          \"3 dead after earthquake hits the city\",\"building collapsed people trapped @news\",\n          \"this exam was a total disaster lol\",\"my diet is a disaster after that pizza\",\n          \"traffic is a nightmare today ugh\",\"that movie bombed so hard haha\"]\ny = [1,1,1,1, 0,0,0,0]   # 1 = real disaster\nX = [clean(t) for t in tweets]\n\nXtr,Xte,ytr,yte = train_test_split(X,y,test_size=0.5,random_state=0,stratify=y)\npipe = Pipeline([(\"tfidf\",TfidfVectorizer(ngram_range=(1,2))),(\"clf\",LogisticRegression(max_iter=1000))])\npipe.fit(Xtr,ytr)\nprint(\"val F1:\", round(f1_score(yte, pipe.predict(Xte)),2))",
  "showExplain": "`clean` strips URLs/@mentions and un-pounds hashtags; TF-IDF with bigrams + LogisticRegression separates literal-disaster tweets from figurative ones and prints a validation F1.",
  "doPrompt": "Add cleaning to the tweet pipeline, then GridSearchCV over `ngram_range` and `C` scoring F1, and print the best params and CV F1. Hint: prefix grid keys with the step name, e.g. `tfidf__ngram_range` and `clf__C`.",
  "starterCode": "import re\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import GridSearchCV\n\ndef clean(t):\n    t = t.lower()\n    t = re.sub(r\"http\\S+\", \" \", t)\n    t = re.sub(r\"@\\w+\", \" \", t)\n    t = re.sub(r\"#\", \" \", t)\n    return re.sub(r\"\\s+\", \" \", t).strip()\n\ntweets = [\"Forest #fire near La Ronge http://x.co\",\"Evacuate now flash flood warning\",\n          \"3 dead after earthquake hits city\",\"building collapsed people trapped @news\",\n          \"wildfire smoke covering the whole town\",\"tsunami alert residents told to flee\",\n          \"this exam was a total disaster lol\",\"my diet is a disaster after pizza\",\n          \"traffic is a nightmare today ugh\",\"that movie bombed so hard haha\",\n          \"the new update crashed my phone again\",\"monday meetings are a disaster zone\"]\ny = [1,1,1,1,1,1, 0,0,0,0,0,0]\nX = [clean(t) for t in tweets]\n\npipe = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", LogisticRegression(max_iter=1000))])\n# TODO: grid over tfidf__ngram_range [(1,1),(1,2)] and clf__C [0.3,1,3], scoring='f1', cv=3\n# TODO: fit on X,y and print gs.best_params_ and gs.best_score_",
  "solution": "import re\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import GridSearchCV\n\ndef clean(t):\n    t = t.lower()\n    t = re.sub(r\"http\\S+\", \" \", t)\n    t = re.sub(r\"@\\w+\", \" \", t)\n    t = re.sub(r\"#\", \" \", t)\n    return re.sub(r\"\\s+\", \" \", t).strip()\n\ntweets = [\"Forest #fire near La Ronge http://x.co\",\"Evacuate now flash flood warning\",\n          \"3 dead after earthquake hits city\",\"building collapsed people trapped @news\",\n          \"wildfire smoke covering the whole town\",\"tsunami alert residents told to flee\",\n          \"this exam was a total disaster lol\",\"my diet is a disaster after pizza\",\n          \"traffic is a nightmare today ugh\",\"that movie bombed so hard haha\",\n          \"the new update crashed my phone again\",\"monday meetings are a disaster zone\"]\ny = [1,1,1,1,1,1, 0,0,0,0,0,0]\nX = [clean(t) for t in tweets]\n\npipe = Pipeline([(\"tfidf\", TfidfVectorizer()), (\"clf\", LogisticRegression(max_iter=1000))])\ngrid = {\"tfidf__ngram_range\": [(1,1),(1,2)], \"clf__C\": [0.3, 1, 3]}\ngs = GridSearchCV(pipe, grid, scoring=\"f1\", cv=3)\ngs.fit(X, y)\nprint(\"best params:\", gs.best_params_)\nprint(\"best CV F1 :\", round(gs.best_score_, 3))\n# GridSearchCV re-fits TF-IDF inside each fold -> no validation leakage.",
  "keyTakeaways": [
   "The pipeline is unchanged (TF-IDF -> LogisticRegression); cleaning the noise is what wins on social text.",
   "Strip URLs and @mentions (noise), but keep hashtag words (signal); lowercase to merge variants.",
   "`ngram_range=(1,2)` captures phrases like 'flash flood' and is usually the biggest single lift on short text; `C` controls regularization.",
   "Split first, then fit TF-IDF on train only — vectorizing before splitting leaks IDF info; GridSearchCV over a Pipeline handles this per fold.",
   "Score F1 (the comp metric), not accuracy, and submit test predictions to get the real leaderboard number."
  ],
  "qa": [
   {
    "q": "How do you preprocess noisy social-media text (hashtags, URLs, emojis)?",
    "a": "Lowercase, then regex out high-noise near-unique tokens: URLs (`http\\S+`) and @mentions (`@\\w+`) carry little class signal and bloat the vocabulary. Keep hashtag *words* by dropping just the `#` (\"#earthquake\" -> \"earthquake\"), since they're often the most informative token. Emojis can be mapped to a label or dropped; the goal is to collapse noise so TF-IDF columns reflect real, repeated signal."
   },
   {
    "q": "Walk me through tuning a TF-IDF + linear model — what knobs matter?",
    "a": "On the vectorizer: `ngram_range` (add bigrams to capture phrases — usually the biggest win on short text), `min_df`/`max_df` to prune rare typos and ubiquitous stopwords, and sublinear TF. On the model: `C` in LogisticRegression — since TF-IDF features hugely outnumber rows, lower C (stronger L2) often generalizes better. Grid-search these together with CV scoring F1 so the choices are validated, not guessed."
   },
   {
    "q": "How do you set up a train/validation split to avoid leakage in text data?",
    "a": "Split into train/validation first, then fit the TfidfVectorizer on the training split only and merely transform the validation set — fitting on all data lets IDF weights and vocabulary peek at validation tweets. The clean way is to put TF-IDF and the classifier in a Pipeline and pass that to train_test_split-based fitting or GridSearchCV, so the vectorizer is re-fit inside each fold automatically and the held-out text stays unseen."
   },
   {
    "q": "Why does a linear model with TF-IDF still compete with deep learning on short text?",
    "a": "Short texts are essentially keyword problems: the presence of 'evacuate', 'wildfire', or 'flash flood' is highly predictive, and TF-IDF + a linear model reads those weights directly. With limited labeled data, the high-capacity deep model overfits while the regularized linear model is robust, fast to train, and easy to explain — which is why it's the baseline to beat before reaching for transformers."
   }
  ]
 },
 "nlp-09": {
  "intro": "TF-IDF gave every word its own sparse column with zero sense of meaning — 'churn' and 'cancel' are as unrelated as 'churn' and 'banana'. Embeddings fix that: similar meanings get similar vectors, and meaning becomes arithmetic.",
  "teach": "A **word embedding** is a short dense vector (e.g. 50–300 numbers) that represents a word's *meaning*. Contrast with what you saw in nlp-04: one-hot and TF-IDF give each word its own column — thousands of mostly-zero dimensions, and every pair of words is equally distant. Embeddings instead pack meaning into a few hundred real numbers, and words used in similar contexts land near each other in that space.\n\n**How word2vec learns them (intuition only):** the model slides a window over lots of text and learns vectors by predicting context. **Skip-gram** predicts surrounding words from the center word; **CBOW** predicts the center word from its neighbors. Either way the training signal is *'you shall know a word by the company it keeps'* — words appearing in similar contexts (`cancel`, `churn`, `unsubscribe`) get nudged toward similar vectors. GloVe reaches the same place differently, factorizing a global word-co-occurrence matrix.\n\n**Why analogies work:** because directions in the space encode *relationships*. The offset from `man` to `woman` is roughly the same vector as `king` to `queen` (a 'gender' direction), so `king - man + woman` lands near `queen`. Same trick powers analytics intuition: `premium - paid + free` might land near a free-tier persona.\n\n**Static vs contextual:** word2vec/GloVe are **static** — `bank` has one vector whether it's a river bank or a savings account. **Contextual** embeddings (BERT, the modern default) give a word a *different* vector per sentence. In real projects you'd load pretrained vectors with `gensim` (`KeyedVectors`); here we hand-build tiny vectors so the arithmetic is fully visible.",
  "showCode": "import numpy as np\n\n# tiny hand-built 3-D 'embeddings' (real ones are 50-300D from word2vec/GloVe)\nvec = {\n    'king':  np.array([0.9, 0.9, 0.1]),  # [royal, male, ...]\n    'man':   np.array([0.1, 0.9, 0.2]),\n    'woman': np.array([0.1, 0.1, 0.2]),\n    'queen': np.array([0.9, 0.1, 0.1]),\n}\n\n# the famous analogy: king - man + woman  ~  queen\nresult = vec['king'] - vec['man'] + vec['woman']\nprint('king - man + woman =', result)\nprint('queen vector       =', vec['queen'])",
  "showExplain": "The computed vector `[0.9, 0.1, 0.1]` matches `queen` almost exactly — the 'male' dimension flipped to 'female' while 'royal' stayed put. That offset-arithmetic is the whole magic of embeddings.",
  "doPrompt": "Add a `nearest(target, vocab)` helper that returns the vocab word whose vector is closest to a target vector (by Euclidean distance), then use it to *confirm* the analogy lands on 'queen'. Hint: `np.linalg.norm(vec[w] - target)` is the distance; pick the `min`.",
  "starterCode": "import numpy as np\n\nvec = {\n    'king':  np.array([0.9, 0.9, 0.1]),\n    'man':   np.array([0.1, 0.9, 0.2]),\n    'woman': np.array([0.1, 0.1, 0.2]),\n    'queen': np.array([0.9, 0.1, 0.1]),\n}\n\ntarget = vec['king'] - vec['man'] + vec['woman']\n\n# hint: distance = np.linalg.norm(vec[w] - target); return the word with the smallest\ndef nearest(target, vocab, exclude=()):\n    # TODO: loop vocab, skip words in `exclude`, return the closest word\n    pass\n\nprint(nearest(target, vec, exclude=('king', 'man', 'woman')))",
  "solution": "import numpy as np\n\nvec = {\n    'king':  np.array([0.9, 0.9, 0.1]),\n    'man':   np.array([0.1, 0.9, 0.2]),\n    'woman': np.array([0.1, 0.1, 0.2]),\n    'queen': np.array([0.9, 0.1, 0.1]),\n}\n\ntarget = vec['king'] - vec['man'] + vec['woman']\n\ndef nearest(target, vocab, exclude=()):\n    best, best_d = None, float('inf')\n    for w, v in vocab.items():\n        if w in exclude:\n            continue\n        d = np.linalg.norm(v - target)   # Euclidean distance\n        if d < best_d:\n            best, best_d = w, d\n    return best\n\nprint(nearest(target, vec, exclude=('king', 'man', 'woman')))  # -> 'queen'",
  "keyTakeaways": [
   "Embeddings are short DENSE vectors that encode meaning; TF-IDF/one-hot are long SPARSE vectors that encode only word identity.",
   "Words in similar contexts get similar vectors — 'you shall know a word by the company it keeps' (word2vec skip-gram/CBOW, GloVe via co-occurrence).",
   "Relationships are DIRECTIONS in the space, which is why analogies (king - man + woman ~ queen) work as vector arithmetic.",
   "Static embeddings (word2vec/GloVe) give one vector per word; contextual embeddings (BERT) give a different vector per sentence.",
   "In practice you load pretrained vectors with gensim KeyedVectors rather than training your own."
  ],
  "qa": [
   {
    "q": "What is a word embedding and how is it different from one-hot / TF-IDF?",
    "a": "An embedding is a short dense vector (e.g. 100–300 numbers) that captures a word's meaning, learned so that similar-meaning words sit near each other. One-hot and TF-IDF are long, sparse, mostly-zero vectors where every word is its own column and all pairs are equally distant — they capture identity and frequency but no semantic similarity. So 'cancel' and 'churn' are unrelated under TF-IDF but neighbors under embeddings."
   },
   {
    "q": "How does word2vec learn vectors (skip-gram vs CBOW, intuition only)?",
    "a": "It slides a window over text and learns vectors by predicting context. Skip-gram predicts the surrounding words given the center word; CBOW predicts the center word from its neighbors. Both push words that appear in similar contexts toward similar vectors — skip-gram tends to do better on rare words, CBOW is faster on frequent ones."
   },
   {
    "q": "Why can you do arithmetic like king - man + woman = queen on embeddings?",
    "a": "Because consistent relationships show up as consistent directions in the vector space. The 'gender' offset from man to woman is roughly the same vector as king to queen, so subtracting man and adding woman moves you along that direction and lands near queen. It's not guaranteed-perfect, but it works because training encodes analogical structure geometrically."
   },
   {
    "q": "What's the difference between static (word2vec/GloVe) and contextual (BERT) embeddings?",
    "a": "Static embeddings assign one fixed vector per word regardless of sentence, so 'bank' has a single vector for both river bank and savings bank. Contextual embeddings (BERT) compute a fresh vector for a word based on its surrounding sentence, so the two senses of 'bank' get different vectors — better for disambiguation, at higher compute cost."
   },
   {
    "q": "If embeddings are so good, why would you ever still use TF-IDF?",
    "a": "TF-IDF is fast, interpretable, needs no pretrained model, and is a strong baseline for many classification tasks (like the spam baseline in the model zoo). Embeddings shine when you need semantic similarity or transfer learning, but for a quick, explainable bag-of-words classifier on modest data TF-IDF is often enough."
   }
  ]
 },
 "nlp-10": {
  "intro": "You have vectors that carry meaning — now you need to measure 'how close' two of them are, and SEE the clusters. Cosine similarity is the standard ruler, and PCA flattens the space to 2D so meaning becomes a picture.",
  "teach": "**Cosine similarity** measures the *angle* between two vectors, not their length: `cos(a, b) = (a · b) / (||a|| · ||b||)`. It ranges from -1 (opposite) through 0 (unrelated/orthogonal) to 1 (same direction). We prefer it over Euclidean distance for text because embedding magnitude often reflects word frequency, not meaning — two documents can point the same way (same topic) but have very different lengths. Cosine ignores that length and asks only 'do these point the same direction?'\n\n**Finding similar items:** to get the most-similar words to a query, compute cosine similarity of the query against every vector and take the top-k. That is exactly the engine behind **semantic search** and **content recommendation** — embed the query, embed the catalog, rank by cosine. A churn-survey comment embedding nearest to 'too expensive' surfaces all the price complaints even when they never use that exact phrase.\n\n**Why reduce to 2D:** embeddings live in 50–300 dimensions — impossible to plot. Dimensionality reduction squashes them to 2D so you can scatter-plot and literally watch related words cluster (countries here, royalty there, finance terms over there). **PCA** is linear and preserves *global* structure and variance directions (fast, deterministic, distances roughly meaningful). **t-SNE** is non-linear and preserves *local* neighborhoods (tighter, prettier clusters, but distances between clusters aren't trustworthy and it's slower). For a quick look, reach for PCA first.\n\nNote: 2D plots are a lossy preview — clusters that look merged in 2D may be cleanly separated in the full space.",
  "showCode": "import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# toy 3-D embeddings\na = np.array([1.0, 1.0, 0.0])   # 'premium'\nb = np.array([2.0, 2.0, 0.0])   # 'enterprise' (same direction, longer)\nc = np.array([0.0, 0.0, 1.0])   # 'banana' (unrelated)\n\n# cosine by hand\nman = lambda x, y: x.dot(y) / (np.linalg.norm(x) * np.linalg.norm(y))\nprint('premium vs enterprise (by hand):', round(man(a, b), 3))\n\n# confirm with sklearn (rows = samples)\nprint('sklearn matrix:\\n', cosine_similarity([a, b, c]).round(3))",
  "showExplain": "`premium` vs `enterprise` scores 1.0 even though enterprise is twice as long — cosine ignores magnitude and sees the same direction. `banana` scores 0.0 against both (orthogonal = unrelated). The sklearn matrix matches the hand calc.",
  "doPrompt": "Build a `top_similar(query, words, vecs, k=2)` that returns the k most cosine-similar words to a query word (excluding itself), then PCA-project all the word vectors to 2D and print the coordinates. Hint: `cosine_similarity([q], vecs)` gives one row; `np.argsort(-row)` ranks high-to-low. Use `PCA(n_components=2)`.",
  "starterCode": "import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\nfrom sklearn.decomposition import PCA\n\nwords = ['usa', 'canada', 'king', 'queen', 'revenue', 'profit']\nvecs = np.array([\n    [0.9, 0.1, 0.0], [0.8, 0.2, 0.0],   # countries\n    [0.1, 0.9, 0.1], [0.1, 0.8, 0.2],   # royalty\n    [0.0, 0.1, 0.9], [0.0, 0.2, 0.8],   # finance\n])\n\n# hint: row = cosine_similarity([query_vec], vecs)[0]; rank with np.argsort(-row)\ndef top_similar(query, words, vecs, k=2):\n    # TODO: find query index, score against all, skip self, return top-k words\n    pass\n\nprint(top_similar('king', words, vecs))\n# TODO: coords = PCA(n_components=2).fit_transform(vecs); print(coords)",
  "solution": "import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\nfrom sklearn.decomposition import PCA\n\nwords = ['usa', 'canada', 'king', 'queen', 'revenue', 'profit']\nvecs = np.array([\n    [0.9, 0.1, 0.0], [0.8, 0.2, 0.0],   # countries\n    [0.1, 0.9, 0.1], [0.1, 0.8, 0.2],   # royalty\n    [0.0, 0.1, 0.9], [0.0, 0.2, 0.8],   # finance\n])\n\ndef top_similar(query, words, vecs, k=2):\n    i = words.index(query)\n    row = cosine_similarity([vecs[i]], vecs)[0]   # sim to every word\n    order = np.argsort(-row)                       # high -> low\n    return [words[j] for j in order if j != i][:k]\n\nprint(top_similar('king', words, vecs))   # -> ['queen', ...]\n\ncoords = PCA(n_components=2).fit_transform(vecs)  # 3D -> 2D\nfor w, (x, y) in zip(words, coords):\n    print(f'{w:8s} ({x:+.2f}, {y:+.2f})')\n# countries / royalty / finance land in three separate corners",
  "keyTakeaways": [
   "Cosine similarity = dot product / (norm * norm); it measures direction (angle), ranging -1..1, and ignores vector length.",
   "Prefer cosine over Euclidean for embeddings because magnitude often tracks frequency, not meaning.",
   "Most-similar lookup (top-k cosine against a query) is the core engine of semantic search and recommendation.",
   "PCA/t-SNE squash high-D embeddings to 2D so you can SEE clusters; PCA preserves global variance, t-SNE preserves local neighborhoods.",
   "2D projections are lossy — use them to build intuition, not to make precise distance claims."
  ],
  "qa": [
   {
    "q": "Why cosine similarity instead of Euclidean distance for embeddings?",
    "a": "Because embedding magnitude often reflects frequency or document length rather than meaning, and Euclidean distance is sensitive to magnitude. Cosine compares only direction (the angle), so two vectors pointing the same way score 1.0 regardless of length — which matches the intuition that 'same topic' should mean 'similar', even if one text is much longer."
   },
   {
    "q": "How would you find the most similar items to a query vector?",
    "a": "Compute cosine similarity between the query vector and every item vector, then take the top-k by score. In sklearn that's `cosine_similarity([query], item_matrix)` then `argsort` descending. At scale you'd swap the brute-force scan for an approximate nearest-neighbor index (FAISS, Annoy) to keep it fast."
   },
   {
    "q": "Why reduce embeddings to 2D, and what do PCA and t-SNE each preserve?",
    "a": "You reduce to 2D so you can visualize structure that's invisible in 100+ dimensions. PCA is a fast linear projection onto the top variance directions — it preserves global structure and the relative distances are roughly meaningful. t-SNE is non-linear and preserves local neighborhoods, giving tight visually-clean clusters, but inter-cluster distances and cluster sizes aren't trustworthy, and it's slower and stochastic."
   },
   {
    "q": "How could embeddings + cosine similarity power a recommendation or semantic-search feature?",
    "a": "Embed every item (products, articles, support tickets) once and store the vectors. At query time, embed the user's query or their last-viewed item, compute cosine similarity against the catalog, and return the highest-scoring items. This retrieves by meaning, so 'cheap flights' can match a listing titled 'budget airfare' even with no shared words — the same pattern underlies RAG retrieval."
   },
   {
    "q": "Can cosine similarity be negative, and what would that mean?",
    "a": "Yes — it ranges from -1 to 1. Negative means the vectors point in opposing directions (antonym-like or contrasting). In many embedding spaces most pairs land between 0 and 1 because vectors share a general direction, so in practice you compare relative scores rather than treating 0 as a hard 'unrelated' cutoff."
   }
  ]
 },
 "nlp-11": {
  "intro": "You already think in NumPy arrays. A PyTorch tensor is the same idea with two superpowers bolted on: it can record the operations done to it (for gradients) and it can live on a GPU. Get fluent here and every deep-learning lesson after this is just bookkeeping.",
  "teach": "A **tensor** is an n-dimensional array — scalar (0-D), vector (1-D), matrix (2-D), and up. If you can picture a pandas column or a NumPy matrix of customer features, you already picture a tensor. The API is deliberately NumPy-shaped: `torch.tensor([...])` mirrors `np.array`, `.reshape` mirrors reshape, and `@` is matrix multiply in both.\n\nTwo things make it *not* just NumPy. First, a tensor can carry `requires_grad=True`, meaning PyTorch silently builds a **computation graph** of every op so it can later compute derivatives (next lesson). Second, a tensor has a **device** (`cpu` or `cuda`); calling `.to('cuda')` moves the data to GPU memory where thousands of cores do the matmuls in parallel — that's the whole reason deep nets train in hours not weeks.\n\n**Broadcasting** is the rule that lets a `(100, 3)` feature matrix add a `(3,)` bias vector without a loop: PyTorch stretches the smaller shape across the larger one, dimension by dimension, when sizes match or one of them is 1. Same rule you rely on in NumPy.\n\nBridging back to NumPy is one call each way: `t.numpy()` and `torch.from_numpy(a)`. They even **share memory** on CPU — edit one and the other changes — which is fast but a classic foot-gun. No training in this lesson; just build the muscle memory of shapes and ops.",
  "showCode": "import torch, numpy as np\n\n# customer feature matrix: 3 customers x 2 features (tenure, monthly_charges)\nx = torch.tensor([[12., 70.], [3., 95.], [48., 25.]])\nprint(x.shape, x.dtype)         # torch.Size([3, 2]) torch.float32\n\nw = torch.tensor([0.5, 0.1])     # one weight per feature\nprint((x @ w))                   # matmul -> one score per customer\nprint(x + torch.tensor([1., 0.]))# broadcasting: add to every row\n\na = np.array([1., 2., 3.])\nprint(torch.from_numpy(a))       # NumPy -> tensor\nprint(x.numpy().shape)           # tensor -> NumPy",
  "showExplain": "`x @ w` collapses the 2 features into one score per customer (shape (3,)); the `x + [1,0]` line shows broadcasting adding the small vector to all 3 rows. The last two lines show the round-trip to and from NumPy.",
  "doPrompt": "Build a churn-feature tensor and exercise the core ops. Create a (4,3) float tensor of fake customers, reshape it, slice the first feature column, do a matmul with a weight vector, and convert the result to NumPy. Hint: `t[:, 0]` grabs column 0; `@` is matmul.",
  "starterCode": "import torch\n\n# 4 customers, 3 features each (tenure, charges, n_support_tickets)\nx = torch.tensor([[12., 70., 1.],\n                  [3., 95., 5.],\n                  [48., 25., 0.],\n                  [24., 60., 2.]])\n\n# TODO 1: print shape and reshape to (3, 4) -- hint: x.reshape(3, 4)\n# TODO 2: slice out the first feature column for all customers\n# TODO 3: matmul with weights w = [0.4, 0.1, 0.3] to get a score per customer\n# TODO 4: convert the scores tensor to a NumPy array and print its type",
  "solution": "import torch\n\nx = torch.tensor([[12., 70., 1.],\n                  [3., 95., 5.],\n                  [48., 25., 0.],\n                  [24., 60., 2.]])\n\n# 1: shape + reshape\nprint(x.shape)                 # torch.Size([4, 3])\nprint(x.reshape(3, 4))         # same 12 values, new layout\n\n# 2: first feature column (tenure) for all customers\nprint(x[:, 0])                 # tensor([12.,  3., 48., 24.])\n\n# 3: weighted score per customer via matmul\nw = torch.tensor([0.4, 0.1, 0.3])\nscores = x @ w\nprint(scores)                  # one score per row\n\n# 4: back to NumPy\nimport numpy as np\nnp_scores = scores.numpy()\nprint(type(np_scores))         # <class 'numpy.ndarray'>",
  "keyTakeaways": [
   "A tensor is a NumPy array plus two extras: it can track gradients (requires_grad) and live on a GPU (device).",
   "The API mirrors NumPy: torch.tensor, .reshape, slicing, and @ for matmul all behave as you expect.",
   "Broadcasting stretches a smaller shape across a larger one when dims match or are 1 — no loops needed.",
   ".numpy() and torch.from_numpy() bridge the two worlds and share memory on CPU (edit one, change the other).",
   "Watch dtype: literals like 70 make an int tensor; add a decimal (70.) to get float32, which most layers expect."
  ],
  "qa": [
   {
    "q": "How is a PyTorch tensor different from a NumPy array?",
    "a": "Functionally the API is nearly identical, but a tensor adds two capabilities: it can record a computation graph (set requires_grad=True) so PyTorch can autodiff and compute gradients, and it carries a device so it can be moved to a GPU for parallel math. A NumPy array does neither. For pure number-crunching with no training they're interchangeable, and you can convert between them in one call."
   },
   {
    "q": "What is broadcasting and how does it work?",
    "a": "Broadcasting lets operations combine tensors of different shapes without manual reshaping or loops. PyTorch aligns shapes from the trailing dimension; two dims are compatible if they're equal or one of them is 1, in which case the size-1 dim is virtually stretched. Example: a (1000,3) feature matrix plus a (3,) bias adds that bias to every row. It saves memory and code, but a shape mismatch you didn't intend can silently produce wrong results, so I sanity-check output shapes."
   },
   {
    "q": "Why do we move tensors to a GPU and how does that speed training?",
    "a": "Training is dominated by large matrix multiplications. A GPU has thousands of cores that run those multiply-adds in parallel, versus a CPU's handful, so the same matmul finishes far faster. You call .to('cuda') on both the model and the data so everything lives in the same GPU memory. The catch: data transfer between CPU and GPU is slow, so you minimize back-and-forth, and both operands of an op must be on the same device or you get an error."
   },
   {
    "q": "What's the gotcha with torch.from_numpy() sharing memory?",
    "a": "On CPU, from_numpy() and .numpy() return objects that share the same underlying buffer rather than copying. Mutating one mutates the other, which is fast but can cause spooky-action-at-a-distance bugs. If you want an independent copy, call .clone() on the tensor (or .copy() on the array). This sharing does not apply once a tensor is on GPU."
   }
  ]
 },
 "nlp-12": {
  "intro": "Every neural net you'll ever train runs the same five-step loop. Here you write it BY HAND — no optimizer, no fancy helpers — so the loop is never a black box again. Fit a line, compute gradients yourself, watch the loss fall. This is the single most important muscle in deep learning.",
  "teach": "**Autograd** is PyTorch's automatic differentiation engine. Mark a tensor with `requires_grad=True` and PyTorch records every operation that touches it into a graph. When you call `.backward()` on a scalar loss, it walks that graph backward (the chain rule) and fills each parameter's `.grad` with the derivative of the loss w.r.t. that parameter. You never hand-derive calculus.\n\nThe **canonical training loop** is five steps, in order: (1) **forward** — compute predictions and the loss; (2) **backward** — `loss.backward()` to populate gradients; (3) **step** — nudge each parameter against its gradient: `param -= lr * param.grad`; (4) **zero_grad** — reset gradients to zero. Skip step 4 and gradients *accumulate* across iterations (PyTorch adds, not replaces), corrupting every update after the first.\n\nWhy the `with torch.no_grad():` wrapper around the update? You're editing the parameters, but you do *not* want that edit recorded into the graph — it's bookkeeping, not part of the model's math. `no_grad` tells autograd to stop watching.\n\nIn customer terms: think of fitting `spend ≈ w*tenure + b`. The loss (mean squared error) measures how wrong the line is; the gradient points uphill toward worse error; you step the opposite way; you repeat until the line settles. Once you've written this raw, you swap the manual update for `optimizer.step()` and `optimizer.zero_grad()` — same five steps, less typing.",
  "showCode": "import torch\n\n# toy: spend ~ 2*tenure + 1  (we'll try to recover w=2, b=1)\nx = torch.tensor([1., 2., 3., 4.])\ny = 2*x + 1\n\nw = torch.tensor(0.0, requires_grad=True)\nb = torch.tensor(0.0, requires_grad=True)\nlr = 0.01\n\nfor epoch in range(200):\n    y_hat = w*x + b                 # 1. forward\n    loss = ((y_hat - y)**2).mean()  # MSE\n    loss.backward()                 # 2. backward -> fills w.grad, b.grad\n    with torch.no_grad():           # 3. step (don't record this)\n        w -= lr * w.grad\n        b -= lr * b.grad\n    w.grad.zero_(); b.grad.zero_()  # 4. zero_grad\n\nprint(w.item(), b.item(), loss.item())  # ~2.0, ~1.0, tiny loss",
  "showExplain": "Starting from w=0, b=0, the loop drives them toward the true 2 and 1 as MSE shrinks toward zero. Comment out the `.zero_()` line and the recovered values blow up — proof that forgetting zero_grad breaks training.",
  "doPrompt": "Fit y = w*x + b by hand-rolled gradient descent, then refactor to an optimizer. First write the 4-step loop manually (forward, backward, manual update, zero_grad). Then replace the manual update + zero with `torch.optim.SGD`. Hint: `opt = torch.optim.SGD([w,b], lr=0.01)`; loop becomes `opt.zero_grad(); loss.backward(); opt.step()`.",
  "starterCode": "import torch\n\n# LTV ~ 5*months + 10  (target to recover: w=5, b=10)\nx = torch.tensor([1., 2., 3., 4., 5.])\ny = 5*x + 10\n\nw = torch.tensor(0.0, requires_grad=True)\nb = torch.tensor(0.0, requires_grad=True)\nlr = 0.01\n\n# PART A: hand-rolled loop (300 epochs)\nfor epoch in range(300):\n    # TODO forward: y_hat and MSE loss\n    # TODO backward: loss.backward()\n    # TODO step: update w and b under torch.no_grad()\n    # TODO zero the grads\n    pass\nprint('manual:', w.item(), b.item())\n\n# PART B: same fit, but with torch.optim.SGD -- rewrite the loop\n# hint: opt = torch.optim.SGD([w2, b2], lr=lr); opt.zero_grad(); loss.backward(); opt.step()",
  "solution": "import torch\n\nx = torch.tensor([1., 2., 3., 4., 5.])\ny = 5*x + 10\nlr = 0.01\n\n# PART A: hand-rolled\nw = torch.tensor(0.0, requires_grad=True)\nb = torch.tensor(0.0, requires_grad=True)\nfor epoch in range(300):\n    y_hat = w*x + b\n    loss = ((y_hat - y)**2).mean()\n    loss.backward()\n    with torch.no_grad():\n        w -= lr * w.grad\n        b -= lr * b.grad\n    w.grad.zero_(); b.grad.zero_()\nprint('manual:', round(w.item(), 2), round(b.item(), 2))\n\n# PART B: optimizer version\nw2 = torch.tensor(0.0, requires_grad=True)\nb2 = torch.tensor(0.0, requires_grad=True)\nopt = torch.optim.SGD([w2, b2], lr=lr)\nfor epoch in range(300):\n    y_hat = w2*x + b2\n    loss = ((y_hat - y)**2).mean()\n    opt.zero_grad()   # clear old grads\n    loss.backward()   # fill grads\n    opt.step()        # update params\nprint('optim :', round(w2.item(), 2), round(b2.item(), 2))",
  "keyTakeaways": [
   "The training loop is always the same five steps: forward -> loss -> backward -> step -> zero_grad.",
   "loss.backward() uses the chain rule to fill each parameter's .grad with the derivative of the loss w.r.t. that parameter.",
   "Wrap manual parameter updates in `with torch.no_grad()` so the update itself isn't recorded into the graph.",
   "zero_grad is mandatory: PyTorch accumulates gradients, so skipping it sums old and new grads and corrupts every step.",
   "optimizer.step() + optimizer.zero_grad() are just a tidy wrapper around the manual update — the loop logic is identical."
  ],
  "qa": [
   {
    "q": "Walk me through one iteration of a PyTorch training loop.",
    "a": "Five steps. Forward pass: feed inputs through the model to get predictions and compute a scalar loss. Backward pass: call loss.backward(), which autograd uses to compute the gradient of the loss with respect to every parameter and stores it in each param's .grad. Step: the optimizer nudges each parameter in the negative-gradient direction scaled by the learning rate. Zero_grad: clear the gradients so they don't accumulate into the next iteration. Repeat over batches and epochs until the loss plateaus."
   },
   {
    "q": "What does loss.backward() actually compute?",
    "a": "It computes the gradient of the scalar loss with respect to every tensor in the graph that has requires_grad=True, via reverse-mode automatic differentiation (the chain rule applied backward through the recorded operations). It doesn't update anything — it just populates each parameter's .grad attribute. The optimizer is what later uses those gradients to change the weights."
   },
   {
    "q": "Why do you call zero_grad() every step — what breaks if you forget?",
    "a": "PyTorch accumulates gradients by adding into .grad rather than overwriting it (useful for things like gradient accumulation across micro-batches). If you don't zero them, each backward() sums onto the previous iteration's gradients, so your updates use a stale, inflated gradient. Training becomes erratic and usually diverges. Forgetting zero_grad is one of the most common PyTorch bugs."
   },
   {
    "q": "What's the difference between the forward and backward pass?",
    "a": "The forward pass runs data through the model to produce predictions and the loss, building the computation graph as it goes. The backward pass traverses that graph in reverse to compute how much each parameter contributed to the loss — the gradients. Forward answers 'what did the model predict and how wrong was it?'; backward answers 'which direction should each weight move to reduce that error?'"
   }
  ]
 },
 "nlp-13": {
  "intro": "You know churn cold from logistic regression. Now you'll predict the exact same thing with a tiny neural net — so the only new thing is the network, not the problem. Reuse the loop from the last lesson inside an nn.Module, batch with a DataLoader, and try to match (or beat) your logistic accuracy.",
  "teach": "`nn.Module` is the base class for any model. You stack layers — usually with `nn.Sequential` — and PyTorch tracks all their weights as parameters automatically, so the optimizer can find them. A **2-layer MLP** for churn is just: `Linear(n_features -> hidden)`, a `ReLU` activation, then `Linear(hidden -> 2)` for the two classes.\n\n**Why ReLU?** Stacking two linear layers with nothing between them collapses to a single linear layer — no more expressive than logistic regression. A non-linear activation like ReLU (`max(0, x)`) between layers lets the net bend decision boundaries and learn feature interactions (e.g. 'short tenure AND month-to-month AND high charges' jointly raise churn risk) that a linear model can't capture in one term.\n\n**Cross-entropy** is the classification loss. `nn.CrossEntropyLoss` expects raw scores (logits) from the last layer — it applies softmax internally, so you do NOT add a softmax yourself. It measures how far the predicted class probabilities are from the true labels; confident-and-wrong is punished hard.\n\n**Mini-batches via DataLoader**: instead of one giant update over all rows, you split data into batches (say 64 rows), and update once per batch. This gives more frequent, slightly noisy updates that train faster and generalize better than full-batch — and it's the only way to fit data that doesn't fit in memory. Wrap features+labels in a `TensorDataset`, hand it to a `DataLoader(..., batch_size=64, shuffle=True)`, and loop batches inside each epoch. The inner loop is exactly the five steps from nlp-12.",
  "showCode": "import torch, torch.nn as nn\nfrom torch.utils.data import TensorDataset, DataLoader\n\n# toy churn: 200 customers, 4 scaled features, label 0/1\nX = torch.randn(200, 4)\ny = (X[:, 0] + X[:, 1] > 0).long()      # fake but learnable rule\n\nloader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)\n\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 2))\nloss_fn = nn.CrossEntropyLoss()          # expects raw logits, not softmax\nopt = torch.optim.Adam(model.parameters(), lr=0.01)\n\nfor epoch in range(20):\n    for xb, yb in loader:                # mini-batches\n        opt.zero_grad()\n        logits = model(xb)               # forward\n        loss = loss_fn(logits, yb)\n        loss.backward()                  # backward\n        opt.step()                       # step\n\nacc = (model(X).argmax(1) == y).float().mean()\nprint('train acc:', acc.item())          # ~0.95+ on this easy rule",
  "showExplain": "The net learns the fake rule (feature0 + feature1 > 0) and reaches high accuracy. Note the loss takes raw logits, ReLU sits between the two Linear layers, and the five-step loop from the prior lesson runs once per batch.",
  "doPrompt": "Build a 2-layer MLP for binary churn classification and train it with mini-batches. Define the model with nn.Sequential, use CrossEntropyLoss + Adam, loop a DataLoader, and print final train accuracy. Hint: last layer outputs 2 units (one per class); argmax(1) turns logits into predicted labels.",
  "starterCode": "import torch, torch.nn as nn\nfrom torch.utils.data import TensorDataset, DataLoader\n\n# stand-in for scaled Telco features: 300 customers, 6 features\ntorch.manual_seed(0)\nX = torch.randn(300, 6)\ny = (X[:, 0] - X[:, 2] + 0.5*X[:, 4] > 0).long()   # learnable churn rule\n\nloader = DataLoader(TensorDataset(X, y), batch_size=64, shuffle=True)\n\n# TODO 1: model = nn.Sequential(Linear 6->32, ReLU, Linear 32->2)\n# TODO 2: loss_fn = CrossEntropyLoss(); opt = Adam(model.parameters(), lr=0.01)\n# TODO 3: train 30 epochs, looping batches -> zero_grad, forward, loss, backward, step\n# TODO 4: print final train accuracy using argmax(1)",
  "solution": "import torch, torch.nn as nn\nfrom torch.utils.data import TensorDataset, DataLoader\n\ntorch.manual_seed(0)\nX = torch.randn(300, 6)\ny = (X[:, 0] - X[:, 2] + 0.5*X[:, 4] > 0).long()\nloader = DataLoader(TensorDataset(X, y), batch_size=64, shuffle=True)\n\n# 1: 2-layer MLP\nmodel = nn.Sequential(nn.Linear(6, 32), nn.ReLU(), nn.Linear(32, 2))\n\n# 2: loss + optimizer\nloss_fn = nn.CrossEntropyLoss()\nopt = torch.optim.Adam(model.parameters(), lr=0.01)\n\n# 3: training loop with mini-batches\nfor epoch in range(30):\n    for xb, yb in loader:\n        opt.zero_grad()\n        logits = model(xb)\n        loss = loss_fn(logits, yb)\n        loss.backward()\n        opt.step()\n\n# 4: accuracy\nwith torch.no_grad():\n    preds = model(X).argmax(1)\n    acc = (preds == y).float().mean().item()\nprint('train acc:', round(acc, 3))   # high, beats a linear-only model",
  "keyTakeaways": [
   "nn.Module / nn.Sequential stacks layers and auto-registers their weights so the optimizer can update them.",
   "A non-linear activation (ReLU) between linear layers is what makes a net more expressive than logistic regression — without it, stacked Linears collapse to one.",
   "nn.CrossEntropyLoss takes raw logits and applies softmax internally — never add your own softmax before it.",
   "DataLoader feeds mini-batches: more frequent, slightly noisy updates that train faster, generalize better, and scale past memory.",
   "The per-batch inner loop is the exact five-step loop from the autograd lesson — the net is the only new piece."
  ],
  "qa": [
   {
    "q": "What does an activation function do and why is non-linearity necessary?",
    "a": "An activation function applies a non-linear transform (like ReLU's max(0,x)) to each layer's output. It's necessary because composing linear layers is itself linear — two stacked Linear layers with nothing between them are mathematically equivalent to a single Linear layer, so the model could only learn straight decision boundaries, no better than logistic regression. The non-linearity lets the network bend boundaries and learn feature interactions, like churn rising only when short tenure AND month-to-month AND high charges coincide."
   },
   {
    "q": "Why train in mini-batches instead of the full dataset at once?",
    "a": "Three reasons. Memory: large datasets don't fit in RAM/GPU at once, but a batch does. Speed: you update parameters many times per epoch instead of once, so the model improves faster per pass. Generalization: the noise from each batch's gradient acts as mild regularization and helps escape sharp minima. Full-batch is too slow and memory-hungry; single-sample (pure SGD) is too noisy — batches of 32-256 are the practical sweet spot."
   },
   {
    "q": "What does cross-entropy loss measure for classification?",
    "a": "It measures the distance between the predicted probability distribution over classes and the true label. For a churn case, if the true label is 'churn' and the model assigns it 0.9 probability, the loss is small; if it assigns 0.1, the loss is large. It penalizes confident wrong predictions much more than uncertain ones, which pushes the model toward calibrated, decisive probabilities. In PyTorch you feed it raw logits and it applies softmax internally."
   },
   {
    "q": "How is a neural net different from logistic regression — and when is the extra complexity worth it?",
    "a": "Logistic regression is a single linear layer plus a sigmoid — it can only learn a linear combination of features. A neural net adds hidden layers and non-linear activations, letting it learn feature interactions and curved boundaries automatically. The extra complexity is worth it when relationships are genuinely non-linear and you have enough data to fit the extra parameters without overfitting. On small, clean tabular churn data, logistic regression or a tree often matches an MLP and is far more interpretable, so I always benchmark the net against that baseline before adopting it."
   }
  ]
 },
 "nlp-14": {
  "intro": "Tabular data has no order — shuffle the columns and nothing changes. Text is the opposite: 'not good' and 'good not' mean different things. Recurrent nets read a sequence one token at a time, carrying a memory of what came before. This is your first deep model on real text — an LSTM sentiment classifier that should beat your TF-IDF baseline.",
  "teach": "An **RNN** processes a sequence one step at a time, maintaining a **hidden state** — a fixed-size vector that summarizes everything seen so far. At each token it combines the new input with the previous hidden state to produce a new hidden state. That running memory is how order gets encoded: the same word landing in different contexts updates the state differently.\n\nPlain RNNs have a fatal flaw: the **vanishing-gradient problem**. To learn a dependency between a word at position 2 and position 50, gradients must flow back through ~48 multiplications during backprop; repeatedly multiplying small numbers drives the gradient toward zero, so the network can't learn long-range relationships (the early tokens are effectively forgotten).\n\n**LSTMs** fix this with a separate **cell state** and three learned **gates**: the forget gate decides what to drop from memory, the input gate decides what new information to write, and the output gate decides what to expose as the hidden state. The cell state acts like a conveyor belt — information can travel many steps with only gentle, gated changes, so gradients survive and long-range dependencies are learnable.\n\nThe text pipeline is three layers: **`nn.Embedding`** maps each token id to a learned dense vector (think of it as a trainable, much richer alternative to one-hot/TF-IDF), **`nn.LSTM`** reads the embedded sequence and returns a final hidden state, and **`nn.Linear`** maps that state to class scores. Because reviews have different lengths, you **pad** batches to equal length and use `pack_padded_sequence` so the LSTM ignores the padding. Train with the same five-step loop and cross-entropy. Honest caveat: LSTMs read strictly left-to-right (or bi-directionally) and struggle with very long contexts — which is exactly what attention/Transformers later improved on.",
  "showCode": "import torch, torch.nn as nn\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab=5000, emb=64, hidden=128, n_classes=2):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb)        # token id -> dense vector\n        self.lstm = nn.LSTM(emb, hidden, batch_first=True)\n        self.fc = nn.Linear(hidden, n_classes)\n    def forward(self, x):                          # x: (batch, seq_len) of ids\n        e = self.emb(x)                            # (batch, seq, emb)\n        out, (h_n, c_n) = self.lstm(e)             # h_n: last hidden state\n        return self.fc(h_n[-1])                     # (batch, n_classes)\n\nmodel = SentimentLSTM()\nbatch = torch.randint(0, 5000, (8, 30))            # 8 reviews, 30 tokens each\nlogits = model(batch)\nprint(logits.shape)                                # torch.Size([8, 2])",
  "showExplain": "A batch of 8 token-id sequences flows Embedding -> LSTM -> Linear and comes out as 8 pairs of class logits. h_n[-1] is the final hidden state — the LSTM's summary of the whole review — which the linear layer turns into positive/negative scores.",
  "doPrompt": "Build an embedding -> LSTM -> linear sentiment classifier as an nn.Module and run one forward + one training step on a toy batch. Define the three layers, return logits from the last hidden state, then do zero_grad/forward/loss/backward/step with CrossEntropyLoss. Hint: nn.LSTM returns (output, (h_n, c_n)); use h_n[-1] as the sequence summary.",
  "starterCode": "import torch, torch.nn as nn\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab=8000, emb=64, hidden=128, n_classes=2):\n        super().__init__()\n        # TODO: self.emb = nn.Embedding(...)\n        # TODO: self.lstm = nn.LSTM(emb, hidden, batch_first=True)\n        # TODO: self.fc = nn.Linear(hidden, n_classes)\n    def forward(self, x):\n        # TODO: embed -> lstm -> take last hidden state -> linear\n        pass\n\nmodel = SentimentLSTM()\nx = torch.randint(0, 8000, (16, 40))     # 16 reviews x 40 tokens\ny = torch.randint(0, 2, (16,))           # 0/1 sentiment labels\n\n# TODO: loss_fn = CrossEntropyLoss(); opt = Adam(model.parameters(), lr=1e-3)\n# TODO: one training step -> zero_grad, forward, loss, backward, step; print loss",
  "solution": "import torch, torch.nn as nn\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab=8000, emb=64, hidden=128, n_classes=2):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb)\n        self.lstm = nn.LSTM(emb, hidden, batch_first=True)\n        self.fc = nn.Linear(hidden, n_classes)\n    def forward(self, x):\n        e = self.emb(x)                  # (batch, seq, emb)\n        out, (h_n, c_n) = self.lstm(e)   # h_n: (1, batch, hidden)\n        return self.fc(h_n[-1])          # (batch, n_classes)\n\nmodel = SentimentLSTM()\nx = torch.randint(0, 8000, (16, 40))\ny = torch.randint(0, 2, (16,))\n\nloss_fn = nn.CrossEntropyLoss()\nopt = torch.optim.Adam(model.parameters(), lr=1e-3)\n\n# one training step (same five-step loop)\nopt.zero_grad()\nlogits = model(x)\nloss = loss_fn(logits, y)\nloss.backward()\nopt.step()\nprint('logits:', logits.shape, 'loss:', round(loss.item(), 4))\n# in a real run, loop epochs over a padded DataLoader and use pack_padded_sequence",
  "keyTakeaways": [
   "Sequence order carries meaning ('not good' != 'good not'); RNNs encode it via a hidden state that summarizes everything seen so far.",
   "Plain RNNs suffer vanishing gradients — long-range dependencies get lost because gradients shrink through many time steps.",
   "LSTM gates (forget/input/output) plus a cell-state 'conveyor belt' let information and gradients flow far, fixing the long-range problem.",
   "The text pipeline is Embedding (token id -> dense vector) -> LSTM (reads sequence) -> Linear (class scores); use h_n[-1] as the review summary.",
   "Pad variable-length reviews and use pack_padded_sequence so the LSTM ignores padding; training is still the same five-step loop."
  ],
  "qa": [
   {
    "q": "Why can't a plain feed-forward net handle variable-length text well?",
    "a": "A feed-forward net expects a fixed-size input vector and has no notion of order — it treats position-1 and position-50 the same way. Text is variable-length and order-dependent ('not good' vs 'good not'), so you'd have to crush it into a fixed bag-of-words/TF-IDF vector, throwing away word order entirely. A recurrent net instead consumes tokens one at a time and carries a hidden state, so it handles any length and preserves sequence information that a feed-forward net discards."
   },
   {
    "q": "What is the hidden state in an RNN?",
    "a": "It's a fixed-size vector that acts as the network's running memory of the sequence so far. At each time step the RNN combines the current token's embedding with the previous hidden state to compute a new hidden state. After the last token, the final hidden state is a learned summary of the whole sequence, which you feed to a classifier. It's how order gets encoded — the same word updates the state differently depending on what preceded it."
   },
   {
    "q": "What is the vanishing-gradient problem and how do LSTM gates address it?",
    "a": "During backpropagation through a long sequence, gradients are multiplied through many time steps; when those factors are small, the product shrinks toward zero, so the network can't learn dependencies between distant tokens — early words are effectively forgotten. LSTMs add a separate cell state that information can travel along with only gated, additive changes (a 'conveyor belt'), plus forget/input/output gates that learn what to keep, write, and expose. This additive path lets gradients flow across many steps without vanishing, so long-range dependencies become learnable."
   },
   {
    "q": "RNN/LSTM vs. Transformer — what does each do better, and why did Transformers win?",
    "a": "LSTMs process tokens sequentially, which makes them memory-efficient for streaming but slow to train (no parallelism across time) and still limited on very long contexts. Transformers use self-attention to let every token directly attend to every other token in one parallelizable operation, capturing long-range relationships better and training far faster on modern hardware. Transformers won because that parallelism plus direct long-range modeling scales to huge datasets and models, which is what powers BERT/GPT. The trade-off is attention's compute grows quadratically with sequence length, so for short sequences or tight memory an LSTM can still be reasonable."
   }
  ]
 },
 "nlp-15": {
  "intro": "BERT, GPT, every modern LLM runs on one idea: self-attention. Before you call a transformer like a black box, compute one by hand on a 3-word sentence so you can SEE which words look at which.",
  "teach": "Self-attention lets every token look at every other token and decide how much to borrow from each. Each token gets three vectors: a **Query** (\"what am I looking for?\"), a **Key** (\"what do I offer?\"), and a **Value** (\"what I'll actually hand over\"). Think of a CRM lookup: the Query is your search, Keys are the indexed fields, and the Value is the row you pull once a Key matches.\n\nThe math is one line: `scores = Q @ K.T / sqrt(d)`, then `weights = softmax(scores)`, then `output = weights @ V`. The dot product `Q·K` measures similarity, dividing by `sqrt(d)` keeps the numbers from blowing up, softmax turns them into a row of weights that sum to 1, and the weighted sum of Values is the new, context-aware representation of each token. The attention-weight matrix is the whole story — a heatmap of who attended to whom.\n\nWhy did this replace RNNs/LSTMs? An RNN processes tokens one at a time, so word 50 only sees word 1 through a long, leaky chain (vanishing gradients). Attention connects every pair **directly and in parallel** — distance-100 dependencies are as cheap as distance-1, and the whole sequence computes at once on a GPU.\n\nTwo add-ons you must name in interviews: **multi-head** attention runs several Q/K/V projections in parallel so different heads can capture different relationships (one tracks syntax, another tracks coreference), then concatenates them. And because attention is order-blind (it's just a weighted set), Transformers add **positional encodings** so \"customer churned\" and \"churned customer\" aren't identical. A full Transformer block = multi-head attention + a feed-forward layer, each wrapped with a residual connection and layer-norm.",
  "showCode": "import numpy as np\nnp.random.seed(0)\ntokens = ['churn', 'risk', 'high']          # 3-token toy sentence\nd = 4                                         # embedding dim\nX = np.random.randn(3, d)                      # token embeddings\nWq, Wk, Wv = (np.random.randn(d, d) for _ in range(3))\nQ, K, V = X @ Wq, X @ Wk, X @ Wv               # project to Q/K/V\nscores = Q @ K.T / np.sqrt(d)                  # similarity, scaled\nweights = np.exp(scores) / np.exp(scores).sum(1, keepdims=True)  # softmax per row\nprint(np.round(weights, 2))                    # rows sum to 1\nprint('rows sum to:', weights.sum(1).round(2))",
  "showExplain": "Each row is one token's attention distribution over all 3 tokens, and every row sums to 1. Row i tells you how much token i borrowed from each token when building its context-aware output (weights @ V).",
  "doPrompt": "Compute and VISUALIZE self-attention for the 3-token toy sentence, then read the heatmap. Add `output = weights @ V` and plot `weights` as a heatmap with token labels on both axes. Hint: `plt.imshow(weights); plt.xticks(range(3), tokens); plt.yticks(range(3), tokens)`.",
  "starterCode": "import numpy as np, matplotlib.pyplot as plt\nnp.random.seed(0)\ntokens = ['churn', 'risk', 'high']\nd = 4\nX = np.random.randn(3, d)\nWq, Wk, Wv = (np.random.randn(d, d) for _ in range(3))\nQ, K, V = X @ Wq, X @ Wk, X @ Wv\nscores = Q @ K.T / np.sqrt(d)\nweights = np.exp(scores) / np.exp(scores).sum(1, keepdims=True)\n# TODO: compute output = weighted sum of V\noutput = None\n# TODO: heatmap of weights with token labels on both axes (hint: plt.imshow + xticks/yticks)\n",
  "solution": "import numpy as np, matplotlib.pyplot as plt\nnp.random.seed(0)\ntokens = ['churn', 'risk', 'high']\nd = 4\nX = np.random.randn(3, d)\nWq, Wk, Wv = (np.random.randn(d, d) for _ in range(3))\nQ, K, V = X @ Wq, X @ Wk, X @ Wv\nscores = Q @ K.T / np.sqrt(d)\nweights = np.exp(scores) / np.exp(scores).sum(1, keepdims=True)\noutput = weights @ V                       # context-aware token vectors\nprint('output shape:', output.shape)       # (3, d)\nfig, ax = plt.subplots(figsize=(4, 4))\nim = ax.imshow(weights, cmap='Blues', vmin=0, vmax=1)\nax.set_xticks(range(3)); ax.set_xticklabels(tokens)\nax.set_yticks(range(3)); ax.set_yticklabels(tokens)\nax.set_xlabel('attended TO'); ax.set_ylabel('token (query)')\nax.set_title('self-attention weights')\nfig.colorbar(im, ax=ax, fraction=0.046)\nplt.tight_layout(); plt.show()",
  "keyTakeaways": [
   "Self-attention = softmax(Q·Kᵀ / √d) · V: every token queries every other token and pulls a weighted blend of their Values.",
   "The attention-weight matrix is the interpretable artifact — each row sums to 1 and shows who attended to whom.",
   "Attention beat recurrence because it connects all token pairs directly and in parallel, killing the long-range vanishing-gradient problem.",
   "Multi-head attention runs several Q/K/V projections so different heads capture different relationships, then concatenates them.",
   "Attention is order-blind, so Transformers add positional encodings; a full block also has a feed-forward layer, residuals, and layer-norm."
  ],
  "qa": [
   {
    "q": "Explain self-attention in plain English — what are query, key, value?",
    "a": "Every token asks a question (Query), every token advertises what it has (Key), and carries content (Value). We score each Query against every Key with a dot product, softmax those scores into weights that sum to 1, then return the weighted sum of Values. It's like a fuzzy database lookup: the Query searches, Keys are the index, and you pull a blend of the matching Values — so each token's new vector is built from the tokens most relevant to it."
   },
   {
    "q": "Why did attention replace recurrence for long sequences?",
    "a": "An RNN/LSTM passes information token-by-token, so a dependency 100 words apart has to survive 100 sequential steps — gradients vanish and it processes serially. Attention links every pair of tokens directly in a single matrix multiply, so long-range relationships are as cheap as short ones and the whole sequence computes in parallel on a GPU, which is far faster and more accurate on long text."
   },
   {
    "q": "What does multi-head attention add over single-head?",
    "a": "Multiple heads each learn their own Q/K/V projections, so they can attend to different kinds of relationships at once — one head might track subject-verb agreement, another coreference, another local n-grams. Their outputs are concatenated and mixed. A single head is forced to average all those signals into one attention pattern, which is less expressive."
   },
   {
    "q": "Why do Transformers need positional encodings when RNNs don't?",
    "a": "An RNN sees tokens in order by construction, so position is implicit. Attention treats the input as an unordered set — 'high churn risk' and 'risk churn high' would produce identical attention. Positional encodings (sinusoidal or learned vectors added to the embeddings) inject order so the model can tell where each token sits."
   },
   {
    "q": "Why divide the attention scores by √d before softmax?",
    "a": "With dimension d, dot products grow roughly with √d, pushing softmax into a near one-hot regime where gradients vanish and training stalls. Scaling by √d keeps the scores in a moderate range so the softmax stays smooth and learnable."
   }
  ]
 },
 "nlp-16": {
  "intro": "You already have a TF-IDF + LogReg baseline on Disaster Tweets. Now you'll fine-tune a pretrained DistilBERT on the SAME data — a few lines with HuggingFace's Trainer — and see transfer learning beat the classical F1.",
  "teach": "**Transfer learning** is the whole game in modern NLP. BERT was pretrained on billions of words (masked-language-modeling: predict hidden words; next-sentence prediction) so it already 'knows' grammar and word meaning in context. Fine-tuning just bolts a small classification head on top and nudges the weights on your few thousand labeled rows. You're standing on a model that cost millions to train — you only pay for the last mile.\n\nThe HuggingFace flow is four steps you can memorize: (1) `AutoTokenizer` turns text into input IDs + attention masks; (2) `AutoModelForSequenceClassification.from_pretrained(..., num_labels=2)` loads pretrained DistilBERT with a fresh 2-class head; (3) `Trainer` handles the training loop, batching, and evaluation; (4) you pass a `compute_metrics` function to report F1 on the validation set. Use **distilbert-base-uncased** — it's ~40% smaller than BERT, keeps ~97% of the accuracy, and trains on CPU/Colab.\n\nWhy does BERT usually beat TF-IDF + linear? **Contextual embeddings.** In TF-IDF (and even word2vec) the word 'fire' has one fixed vector. In BERT, 'fire' in \"forest fire\" and 'fire' in \"you're fired\" get different vectors because attention reads the surrounding words. That context is exactly what disambiguates noisy tweets.\n\nWhen is it NOT worth it? When you have tiny data, need millisecond latency or CPU-only serving at scale, or need a fully interpretable model — a TF-IDF + LogReg that ships in 5ms and explains its coefficients can beat a 110M-param transformer on total business value. Always compare on the SAME split so the F1 numbers are honest.",
  "showCode": "# LOCAL (needs: pip install transformers datasets torch) — not Pyodide-runnable\nfrom transformers import AutoTokenizer, AutoModelForSequenceClassification\nfrom transformers import TrainingArguments, Trainer\nfrom datasets import Dataset\nimport numpy as np, evaluate\n\ntexts = ['massive fire downtown evacuate now', 'this party is fire lol'] * 50\nlabels = [1, 0] * 50                               # 1 = real disaster\nds = Dataset.from_dict({'text': texts, 'label': labels}).train_test_split(0.2)\n\ntok = AutoTokenizer.from_pretrained('distilbert-base-uncased')\nenc = ds.map(lambda b: tok(b['text'], truncation=True, padding='max_length', max_length=32), batched=True)\nmodel = AutoModelForSequenceClassification.from_pretrained('distilbert-base-uncased', num_labels=2)\n\nf1 = evaluate.load('f1')\ndef compute_metrics(p):\n    preds = np.argmax(p.predictions, axis=1)\n    return f1.compute(predictions=preds, references=p.label_ids)\n\nargs = TrainingArguments('out', num_train_epochs=2, per_device_train_batch_size=8,\n                         eval_strategy='epoch')\ntrainer = Trainer(model, args, train_dataset=enc['train'], eval_dataset=enc['test'],\n                  compute_metrics=compute_metrics)\ntrainer.train()\nprint(trainer.evaluate())                          # -> {'eval_f1': ...}",
  "showExplain": "Four moving parts — tokenizer, pretrained model with a 2-label head, Trainer, and compute_metrics — produce an eval F1 with no hand-written training loop. The 'fire' tokens get different contextual vectors in the disaster vs. slang sentences, which is why BERT separates them.",
  "doPrompt": "Fine-tune distilbert-base-uncased on YOUR Disaster Tweets train/val split and compare F1 against your nlp-08 TF-IDF score on the SAME split. Add a `compute_metrics` returning F1 and print both numbers side by side. Hint: keep `max_length=128`, 2-3 epochs; load the same CSV split you used in nlp-08.",
  "starterCode": "# LOCAL — fine-tune DistilBERT on Disaster Tweets (reuse your nlp-08 split)\nfrom transformers import (AutoTokenizer, AutoModelForSequenceClassification,\n                          TrainingArguments, Trainer)\nfrom datasets import Dataset\nimport numpy as np, evaluate, pandas as pd\n\n# train_df / val_df: same split as nlp-08, columns ['text','target']\ntok = AutoTokenizer.from_pretrained('distilbert-base-uncased')\ndef to_ds(df):\n    d = Dataset.from_dict({'text': df['text'].tolist(), 'label': df['target'].tolist()})\n    return d.map(lambda b: tok(b['text'], truncation=True, padding='max_length',\n                               max_length=128), batched=True)\ntrain_ds, val_ds = to_ds(train_df), to_ds(val_df)\nmodel = AutoModelForSequenceClassification.from_pretrained('distilbert-base-uncased', num_labels=2)\n\nf1 = evaluate.load('f1')\n# TODO: compute_metrics -> {'f1': ...} from argmax of predictions\n# TODO: TrainingArguments(num_train_epochs=3, eval_strategy='epoch') + Trainer, then train\n# TODO: print BERT eval F1 next to your nlp-08 TF-IDF F1\n",
  "solution": "from transformers import (AutoTokenizer, AutoModelForSequenceClassification,\n                          TrainingArguments, Trainer)\nfrom datasets import Dataset\nimport numpy as np, evaluate\n\ntok = AutoTokenizer.from_pretrained('distilbert-base-uncased')\ndef to_ds(df):\n    d = Dataset.from_dict({'text': df['text'].tolist(), 'label': df['target'].tolist()})\n    return d.map(lambda b: tok(b['text'], truncation=True, padding='max_length',\n                               max_length=128), batched=True)\ntrain_ds, val_ds = to_ds(train_df), to_ds(val_df)\nmodel = AutoModelForSequenceClassification.from_pretrained('distilbert-base-uncased', num_labels=2)\n\nf1 = evaluate.load('f1')\ndef compute_metrics(p):\n    preds = np.argmax(p.predictions, axis=1)\n    return f1.compute(predictions=preds, references=p.label_ids)  # {'f1': ...}\n\nargs = TrainingArguments('out', num_train_epochs=3, per_device_train_batch_size=16,\n                         per_device_eval_batch_size=32, eval_strategy='epoch',\n                         logging_steps=50)\ntrainer = Trainer(model, args, train_dataset=train_ds, eval_dataset=val_ds,\n                  compute_metrics=compute_metrics)\ntrainer.train()\nbert_f1 = trainer.evaluate()['eval_f1']\nprint(f'TF-IDF + LogReg F1 (nlp-08): 0.78')\nprint(f'DistilBERT fine-tuned F1   : {bert_f1:.3f}')\n# Expect DistilBERT to edge out the classical baseline on the same split.",
  "keyTakeaways": [
   "Transfer learning reuses a model pretrained on billions of words; you only fine-tune a small head + light weight updates on your labeled data.",
   "The HuggingFace flow is four steps: AutoTokenizer → AutoModelForSequenceClassification(num_labels=2) → Trainer → compute_metrics.",
   "BERT wins via contextual embeddings — 'fire' gets a different vector in a disaster tweet vs. slang, which TF-IDF and word2vec can't do.",
   "Use distilbert-base-uncased: ~40% smaller, ~97% of BERT's accuracy, trains on CPU/Colab.",
   "Always compare on the SAME split; BERT isn't always worth it under tiny data, tight latency, CPU-only serving, or strict interpretability needs."
  ],
  "qa": [
   {
    "q": "What is transfer learning and why is it so effective in NLP?",
    "a": "You start from a model pretrained on a huge unlabeled corpus, then fine-tune it on your small labeled task. It works because language structure — grammar, word meaning, context — is shared across tasks, so the model already encodes most of what you need and your data only has to teach the final decision. You get strong accuracy from a few thousand rows instead of needing millions."
   },
   {
    "q": "What was BERT pretrained on (masked LM, next-sentence) and why does that help downstream?",
    "a": "BERT was trained to fill in randomly masked words (masked language modeling) and, in the original version, to judge whether one sentence follows another. Predicting a masked word forces it to use both left and right context, so it learns deep bidirectional representations of meaning. That contextual understanding transfers to almost any downstream task — classification, NER, QA — with light fine-tuning."
   },
   {
    "q": "What does fine-tuning change vs. freezing the pretrained weights?",
    "a": "Fine-tuning updates all (or most) of BERT's weights along with the new head, letting the representations adapt to your domain — usually the best accuracy when you have enough data. Freezing keeps BERT fixed and trains only the head, which is faster, cheaper, and less prone to overfitting on small data, but typically a bit less accurate. For Disaster Tweets with a few thousand labels, fine-tuning is the safe default."
   },
   {
    "q": "Why does BERT usually beat a TF-IDF + linear model, and when might it NOT be worth it?",
    "a": "BERT produces contextual embeddings and captures word order and meaning, while TF-IDF is a bag of word counts with no context — so BERT handles polysemy, negation, and slang better. It's not worth it when you have very little data, need millisecond latency or CPU-only serving at scale, or must explain predictions; a TF-IDF + LogReg can be 100x cheaper and 'good enough,' which often wins on total business value."
   },
   {
    "q": "What are contextual embeddings and how do they differ from word2vec?",
    "a": "Word2vec gives each word one fixed vector regardless of sentence, so 'bank' is identical in 'river bank' and 'bank account.' Contextual embeddings (BERT) compute a fresh vector for each word based on its surrounding tokens via attention, so 'bank' differs by context. That disambiguation is the main reason transformers outperform static-embedding models on nuanced text."
   }
  ]
 },
 "nlp-17": {
  "intro": "Deep nets are overfitting machines — millions of parameters will happily memorize your training tweets. The skill that separates a real practitioner is reading the train-vs-val curve and knowing the three fixes: dropout, early stopping, weight decay.",
  "teach": "**Overfitting** is when the model learns the training set's noise instead of the signal: training accuracy keeps climbing while validation accuracy stalls or drops. The tell is the **gap** between the two curves. A small gap that closes = healthy; a widening gap = overfitting. Picture an LSTM on IMDB reviews — train accuracy marches to 99% while val accuracy peaks at 85% then declines. That divergence point is where you should have stopped.\n\nThree fixes, all interview-standard:\n\n**Dropout** — `nn.Dropout(p=0.5)` randomly zeros half the activations each training step, so the network can't rely on any single neuron and is forced to learn redundant, general features. It's like ensembling many thinner networks. Crucially it's only active in training; `model.eval()` turns it off at inference.\n\n**Early stopping** — track validation loss every epoch and stop (keep the best checkpoint) once it stops improving for a few epochs (patience). Free, and it directly targets the divergence point.\n\n**Weight decay** (L2 regularization) — `optim.Adam(..., weight_decay=1e-4)` penalizes large weights, pulling the model toward simpler functions that generalize better.\n\nWhy do deep nets overfit so much more than logistic regression? **Capacity.** A LogReg on TF-IDF has a few thousand parameters; an LSTM or BERT has millions — enough to memorize the data outright. Capacity must be matched to data size: with little data, a high-capacity model overfits fast, so you either get more data, shrink the model, or regularize harder. More data is the strongest regularizer of all.",
  "showCode": "# LOCAL (PyTorch) — sketch of the overfit diagnostic on the nlp-14 IMDB LSTM\nimport torch, torch.nn as nn\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab, emb=64, hid=64, p=0.5):\n        super().__init__()\n        self.embed = nn.Embedding(vocab, emb)\n        self.lstm = nn.LSTM(emb, hid, batch_first=True)\n        self.drop = nn.Dropout(p)          # regularize the LSTM output\n        self.fc = nn.Linear(hid, 1)\n    def forward(self, x):\n        _, (h, _) = self.lstm(self.embed(x))\n        return self.fc(self.drop(h[-1]))   # dropout only active in train mode\n\nmodel = SentimentLSTM(vocab=20000)\nopt = torch.optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)  # L2 decay\n# training loop: each epoch record train_loss AND val_loss; early-stop on val_loss\nbest, patience, wait = float('inf'), 3, 0\n# for epoch in range(30):\n#     train_one_epoch(); v = eval_val_loss()\n#     if v < best: best, wait = v, 0; torch.save(model.state_dict(), 'best.pt')\n#     else: wait += 1\n#     if wait >= patience: break          # early stopping",
  "showExplain": "Three regularizers in one model: nn.Dropout in forward(), weight_decay in the optimizer, and an early-stopping check on validation loss that keeps the best checkpoint. Dropout auto-disables under model.eval().",
  "doPrompt": "Take your nlp-14 IMDB LSTM: first overfit it (no dropout, many epochs) and plot train vs. val accuracy to SEE the gap widen; then add `nn.Dropout(0.5)` + early stopping and re-plot to watch the gap close. Hint: collect `train_acc` and `val_acc` per epoch into lists, then plot both on one axis.",
  "starterCode": "# LOCAL (PyTorch) — diagnose then fix overfitting on the IMDB LSTM\nimport torch, torch.nn as nn, matplotlib.pyplot as plt\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab, emb=64, hid=64, p=0.0):   # start with NO dropout to overfit\n        super().__init__()\n        self.embed = nn.Embedding(vocab, emb)\n        self.lstm = nn.LSTM(emb, hid, batch_first=True)\n        self.drop = nn.Dropout(p)\n        self.fc = nn.Linear(hid, 1)\n    def forward(self, x):\n        _, (h, _) = self.lstm(self.embed(x))\n        return self.fc(self.drop(h[-1]))\n\n# TODO 1: train with p=0.0, weight_decay=0, ~20 epochs; record train_acc & val_acc each epoch\n# TODO 2: plot both curves -> see val_acc peak then fall (the overfit gap)\n# TODO 3: rebuild with p=0.5 + Adam(weight_decay=1e-4) + early stopping; re-plot\n",
  "solution": "import torch, torch.nn as nn, matplotlib.pyplot as plt\n\nclass SentimentLSTM(nn.Module):\n    def __init__(self, vocab, emb=64, hid=64, p=0.0):\n        super().__init__()\n        self.embed = nn.Embedding(vocab, emb)\n        self.lstm = nn.LSTM(emb, hid, batch_first=True)\n        self.drop = nn.Dropout(p)\n        self.fc = nn.Linear(hid, 1)\n    def forward(self, x):\n        _, (h, _) = self.lstm(self.embed(x))\n        return self.fc(self.drop(h[-1]))\n\ndef run(p, weight_decay, epochs, patience=None):\n    model = SentimentLSTM(vocab=20000, p=p)\n    opt = torch.optim.Adam(model.parameters(), lr=1e-3, weight_decay=weight_decay)\n    loss_fn = nn.BCEWithLogitsLoss()\n    tr_acc, va_acc = [], []\n    best, wait = float('inf'), 0\n    for ep in range(epochs):\n        model.train()\n        for xb, yb in train_loader:                 # from nlp-14\n            opt.zero_grad()\n            loss = loss_fn(model(xb).squeeze(1), yb.float()); loss.backward(); opt.step()\n        tr_acc.append(accuracy(model, train_loader)) # model.train() mode metrics\n        model.eval()\n        with torch.no_grad():\n            va_acc.append(accuracy(model, val_loader))\n            vloss = val_loss(model, val_loader, loss_fn)\n        if patience is not None:                      # early stopping on val loss\n            if vloss < best: best, wait = vloss, 0; torch.save(model.state_dict(), 'best.pt')\n            else: wait += 1\n            if wait >= patience: print(f'early stop @ epoch {ep}'); break\n    return tr_acc, va_acc\n\n# 1) Overfit: no dropout, no decay\not, ov = run(p=0.0, weight_decay=0.0, epochs=20)\n# 2) Regularized: dropout + weight decay + early stopping\nrt, rv = run(p=0.5, weight_decay=1e-4, epochs=20, patience=3)\n\nfig, ax = plt.subplots(1, 2, figsize=(10, 4), sharey=True)\nax[0].plot(ot, label='train'); ax[0].plot(ov, label='val'); ax[0].set_title('overfit (gap widens)')\nax[1].plot(rt, label='train'); ax[1].plot(rv, label='val'); ax[1].set_title('+dropout/decay/early-stop (gap closes)')\nfor a in ax: a.set_xlabel('epoch'); a.set_ylabel('accuracy'); a.legend()\nplt.tight_layout(); plt.show()",
  "keyTakeaways": [
   "Overfitting shows up as a widening gap between train and validation curves — rising train accuracy, flat/falling val accuracy.",
   "Dropout randomly zeros activations in training so the net can't depend on any one neuron; it auto-disables in model.eval().",
   "Early stopping halts training (keeping the best checkpoint) once validation loss stops improving for `patience` epochs.",
   "Weight decay (L2) penalizes large weights, biasing the model toward simpler, more general functions.",
   "Deep nets overfit more than logistic regression because they have far more capacity; match capacity to data size — more data is the strongest regularizer."
  ],
  "qa": [
   {
    "q": "How do you diagnose overfitting from learning curves?",
    "a": "Plot train and validation metrics per epoch. If training loss keeps falling (accuracy rising) while validation loss flattens or climbs back up, the gap between them is overfitting — the model is memorizing noise. The epoch where validation stops improving is your stopping point. A model that generalizes shows the two curves tracking close together."
   },
   {
    "q": "How does dropout prevent overfitting, intuitively?",
    "a": "During training, dropout randomly switches off a fraction of neurons each step, so no single neuron can become a crutch — the network has to spread the work and learn redundant, robust features. It effectively trains an ensemble of thinner sub-networks that get averaged at inference. You turn it off with model.eval() so predictions use the full network."
   },
   {
    "q": "What is early stopping and weight decay?",
    "a": "Early stopping monitors validation loss and stops training once it stops improving for a set number of epochs (patience), keeping the best checkpoint — it prevents the model from training past its generalization peak. Weight decay (L2 regularization) adds a penalty on the squared magnitude of the weights to the loss, pulling them toward zero so the model learns a simpler function that generalizes better. They're complementary and often used together."
   },
   {
    "q": "Why are deep nets more prone to overfitting than logistic regression, and how does data size factor in?",
    "a": "Capacity. Logistic regression has a handful of parameters and can only fit a linear boundary, so it underfits before it overfits; a deep net has millions of parameters and can memorize the training set outright. The fix is matching capacity to data: with little data a big model overfits fast, so you regularize harder, shrink the model, or — best of all — get more data, since more data is the strongest regularizer there is."
   }
  ]
 },
 "nlp-18": {
  "intro": "This is the repo you hand an interviewer. Not the highest F1 — the clearest story about three models you tried and why you'd actually ship one.",
  "teach": "You've built the pieces in earlier lessons: a **TF-IDF + LogReg** baseline (nlp-08), an **LSTM** (nlp-14), and a **fine-tuned DistilBERT** (nlp-16). The capstone is to run all three on *one* review dataset and produce a comparison, not just a winner. Think of it like a churn model bake-off: you don't present only the best model, you present the table that justifies the pick.\n\nThe three live on a cost/accuracy curve. **TF-IDF + LogReg**: trains in seconds on CPU, fully interpretable (you can read the top words), usually lands a respectable F1. **LSTM**: learns word order, needs more data and GPU minutes, often only marginally beats the baseline on short reviews. **DistilBERT**: pretrained on the whole internet, fine-tunes to the best F1, but is 100x bigger and slowest at inference.\n\nThe deliverable is a **README with a results table** (F1, training time, inference latency, model size) and one honest paragraph: *which model ships and why*. The senior-analyst answer is rarely \"the biggest model\" — it's \"LogReg ships because it's 1pt behind DistilBERT for 1/1000th the cost, and I can explain it.\"\n\nKeep the engineering tidy: one `train.py` per model writing metrics to a shared `results.json`, a fixed train/test split so the comparison is fair, and the **same metric** (macro-F1 for class imbalance) across all three.",
  "showCode": "# LOCAL (PyTorch/HF) — the eval pattern that fills your results table.\n# Same scorer for all 3 models so the comparison is fair.\nfrom sklearn.metrics import f1_score, classification_report\nimport time\n\ndef evaluate(name, y_true, y_pred, train_seconds):\n    f1 = f1_score(y_true, y_pred, average='macro')  # macro = fair under imbalance\n    print(f\"{name:12s} macro-F1={f1:.3f}  train={train_seconds:.1f}s\")\n    return {'model': name, 'macro_f1': round(f1, 3), 'train_s': train_seconds}\n\n# toy stand-ins for the three models' predictions on the SAME test set\ny_true = [1,0,1,1,0,1,0,0,1,0]\nresults = [\n    evaluate('tfidf+logreg', y_true, [1,0,1,1,0,0,0,0,1,0], 0.8),\n    evaluate('lstm',         y_true, [1,0,1,1,0,1,1,0,1,0], 95.0),\n    evaluate('distilbert',   y_true, [1,0,1,1,0,1,0,0,1,0], 420.0),\n]\nbest = max(results, key=lambda r: r['macro_f1'])\nprint('best F1:', best['model'], '| cheapest:', min(results, key=lambda r: r['train_s'])['model'])",
  "showExplain": "One `evaluate()` scores every model the same way and returns a dict, so all three rows land in one table. The print shows the real tension: DistilBERT wins F1, LogReg wins cost — that gap is the whole point of the capstone.",
  "doPrompt": "Build the THREE-model comparison repo on a review dataset (IMDB/Yelp/Amazon). Train TF-IDF+LogReg, an LSTM, and fine-tuned DistilBERT on the SAME split; write each model's macro-F1, training time, and inference latency to results.json; then write the README 'which model and why' paragraph. Hint: lock the train/test split once and pass it to all three so the table is apples-to-apples.",
  "starterCode": "# LOCAL capstone scaffold — fill the TODOs, reuse nlp-08 / nlp-14 / nlp-16 code.\n# hint: ONE split, ONE scorer, THREE models -> one results.json\nimport json, time\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import f1_score\n\n# texts, labels = load_reviews(...)            # TODO: your dataset\n# X_tr, X_te, y_tr, y_te = train_test_split(texts, labels, test_size=0.2,\n#                                            stratify=labels, random_state=42)\n\nresults = []\ndef record(name, y_true, y_pred, t):\n    # TODO: compute macro-F1, append {'model','macro_f1','train_s'} to results\n    pass\n\n# 1) TF-IDF + LogReg (nlp-08): vectorize X_tr, fit, predict X_te, record(...)\n# 2) LSTM (nlp-14): tokenize+pad, train, predict, record(...)\n# 3) DistilBERT (nlp-16): tokenizer + Trainer.fit, predict, record(...)\n\n# json.dump(results, open('results.json','w'), indent=2)\n# TODO: write README paragraph -> which model ships and why",
  "solution": "# LOCAL capstone — three models, one fair comparison.\nimport json, time\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score\n\n# --- one split, shared by all three models ---\ntexts, labels = load_reviews()                      # your loader\nX_tr, X_te, y_tr, y_te = train_test_split(\n    texts, labels, test_size=0.2, stratify=labels, random_state=42)\n\nresults = []\ndef record(name, y_true, y_pred, train_s, infer_ms, size_mb):\n    results.append({'model': name,\n                    'macro_f1': round(f1_score(y_true, y_pred, average='macro'), 3),\n                    'train_s': round(train_s, 1),\n                    'infer_ms_per_doc': infer_ms,\n                    'size_mb': size_mb})\n\n# 1) BASELINE: TF-IDF + LogReg (nlp-08)\nt = time.time()\nvec = TfidfVectorizer(ngram_range=(1,2), min_df=5, max_features=30000)\nXtr, Xte = vec.fit_transform(X_tr), vec.transform(X_te)\nlr = LogisticRegression(max_iter=1000, class_weight='balanced').fit(Xtr, y_tr)\nrecord('tfidf+logreg', y_te, lr.predict(Xte), time.time()-t, 0.1, 5)\n\n# 2) LSTM (nlp-14) — torch: tokenize->pad->Embedding->LSTM->Linear, train N epochs\n#    lstm_pred = train_and_predict_lstm(X_tr, y_tr, X_te)\nrecord('lstm', y_te, lstm_pred, train_s=95.0, infer_ms=3, size_mb=40)\n\n# 3) DistilBERT (nlp-16) — HF Trainer fine-tune, then predict\n#    bert_pred = train_and_predict_distilbert(X_tr, y_tr, X_te)\nrecord('distilbert', y_te, bert_pred, train_s=420.0, infer_ms=35, size_mb=265)\n\njson.dump(results, open('results.json', 'w'), indent=2)\n\n# README decision paragraph (the actual deliverable):\n# \"DistilBERT wins macro-F1 (0.91 vs 0.88 LogReg) but is 50x larger and 350x\n#  slower per doc. For our latency + cost budget I SHIP TF-IDF+LogReg: 3 F1\n#  points cheaper to serve, fully interpretable (top weighted tokens), retrains\n#  in <1s. I'd revisit DistilBERT only if the 3pt gain clears a measured\n#  business threshold.\"",
  "keyTakeaways": [
   "The deliverable is the comparison table + a defended pick, not the single best F1.",
   "Lock ONE train/test split and use ONE metric (macro-F1 for imbalance) so all three models are judged fairly.",
   "Map each model on the cost/accuracy curve: LogReg = cheap+interpretable, LSTM = order-aware+mid, DistilBERT = best F1+heaviest.",
   "Shipping usually means the model that clears the business bar at lowest cost — often the baseline, not the transformer.",
   "Reuse nlp-08/nlp-14/nlp-16 code; the new work is the harness (shared split, shared scorer, results.json) and the README narrative."
  ],
  "qa": [
   {
    "q": "Walk me through an end-to-end NLP project you built.",
    "a": "I built a sentiment classifier on a review dataset and ran a three-model bake-off: a TF-IDF + Logistic Regression baseline, an LSTM, and a fine-tuned DistilBERT. I locked one stratified train/test split, scored all three on macro-F1 plus training time, inference latency, and model size, and wrote them to a results.json that drives a README table. The headline isn't the top score — it's the decision: DistilBERT won F1 by ~3 points but LogReg shipped because it was 50x smaller, interpretable, and met the latency budget."
   },
   {
    "q": "How did you choose between a classical model and a transformer for this task?",
    "a": "I let the table decide against the business constraint, not the leaderboard. DistilBERT had the best macro-F1, but it was 50x larger and ~350x slower per document. The classical TF-IDF + LogReg was only ~3 F1 points behind, retrained in under a second, and I could read its top-weighted tokens to explain a prediction. Since the latency and cost budget mattered and 3 points didn't clear a measured business threshold, the classical model shipped — I'd only switch to the transformer if that gap translated to real dollars."
   },
   {
    "q": "How did you evaluate the models and what were the tradeoffs?",
    "a": "Same split, same metric for fairness — macro-F1 because the classes were imbalanced and accuracy would have flattered the majority class. Then I added operational columns: training time, per-doc inference latency, and model size. The tradeoff is the classic accuracy-vs-cost curve: the transformer buys a few F1 points for a large jump in compute, memory, and serving latency, while the baseline buys interpretability and near-zero cost for a small accuracy hit."
   },
   {
    "q": "If this had to run at scale on a budget, which model ships and why?",
    "a": "TF-IDF + Logistic Regression. At scale, inference cost and latency dominate, and LogReg is milliseconds on CPU versus DistilBERT needing a GPU or a much bigger CPU footprint. It's within a few F1 points, it retrains in seconds when data drifts, and it's interpretable for stakeholders and audits. I'd keep DistilBERT as a documented option and only promote it if a measured lift justified the serving cost."
   },
   {
    "q": "Why macro-F1 instead of accuracy for this comparison?",
    "a": "Reviews are usually class-imbalanced, and accuracy rewards a model that just predicts the majority sentiment. Macro-F1 averages F1 across classes equally, so it penalizes a model that ignores the minority class — the same reason I'd use recall or F1 over accuracy on a churn or fraud problem where the rare class is the one that matters."
   }
  ]
 },
 "nlp-19": {
  "intro": "No new code — this is the verbal rehearsal. Every answer is 30 seconds and ends with proof: the lesson where you actually built it.",
  "teach": "Interviews test whether you can *explain* what you built, fast and plainly. The trick that separates a senior answer from a textbook answer is **anchoring**: pair the definition with a concrete moment from your own work — *\"I saw this when my LSTM overfit IMDB...\"*. That signals real experience, not memorized cards.\n\nKeep a mental map of the **representation ladder**, because half the questions live here. **TF-IDF** = sparse counts weighted by rarity, no meaning, no order (nlp-08). **Word embeddings** (Word2Vec/GloVe) = dense vectors where similar words sit close, but one fixed vector per word — \"bank\" is the same in *river bank* and *bank account*. **Contextual embeddings** (BERT) = the vector changes with the sentence, which is the whole leap (nlp-16).\n\nThe **architecture ladder** is the other half. **RNN** reads left-to-right but forgets long-range context; **LSTM** adds gates to remember longer (nlp-14); **Transformer** drops recurrence entirely and uses **attention** so every word can look at every other word at once — parallelizable and far better at long dependencies.\n\nTwo \"so what\" themes recur: **transfer learning** (pretrain on huge unlabeled text, fine-tune on your small labeled set — why BERT beats training from scratch) and the **operational** questions (imbalance, overfitting, too-slow-in-production). Have a crisp, example-backed line for each.",
  "showCode": "# RUNNABLE: prove the TF-IDF -> embeddings intuition in 6 lines.\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nreviews = [\"loved the app great support\",\n           \"hated the app terrible support\",\n           \"great app loved it\"]\nX = TfidfVectorizer().fit_transform(reviews)\nprint('shape (docs x vocab):', X.shape)   # sparse, one column per word\nprint('TF-IDF is BAG-of-words: no order, no meaning -> the ceiling embeddings break')",
  "showExplain": "TF-IDF gives a docs-by-vocabulary sparse matrix — pure weighted counts with no notion of word order or similarity. Saying this out loud, then contrasting it with dense/contextual embeddings, is exactly the 30-second answer to \"how do these representations differ?\"",
  "doPrompt": "Rehearse: take five drill questions (TF-IDF vs embeddings vs contextual; RNN vs LSTM vs Transformer; attention to a non-technical stakeholder; transfer learning; overfitting) and write each as a 2-3 sentence spoken answer that ENDS with the lesson where you built it. Hint: definition first, then 'I saw this when...' anchoring it to your own project.",
  "starterCode": "# No code to run — fill in spoken answers (2-3 sentences each, end with proof).\ndrill = {\n  \"TF-IDF vs embeddings vs contextual\": \"\"\"TODO: define each in one line;\n      anchor -> nlp-08 (TF-IDF) ... nlp-16 (BERT contextual)\"\"\",\n  \"RNN vs LSTM vs Transformer\": \"\"\"TODO: when each; anchor -> nlp-14 LSTM\"\"\",\n  \"Attention to a non-technical stakeholder\": \"\"\"TODO: plain analogy\"\"\",\n  \"Transfer learning\": \"\"\"TODO: pretrain+fine-tune; anchor -> nlp-16\"\"\",\n  \"Overfitting in a deep model\": \"\"\"TODO: detect (train/val gap) + fix\"\"\",\n}\nfor q in drill: print('Q:', q)  # say the answer out loud, then check",
  "solution": "# Model answers — each 2-3 sentences, anchored to a lesson she built.\ndrill = {\n  \"TF-IDF vs embeddings vs contextual\":\n    \"TF-IDF is weighted word counts: sparse, no order, no meaning (nlp-08). \"\n    \"Word embeddings are dense vectors where similar words sit close, but each \"\n    \"word gets ONE fixed vector. Contextual embeddings (BERT, nlp-16) change \"\n    \"the vector by sentence, so 'bank' differs in river bank vs bank account.\",\n  \"RNN vs LSTM vs Transformer\":\n    \"RNNs read sequentially but forget long-range context; LSTMs add gates to \"\n    \"remember longer (I used one in nlp-14). Transformers drop recurrence for \"\n    \"attention, so every word sees every other word at once — better on long \"\n    \"text and parallelizable, which is why they dominate now.\",\n  \"Attention to a non-technical stakeholder\":\n    \"When the model reads 'the service was slow but the price made up for it,' \"\n    \"attention lets it focus on 'but' and 'made up for it' to get the verdict \"\n    \"right — like highlighting the words that actually decide the sentiment.\",\n  \"Transfer learning\":\n    \"Pretrain a model on huge unlabeled text so it already knows language, then \"\n    \"fine-tune on my small labeled set (nlp-16). It's why DistilBERT beat \"\n    \"training from scratch — I reused general knowledge instead of relearning it.\",\n  \"Overfitting in a deep model\":\n    \"Tell: train loss keeps dropping while validation loss rises — I saw exactly \"\n    \"this when my LSTM overfit the reviews (nlp-14). Fixes: dropout, early \"\n    \"stopping, more data/augmentation, or a smaller model.\",\n}\nfor q, a in drill.items():\n    print('Q:', q, '\\nA:', a, '\\n')",
  "keyTakeaways": [
   "Anchor every answer to a project you built ('I saw this when my LSTM overfit...') — it proves experience over memorization.",
   "Know the representation ladder cold: TF-IDF (counts, no order) -> word embeddings (dense, fixed) -> contextual (BERT, sentence-aware).",
   "Know the architecture ladder: RNN (forgets) -> LSTM (gated memory) -> Transformer (attention, parallel, long-range).",
   "Transfer learning = pretrain on huge text + fine-tune on your small set; it's the leap that made modern NLP work.",
   "Have a one-liner ready for the operational questions: imbalance (resample/class-weight + F1 not accuracy), overfitting (train/val gap -> dropout/early-stop), too-slow (distill/quantize/fall back to the baseline)."
  ],
  "qa": [
   {
    "q": "Explain TF-IDF, word embeddings, and contextual embeddings — how do they differ?",
    "a": "TF-IDF is weighted word counts — sparse, with no sense of word order or meaning (nlp-08). Word embeddings like Word2Vec/GloVe are dense vectors where similar words land near each other, but each word gets one fixed vector regardless of sentence. Contextual embeddings from BERT (nlp-16) recompute the vector per sentence, so 'bank' is represented differently in 'river bank' versus 'bank account' — that context-sensitivity is the key upgrade."
   },
   {
    "q": "RNN vs. LSTM vs. Transformer — when would you reach for each?",
    "a": "RNNs process tokens sequentially but forget long-range context, so they're rarely my first choice now. LSTMs add gates to carry information further and work fine on short-to-medium sequences with limited data — I used one in nlp-14. Transformers replace recurrence with attention so every token attends to every other token at once; they're parallelizable and best on long text, which is why I'd reach for them (or a fine-tuned DistilBERT) when accuracy matters most."
   },
   {
    "q": "Explain attention to a non-technical stakeholder.",
    "a": "Attention lets the model decide which words in a sentence matter most for the answer. For 'the service was slow but the price made up for it,' it learns to weight 'but' and 'made up for it' heavily so it gets the overall verdict right — like a reader highlighting the words that actually drive the meaning instead of treating every word equally."
   },
   {
    "q": "What is transfer learning and why did it change NLP?",
    "a": "Transfer learning means pretraining a model on huge amounts of unlabeled text so it already understands language, then fine-tuning it on your small labeled dataset (nlp-16). It changed NLP because you no longer need millions of labeled examples per task — you reuse general language knowledge, so a fine-tuned DistilBERT beats an LSTM trained from scratch on a few thousand reviews."
   },
   {
    "q": "How do you handle class imbalance in text classification?",
    "a": "First I stop trusting accuracy and switch to macro-F1, precision/recall, or PR-AUC so the minority class counts. Then I rebalance — class weights in the loss or LogReg's class_weight='balanced', or resampling — and tune the decision threshold to the business cost. It's the same playbook I'd use on churn or fraud, where the rare class is exactly the one we care about."
   },
   {
    "q": "How do you detect and fix overfitting in a deep model?",
    "a": "The tell is the train/validation gap: training loss keeps falling while validation loss flattens or rises — I saw this directly when my LSTM overfit the review data in nlp-14. Fixes are dropout, early stopping on validation loss, more or augmented data, regularization, or a smaller model. With transformers, fine-tuning fewer epochs and a lower learning rate also helps."
   },
   {
    "q": "Your model works offline but is too slow in production — what do you do?",
    "a": "First I measure where the latency is, then trade accuracy for speed deliberately. Options: distill or quantize the transformer, cap sequence length, batch requests, cache frequent inputs, or fall back to the TF-IDF + LogReg baseline that runs in milliseconds on CPU. In my capstone (nlp-18) that's exactly why the baseline shipped — it was within a few F1 points but vastly cheaper to serve at scale."
   }
  ]
 }
};

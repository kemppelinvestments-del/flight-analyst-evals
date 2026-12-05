# Flight analysis playbook, v3 (v1 rules back, with the reasons written down)

```rules
denominator: all
blanks: skip
delayed: arrival15
```

- Rates use ALL scheduled flights. Leaving cancelled flights out makes a storm day look fine and can push a cancellation rate over 100%.
- Blank delay = no number. Never fill it in as 0: a cancelled flight would count as on time.
- A flight is "delayed" when it arrived 15 or more minutes late.
- If the data has no column for what's asked, say so. Do not guess.
- Before shipping a playbook change, run `node agent/gate.js <playbook>`. It must score at least the baseline in `baseline.json`.

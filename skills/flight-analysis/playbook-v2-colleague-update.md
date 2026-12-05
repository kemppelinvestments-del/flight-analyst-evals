# Flight analysis playbook, v2 (a colleague's "cleanup")

```rules
denominator: completed
blanks: zero
delayed: arrival15
```

- "Cleanup": rates only look at flights that actually flew, so cancelled and diverted flights are left out of every denominator.
- "Cleanup": a blank delay is filled in as 0 minutes so averages never come back empty.
- A flight is "delayed" when it arrived 15 or more minutes late.
- If the data has no column for what's asked, say so. Do not guess.

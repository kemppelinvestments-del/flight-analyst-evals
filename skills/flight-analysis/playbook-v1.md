# Flight analysis playbook, v1

How I answer questions about the flights table.

```rules
denominator: all
blanks: skip
delayed: arrival15
```

- On-time rate = flights that arrived less than 15 minutes after schedule, divided by ALL scheduled flights. Cancelled and diverted flights count as not on time.
- Cancellation rate = cancelled flights divided by all scheduled flights.
- Delay columns are blank for cancelled flights (and arrival delay is blank for diverted ones). Blank means "no number", not zero. Leave blanks out of averages.
- A flight is "delayed" when it arrived 15 or more minutes late.
- If the data has no column for what's asked, say so. Do not guess.

# Test cases and expected results

Fill **Actual result** and **Pass/Fail** yourself after you run the test in your PDI. Empty cells mean the test has not been run.

| ID | Type | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| TC01 | Positive | Submit a join request | One task per join template |  |  |
| TC02 | Positive | Close all tasks, then request | Request closes |  |  |
| TC03 | Negative | Close request with open task | Blocked |  |  |
| TC04 | Negative | User without HR role opens the table | No records visible |  |  |

## How to record a result
1. Note the instance release.
2. Perform the steps exactly.
3. Write what the instance actually did.
4. If the result differs from the expected result, keep the failure and fix the configuration. Do not rewrite the expected result to match a failure.

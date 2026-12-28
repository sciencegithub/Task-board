# API Test Results

**Project:** Task Board Application  
**Date:** 28 December 2026  
**Backend:** Node.js + Express + SQLite

## Test Case Results

| No. | Test and Input | Expected Result | Actual Result / Status |
|---|---|---|---|
| 1 | POST the same title twice | Both requests return `201 Created` with two different IDs. | Both requests returned `201 Created`. Two tasks were created with the same title and different IDs. **PASS** |

| 2 | POST a title containing only spaces (`"   "`) | Return `400 Bad Request`. No new database row should be created. | API returned `400 Bad Request`. No new task was created. **PASS** |

| 3 | PATCH task status to `Later` | Return `400 Bad Request`. Existing task should remain unchanged. | API returned `400 Bad Request`. The task remained unchanged. **PASS** |

| 4 | PATCH task ID `99` (unknown ID) | Return `404 Not Found`. | API returned `404 Not Found` for the unknown task ID. **PASS** |


| 5 | Restart the server, then GET `/tasks` | Previously created tasks should still be available after restarting the server. | After restarting the server, GET `/tasks` returned the previously saved tasks. **PASS** |

## Overall Test Summary

- Total test cases: 5
- Passed: 5
- Failed: 0

**Final Result: All five API test cases passed successfully.**

The tests verified duplicate-title handling, blank-title validation, invalid status validation, unknown task ID handling, and SQLite data persistence after a server restart.
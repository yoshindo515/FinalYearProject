# FootRival UI/UX prototype (about 30% of the FRs)

Run: `cd prototype && npm install && npm run seed && npm start` (http://localhost:3001). Test: `npm test`.
Demo accounts (password `password1`): player@, owner@, referee@, cameraman@ `footrival.test`.

| Screen | Screenshot (desktop / mobile) | FR covered |
|---|---|---|
| Log in | `ui/01_login_*` | FR-AUTH-02 (generic error on wrong credentials), FR-AUTH-03 (log out in header) |
| Register, role cards | `ui/02_register_*` | FR-AUTH-01 (Player, Field Owner, Referee, Cameraman) |
| Register, validation errors | `ui/03_register_errors_*` | FR-AUTH-01 (8-char password, unique email, valid date of birth) |
| Provider dashboard | `ui/04_provider_dashboard_*` | FR-SVC-01 (listing), FR-SVC-02 (price), FR-SVC-03 (time slots, overlap rejected) |
| Player search | `ui/06_search_start_*` | FR-SRCH-01 (type, location, date, time, max price) |
| Search results | `ui/07_search_results_*` | FR-SRCH-01; Book button disabled until FR-BOOK-01 |
| No result | `ui/08_search_empty_*` | FR-SRCH-01 (empty state) |

Implemented: 7 of 23 FRs. Not yet: BOOK, PAY, NOTI, OPP, REV.

# FootRival (CSF4984)

Sports match booking platform: fields, referees, cameramen and opponent matching.
Node.js + Express + EJS, layered MVC. Data is kept in a JSON file (`storage/db.json`) so it runs without MySQL; the SDD replaces the repositories layer with MySQL.

## Structure
```
footrival/
├── backend/
│   ├── config/         settings (.env loader), constants, seed script
│   ├── controllers/    read the request, call a service, send the response  (C)
│   ├── middleware/     login/role guards, view locals, 404
│   ├── repositories/   data access layer (JSON store now, MySQL later)
│   ├── routes/         URL -> controller
│   ├── services/       business rules and validation                         (M)
│   ├── tests/          automated checks
│   ├── .env            local settings (git-ignored; copy .env.example)
│   ├── package.json
│   └── server.js       app entry point
├── frontend/
│   ├── views/          EJS pages                                             (V)
│   └── public/         CSS
├── storage/            db.json is created here
├── docs/               SRS, SDD figures, use cases, UI screenshots
└── .gitignore
```

## Run
```
cd backend
npm install
npm run seed     # demo accounts, password: password1
npm start        # http://localhost:3001
npm test         # automated check
```
Demo logins (password `password1`): log in with username (`dini`, `alifutsal`, `hafizref`, `aimanlens`), email (`player@`, `owner@`, `referee@`, `cameraman@` `footrival.test`) or mobile number (`0123456789`).

## Implemented FRs (SRS, 20 FRs)
FR-01 Register (mobile or email), FR-02 Log in (username, email or mobile), FR-03 Role dashboard, FR-04 Update profile, FR-05 Listings, FR-06 Slots, FR-07 Search = 7 of 20 (35%). FR-08 Booking and FR-09 Double-booking are partial.

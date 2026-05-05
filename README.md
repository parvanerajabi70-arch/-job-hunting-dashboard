# 🎯 Job Hunting Dashboard

A Google Sheets sidebar dashboard for tracking job applications across Europe — with stats, charts, and a mood tracker built in.

Built by a UX Researcher actively job hunting. Because spreadsheets alone don't cut it.

![Dashboard Preview](preview.png)

---

## ✨ Features

- **Live stats** — total applications, waiting, rejected, response rate
- **Rejection reasons chart** — see patterns in why you're getting rejected
- **Country breakdown** — where you're applying most
- **Filterable applications list** — filter by status instantly
- **Mood tracker 💙** — log how you're feeling after rejections, interviews, or waiting. Get a supportive message every time.

---

## 🚀 Setup (5 minutes)

### Step 1 — Copy the Google Sheet template
👉 [[Click here to copy the template](https://docs.google.com/spreadsheets/d/1lcMzKJI4LwhTv-epw0Pk9-xsajdpVwlqHzLlUB1uMmg/edit?gid=0#gid=0)](#) *(add your template link here)*

The sheet has these columns:
| Company | Job Post | Position | Location | City | Salary | Situation | Reason of Rejected | Job Location | Cover letter | Recruiter Name | Date of Apply |

`Situation` column values: `Waiting`, `Rejected`, or leave empty.

### Step 2 — Open Apps Script
In your Google Sheet: `Extensions → Apps Script`

### Step 3 — Add the files
1. Replace everything in `Code.gs` with the contents of [`Code.gs`](./Code.gs)
2. Create a new HTML file named `dashboard` (click `+` → HTML → name it `dashboard`)
3. Replace everything in it with the contents of [`dashboard.html`](./dashboard.html)

### Step 4 — Save & authorize
- Press `Ctrl+S`
- Click `Run` → approve permissions when prompted

### Step 5 — Open the dashboard
Back in your Sheet: click `📊 Dashboard → نمایش داشبورد` from the top menu.

Hit **↻ بروزرسانی از شیت** to load your data. Add new rows to your sheet anytime — just refresh the sidebar.

---

## 💙 Mood Tracker

The mood tab lets you log how you're feeling throughout your job search:

| Mood | When |
|------|------|
| 😔 غمگینم | After a rejection |
| 😟 ناامیدم | While waiting |
| 🙂 امیدوارم | After sending an application |
| 🎉 خوشحالم! | Got an interview! |
| 😮‍💨 خسته‌ام | Feeling burnt out |
| 😐 خنثی | Regular day |

Each mood gives you a supportive message. You can add a note and track your history.

---

## 🛠 Tech Stack

- **Google Apps Script** — backend, reads sheet data
- **HTML/CSS/JS** — sidebar UI, no frameworks
- Pure vanilla — no dependencies, no npm, no build step

---

## 🤝 Contributing

PRs welcome! Ideas for improvement:

- [ ] Persist mood log across sessions (using `PropertiesService`)
- [ ] Add interview stage tracking
- [ ] Email/calendar integration
- [ ] Dark mode

---

## 📄 License

MIT — use it, fork it, improve it.

---

*Made with 💙 during a real job search. If this helped you, star the repo — it helps more people find it.*

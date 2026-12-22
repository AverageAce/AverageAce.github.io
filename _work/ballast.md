---
slug: "ballast"
title: "Ballast"
description: "Ballast, a personal finance app for the iPhone: five tabs that answer whether every account is covered until payday. Directed by Casey Arterburn, built with AI agents."
role: "Product direction and every design decision"
tools: "Figma, Swift and SwiftUI, Xcode, Google Sheets, Claude Code, Codex, Impeccable, Icon Composer"
folder: "ballast"
lead: "ballast/lead"
lead_cap: "Today, Plan and Accounts, with invented figures"
year: "2026"
order: 1
part_of: "interfaces"
groups:
  - name: "Five tabs and a part from the catalog"
    pics:
      - {"n": "today", "cap": "Today: am I covered until payday?", "span": "third"}
      - {"n": "plan", "cap": "Plan: each account as a land profile over $0", "span": "third"}
      - {"n": "accounts", "cap": "Accounts: cash, debt and what is not entered yet", "span": "third"}
      - {"n": "roadmap", "cap": "Roadmap: the rules, in order", "span": "third"}
      - {"n": "tax", "cap": "Tax: a planning estimate with its confidence", "span": "third"}
      - {"n": "atlas-chart", "cap": "The chart, one of 66 parts in the component catalog", "span": "third"}
  - name: "Today, top to bottom"
    pics:
      - {"n": "today-1", "cap": "The answer, then the numbers behind it", "span": "third"}
      - {"n": "today-2", "cap": "The chart to payday", "span": "third"}
      - {"n": "today-3", "cap": "What to do today", "span": "third"}
---
Ballast is a personal finance app for my iPhone. It reads one Google Sheet, the household budget, and answers three questions each morning: is every account covered until payday, what needs doing today, and which bills are coming. It never moves money. I do.

The look treats money as terrain. Each account is drawn as a land profile over a "sea level" line at $0, and its lowest point gets a surveyor's benchmark. Color always means something: an account, money below $0, or something that needs attention.

I made every product and design decision, in 24 rounds of questions. Claude Code wrote the code and built these Figma mocks from it. Codex reviews every code change, and it reviewed the mocks. All amounts, banks and payees shown here are invented.

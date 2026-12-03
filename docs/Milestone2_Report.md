# ProcurePulse — Milestone 2 project report draft

**Course:** 2026CSAE102 Technology and Sustainability  
**Team:** ProcurePulse (confirm this matches the Milestone 1 submission)  
**Members:** Shaurya Pratap Singh (S26CSEU3521); Manubolu Kushaal Reddy (S26CSEU3527)  
**Project title:** ProcurePulse: Farmer Procurement Schedule and Status Dashboard  
**Problem source:** SIH 2026 problem statement SIH26032 as listed in the course Problem Bank.

## 1. Project summary

ProcurePulse is a browser-based student prototype exploring whether a simple digital dashboard could make procurement schedule and status information easier to find. Its current demonstration concept uses two roles: an administrator posts a schedule update, and a farmer searches and filters updates. Initial records are fictional. The project does not connect to a procurement centre, official government data, or an SMS service.

## 2. Problem understanding

The course Problem Bank describes SIH26032 as a challenge concerning farmers’ uncertainty and waiting around procurement schedules and status. This project treats that as a problem area to investigate, not as proof of local prevalence. The team should validate the problem with appropriate stakeholders and credible sources before making quantitative or local claims.

## 3. Objectives and scope

- Demonstrate a farmer-facing schedule and status dashboard.
- Demonstrate an administrator workflow for adding an update.
- Make the prototype usable on a phone-sized screen as well as desktop.
- Keep demo records fictional and disclose the lack of a live data connection.
- Identify what a partner-backed pilot would need: verified data, update ownership, consent, accessibility and language review.

Out of scope for this student prototype: real farmer accounts, personal data collection, official schedule verification, procurement bookings, live SMS/WhatsApp messages, prediction, and claims of improved income or reduced waiting time.

## 4. Design and implementation

The source consists of `index.html`, `styles.css`, and `app.js`. The farmer view lists schedule cards with crop, centre, date, time and status. Search and filters narrow the displayed records. The administrator form accepts a fictional update and stores it in browser local storage. The visual confirmation is an in-app toast; it does not transmit a message. See `architecture.svg`, `workflow.svg`, and `ProcurePulse_Design_Diagrams.pdf`.

## 5. Demonstration and testing evidence

**Status:** The prototype source has been prepared. The team must open and manually exercise the app before claiming that the described interactions work. Use `Manual_Demo_Checklist.md`, then replace this paragraph with the exact steps completed, browser/device used, observations, and any issues. Attach genuine screenshots or the recorded demo. Do not claim stakeholder testing unless it occurred.

## 6. Results and limitations

No user study, field pilot, official schedule validation, or impact measurement is claimed in this draft. The current design shows a possible information flow using sample records. Local browser storage is not a shared database; records will not reach other users or devices. The prototype cannot verify that a schedule is current or correct.

## 7. Sustainability and business contribution

The project relates most directly to farmer access to agricultural procurement information and livelihoods. The BMC draft identifies possible users, partners, activities, costs and impact measures, but no revenue, adoption, partnership or impact result has been validated. See `BMC_Content.md` and `ProcurePulse_BMC.pdf`.

## 8. Team contribution plan

Suggested split, to be reviewed and agreed by both members: Shaurya Pratap Singh — coordination, research, requirements and farmer-view design; Manubolu Kushaal Reddy — prototype development, demo recording and documentation. Adjust this section to reflect actual work and keep evidence of each person’s contribution.

## 9. Next steps

1. Confirm the chosen project and team name match the submitted Milestone 1 record.
2. Review and manually exercise the prototype; capture truthful evidence and document failures.
3. Ask a faculty member and, if accessible, a farmer or centre representative for feedback; record only feedback actually received.
4. Add both actual university email addresses to the submission and project record where required.
5. Record the 90–150 second demo using `Video_Script_120s.md`.
6. Retrieve the actual Milestone 1 PDF, create a GitHub repository with the team’s approval, and confirm evaluator access.
7. Obtain current LMS/instructor guidance because the published Milestone 2 deadline has passed.

## References

1. *Technology and Sustainability Mini Project Guidelines*, Appendix A, SIH 2026 problem statement SIH26032, supplied course reference PDF.
2. Smart India Hackathon problem statements portal: <https://www.sih.gov.in/sih2026PS> (verify the current primary source before final submission).
3. United Nations Sustainable Development Goals: <https://sdgs.un.org/goals>.

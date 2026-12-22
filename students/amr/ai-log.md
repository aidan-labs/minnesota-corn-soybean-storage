# AI Log — Minnesota Corn & Soybean Storage

**Student:** Amr Mohammed  
**Project:** Minnesota Corn & Soybean Storage (MCSS)  
**Individual folder:** `students/amr/`  
**Project focus:** MAKE — Cost-Efficient Grain Storage Operations

## 1. AI Prompt and Development Log

*Note: The following includes reconstructed summaries of earlier prompts where the original wording was not retained. These are not presented as verbatim transcripts.*

### Prompt 1 — Developing the project concept

**Prompt summary:** I provided the MCSS project background and asked AI to help identify a practical supply-chain problem that a digital system could address.

**AI output:** AI suggested using agricultural production data to identify Minnesota counties with significant corn production and potential storage opportunities.

**My decision:** I accepted this direction because it connected to MCSS's grain-storage operations and provided a measurable, publicly available data source.

### Prompt 2 — Identifying a reliable data source

**Prompt summary:** I asked AI to identify public agricultural datasets that could support a Minnesota county-level corn production dashboard.

**AI output:** AI recommended USDA National Agricultural Statistics Service (NASS) county estimates.

**My decision:** I accepted the source and selected 2022 and 2023 corn-for-grain production, measured in bushels. I used the USDA Minnesota 2023 Corn County Estimates report.

### Prompt 3 — Building the dashboard

**Prompt summary:** I asked AI to help create an interactive agricultural dashboard using county production data.

**AI output:** AI helped develop an HTML dashboard with a crop-year dropdown, county filter, production chart, county-level data table, and a separate JSON file containing production data.

**My changes:** I used a separate JSON file instead of embedding all the data directly into the HTML. This made the data easier to maintain independently of the dashboard.

### Prompt 4 — Improving the dashboard

**Prompt summary:** I asked AI to review the dashboard and ensure the filters, chart, and table worked together.

**AI output:** AI helped develop the filtering logic, data loading, and chart updates.

**My changes:** I reviewed the structure and ensured the dashboard used the stored JSON data through a relative file reference. I also retained the county and year filtering features.

### Prompt 5 — Checking the data

**Prompt summary:** I asked AI to help verify the county production figures and ensure the dashboard accurately represented USDA data.

**AI output:** AI helped identify relevant county production figures and organize the information into a consistent JSON structure.

**My changes:** I independently checked the figures against the USDA report and preserved unpublished county estimates as missing values rather than treating them as zero.

### Prompt 6 — Reviewing the deliverable

**Prompt summary:** I provided the assignment requirements and grading rubric and asked AI to identify missing components.

**AI output:** AI helped identify the need for documentation, source attribution, code comments, an AI log, and a reflection.

**My changes:** I reviewed the deliverables against the rubric and retained documentation explaining the data source, storage location, and limitations.

## 2. AI Error I Identified and Corrected

One important error I caught involved an AI-generated visualization example.

The initial example included illustrative bar heights and a county-count figure that were not verified USDA observations. Using these figures as actual production data would have misrepresented agricultural production.

**How I checked it:**

I compared the county-level figures against the original USDA NASS Minnesota Corn County Estimates report rather than relying on AI-generated numbers.

For example, I verified:

- Renville County (2023): 54,578,000 bushels.
- Redwood County (2023): 41,888,000 bushels.
- Renville County (2022): 52,892,000 bushels.

I also reviewed how the report handled unpublished estimates. I preserved those values as null rather than converting them to zero. I excluded aggregate categories such as statewide totals and "Other counties" from individual county comparisons.

**What I learned:** AI can help create visualizations quickly, but a professional-looking chart does not guarantee accurate data. I needed to verify the underlying numbers against the original source.

## 3. What I Accepted, Changed, and Rejected

| AI contribution | My decision |
|---|---|
| USDA NASS as a data source | Accepted after verification |
| County production dashboard | Accepted |
| HTML and JSON structure | Accepted and reviewed |
| Interactive filtering | Accepted |
| Illustrative visualization values | Rejected as actual data |
| Unpublished estimates treated as zero | Rejected; preserved as missing |
| Historical production as proof of current storage demand | Rejected as an unsupported conclusion |

## 4. Sources and Verification

**Primary data source:**

USDA National Agricultural Statistics Service (NASS), *Minnesota Ag News — 2023 Corn County Estimates*.

https://www.nass.usda.gov/Statistics_by_State/Minnesota/Publications/County_Estimates/2024/MN-CtyEst-Corn-02-24.pdf

- Report published: February 23, 2024.
- Data: 2022 and 2023 county corn-for-grain production.
- Measurement: Bushels.
- Verification: Compared county values against the original USDA report.

**Project files:**
- `index.html` — Interactive dashboard.
- `corn-production.json` — Stored county production data.
- `README.md` — Project documentation.
- `ai-log.md` — AI development and verification record.

## 5. Limitations and Personal Responsibility

AI accelerated the development process, especially when organizing data, creating the dashboard structure, and developing filtering functionality. However, I remained responsible for deciding which information was reliable and appropriate to use.

Historical county production does not establish actual customer demand, available grain, or MCSS storage capacity. Those decisions would require updated operational information, including inventory, bin capacity, transportation, and delivery forecasts.

The prompt descriptions above are reconstructed summaries, not a claim that every original prompt has been reproduced verbatim. Any additional prompts from separate AI sessions or tools should be added before submission.

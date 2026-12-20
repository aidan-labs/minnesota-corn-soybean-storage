# AI Log — Harvest to Screen

**Project:** Minnesota Organic Corn Harvest Planning  
**Data Source:** USDA National Agricultural Statistics Service (NASS), Quick Stats

## 1. Building My Website

**Prompt summary:** I asked ChatGPT to help me build an HTML website using Minnesota organic corn production data from USDA NASS Quick Stats. I wanted a dropdown that would allow users to select different years and a bar chart showing production trends.

**Result:** ChatGPT helped me create a website displaying organic corn production and explaining how the information could help grain elevators plan storage and transportation capacity.

## 2. Saving My Data

**Prompt summary:** I asked ChatGPT to help me store my corn production data in a JSON file so my website would not depend on the USDA website being available.

**Result:** I created `corn-data.json` and saved it in my GitHub project folder.

## 3. Problems With the Chart

**Problem:** My website initially displayed an empty chart and dropdown.

**Error found:** When I inspected the browser console, I found the message "Chart is not defined."

**How I checked:** I used Chrome Developer Tools to identify the JavaScript error instead of assuming the production data was incorrect.

**Correction:** I worked on fixing the chart-loading issue.

## 4. Problems Loading the JSON File

**Problem:** My website displayed "Unable to load corn data" when I opened the HTML file directly.

**How I checked:** I confirmed that `corn-data.json` existed and contained production values for the selected years.

**Correction:** I learned that opening the HTML file directly was different from running it through a local web server.

## 5. Running the Website Locally

**Problem:** I initially tried starting a local server using Python, but my MacBook requested additional developer tools. I also discovered that Node.js was not installed.

**Correction:** I checked whether Ruby was installed and successfully started a local server using Ruby.

**Result:** My website loaded the stored JSON data successfully.

## 6. Testing the Final Website

I opened my website through the local server and confirmed that the dropdown displayed different production years.

For 2025, the website displayed 6,668,325 bushels.

I also tested 2016 and confirmed that the production number and highlighted bar changed when I selected a different year.

## 7. What I Learned

This project showed me that AI-generated code does not always work correctly the first time. I learned how to identify errors, check where data is stored, and test whether the website is displaying information correctly.

I also learned why storing data separately from the website code is important for maintaining a reliable supply chain information system.

## Prompt History to Complete

Before submitting, I need to add the exact prompts I used during the assignment, including my original website-building prompt and subsequent troubleshooting requests.
# Final AI Log Update – SOURCE Pillar

**Student:** Pwanori Wonosikou  
**Team:** Minnesota Corn and Soybean Storage (MCSS)  
**Capability:** Digital Grain Receiving and Scheduling

## AI Prompts, Outputs and Changes

*Earlier prompts are summarized where the exact wording is unavailable.*

### 1. Identifying the buyer and the problem

**Prompt:** Help me identify the buyer, incumbent supplier and problems associated with my SOURCE pillar.

**AI Output:** AI identified Minnesota corn and soybean farmers as the buyers and explained problems associated with long waiting times, harvest congestion and grain storage.

**My Changes:** I focused my capability on reducing grain receiving cycle time and improving delivery scheduling during harvest.

### 2. Selecting a performance metric

**Prompt:** Help me identify a SCOR Level 1 metric for my SOURCE pillar.

**AI Output:** AI recommended Order Fulfillment Cycle Time (RS.1.1) under the responsiveness category of the SCOR model.

**My Changes:** I focused on grain receiving cycle time as an operational measure contributing to overall supply chain responsiveness.

### 3. Finding a real company example

**Prompt:** Find a real company that has improved grain receiving efficiency and provide a credible source.

**AI Output:** AI identified Sunrise Cooperative, which reported reducing truck transit time from 25 minutes in 2017 to approximately 10 minutes in 2018.

**My Changes:** I used Sunrise Cooperative as a benchmark rather than presenting its results as performance achieved by MCSS.

**Source:** https://www.grainfeedequipment.com/facility-features/sunrise-coop-uniopolis

### 4. Developing the data page

**Prompt:** Help me understand how Minnesota corn production data can support supply chain decisions.

**AI Output:** AI explained how historical corn production data could help grain elevators plan storage, transportation, sourcing and receiving capacity.

**My Changes:** I focused on Minnesota corn production and its relevance to grain receiving and harvest planning. Historical production data should not be treated as actual scheduled deliveries.

**Data Source:** USDA National Agricultural Statistics Service (NASS) Quick Stats.

### 5. Developing the dashboard

**Prompt:** Help me add my SOURCE metric to the team dashboard.

**AI Output:** AI provided CSV formatting, performance calculations and GitHub instructions.

**My Changes:** I incorporated the following performance values:

- Incumbent benchmark: 25 minutes.
- Projected performance: 10 minutes.
- Target performance: 15 minutes.
- Potential improvement: 60%.

The projected performance is an estimate and requires validation through actual operations.

### 6. Identifying switching risks

**Prompt:** Help me understand why a buyer might not switch to our digital system.

**AI Output:** AI identified switching costs, employee training, system integration, data accuracy and operational disruptions as potential concerns.

**My Changes:** I focused on the risk of inaccurate delivery and capacity information. Incorrect information could cause overscheduling and increase congestion instead of reducing it.

### 7. Updating the capability page

**Prompt:** Help me update my digital grain receiving and scheduling capability page.

**AI Output:** AI assisted with HTML content, capability claims, evidence and switching risks.

**My Changes:** I incorporated relevant information into my capability page while following the team's existing website structure and styling. My changes went through the team's GitHub approval process.

### 8. Fixing the dashboard display

**Prompt:** Help me figure out why my SOURCE metric is not displaying on the dashboard.

**AI Output:** AI suggested creating a SOURCE rendering function and connecting it to the existing dashboard code.

**My Changes:** I added the SOURCE rendering function and included a pending validation status to distinguish projected performance from measured results.

### 9. Understanding the Sunrise Cooperative example

**Prompt:** How did sunrise cooperative reduce their delivery and wait time

**AI Output:** AI explained that Sunrise Cooperative combined RFID technology, automated truck routing, separate weighing scales, digital message boards and increased receiving and storage capacity.

**My Evaluation:** The reported improvement cannot be attributed to digital technology alone because physical infrastructure improvements also contributed to the reduction.

### 10. Combining traditional AI and generative AI

**Prompt:** how does out combiing ttraditional plus generative ai help this buisness inacse their are problems

**AI Output:** AI explained that traditional AI could forecast grain volumes, predict congestion and optimize schedules, while generative AI could interpret reports, communicate changes and assist with unexpected disruptions.

**My Evaluation:** Both technologies could support decision-making, but human oversight would still be necessary. AI cannot physically increase unloading capacity or repair equipment.

### 11. Preparing for the final presentation

**Prompt:** Help me prepare for my presentation and potential questions about my SOURCE pillar.

**AI Output:** AI generated a presentation script and possible questions concerning decision-making, customer value, operational constraints and unexpected disruptions.

**My Changes:** I focused on understanding how the system works, who makes the scheduling decisions and how reducing receiving cycle time benefits farmers.

### 12. Preparing the final reflection

**Prompt:** so show me my complete thing to submit

**AI Output:** AI drafted a reflection discussing the strongest case for switching, the new operational constraint and the most important performance signal.

**My Evaluation:** The reflection should represent my own understanding of the project and what I learned from the presentations.

### 13. Completing the AI documentation

**Prompt:** give me what to add into my ai log

**AI Output:** AI helped organize previous interactions into a structured AI usage log.

**My Evaluation:** The reconstructed log needs to be compared with my original conversations to ensure that it accurately represents my work.

## AI Error and Verification

One issue I identified in the AI-generated analysis was the distinction between waiting time and total truck transit time. These are not the same measurement.

The Sunrise Cooperative example reports a reduction in total truck transit time from 25 minutes to approximately 10 minutes. This does not necessarily mean that waiting time alone decreased by 60%.

Another important limitation is that the improvement involved both digital automation and physical infrastructure improvements. Therefore, the results cannot be attributed entirely to AI or digital scheduling.

**Verification method:** Compare the AI-generated claim with the original Sunrise Cooperative article, paying particular attention to the measurement used and the operational improvements described.

**Correction:** Describe the 60% reduction as a reported reduction in total truck transit time, rather than waiting time alone. Present MCSS performance as projected rather than achieved.

## Final Takeaway

Throughout this project, AI helped me with research, coding, data interpretation, problem-solving and presentation preparation. However, I learned that AI-generated information must be evaluated before being used to support a business decision.

AI can provide recommendations and help improve efficiency, but the accuracy of the data, credibility of the evidence and feasibility of the recommendations remain important. Ultimately, the responsibility for validating information and making decisions remains with the person using the technology.


const stories={
pipe:[
'What should happen after a build fails?',
'PipelineIQ follows a failed GitHub Actions run from the first error in the log to a decision about who should fix it.',
'Tracing the failure|A workflow completion event starts the investigation. Kafka carries work between stages, and a language model reads the build logs to suggest a likely cause and a possible change.',
'Deciding when to intervene|The system scores the risk of the proposed change. Depending on that score, it can report the issue, wait for approval or attempt an automated fix.',
'Reviewing the change|A proposed fix can arrive as a pull request. Maintainers can inspect the diff alongside the diagnosis before merging. The project includes a Flask service for simulating failures locally.',
'FastAPI · Kafka · MongoDB · React · GitHub Actions'],
geo:[
'Can conflict signals help anticipate a disruption?',
'GeoPulse connects two research questions. One concerns logistics demand. The other asks whether geopolitical events can help predict shocks in food prices.',
'From events to days|I processed 354,430 ACLED records from January 2022 through July 2025. Aggregating protests, shelling and armed clashes by day produced a dataset with 1,302 daily observations and 31 columns.',
'Building a wider picture|The logistics work brings in GDELT, shipping and market indicators. For the food-price study, I co-authored research combining conflict records with FAO and economic data.',
'Interpreting a warning|We compared LSTM models, gradient boosting and stacked ensembles. SHAP helped explain which inputs influenced a prediction, and a Streamlit dashboard presented the early-warning signals.',
'ACLED · GDELT · LSTM · SHAP · Streamlit'],
coe:[
'Could the team run its daily work without a paid subscription?',
'I built an internal task manager for CoEET. The team and faculty mentors use it daily to coordinate assignments and follow up on deadlines.',
'The team view|Each task has an owner and a deadline. Email notifications keep people informed as they work, so they can follow an assignment without constantly checking the task list.',
'The leadership view|Individual reports give team leads a way to look at one member’s work across assignments. That supports a different question from the daily task list — how is each person’s work progressing?',
'What changed|The Google Apps Script tool replaced the team’s paid ClickUp subscription. CoEET’s ClickUp subscription cost fell to ₹0.',
'Google Apps Script · Email notifications · Reporting'],
aero:[
'What does a satellite add to a ground sensor?',
'AeroSphinx studies surface PM2.5 concentrations in urban India. The central question is whether combining observations improves on a prediction built from station history alone.',
'Two comparisons|The first track uses historical CPCB measurements from 2016–2024. The second adds aerosol optical depth from INSAT-3D and meteorological information from MERRA-2.',
'Evaluating error|I engineered spatial and temporal features and evaluated Random Forest regression with cross-validation. MAE measures typical absolute error, RMSE gives larger misses more weight, and R² describes model fit.',
'What the evidence supports|The project audit reproduced all 81 baseline metrics. It has yet to establish that combining sources beats ground data alone. The five-day results are retrospective estimates, so operational forecasting remains an open question.',
'Remote sensing · Random Forest · Cross-validation'],
doc:[
'Can a reader get AI help while keeping a document on their device?',
'DocuMentor processes files and runs model inference inside the browser. That makes it possible to work locally with material such as contracts, policies and academic drafts.',
'Finding the important parts|The reader opens a PDF or DOCX file. The assistant breaks long documents into sections, assesses their importance and surfaces highlights worth reading first.',
'Working with the text|Sensitive-content detection helps flag passages that deserve care. Readers can also request analogies, generate a quiz to check understanding or rewrite a passage.',
'Keeping the browser responsive|Web Workers move processing away from the interface. WebAssembly and WebGPU provide local execution paths for the models, keeping document inference on the device.',
'WebAssembly · WebGPU · Web Workers'],
ib:[
'How could existing cameras follow an event across frames?',
'For Smart India Hackathon 2026, our team scoped a video analytics prototype around existing IP camera streams. My work focused on defining the detection and tracking workflow.',
'Following a moving subject|The design pairs YOLOv8n detections of people and vehicles with ByteTrack. Associating detections over time gives the system a track to follow through successive frames.',
'From tracks to events|A virtual boundary gives a track context. For example, a vehicle crossing the boundary could trigger an alert. The design also considers reading a plate across several frames.',
'Planning for network gaps|The team proposed local event storage for periods of intermittent connectivity. These are prototype design decisions and have yet to be validated in a deployment.',
'Team prototype · YOLOv8n · ByteTrack · IP cameras'],
pcb:[
'Is the component missing, or did the camera move?',
'This optical inspection project compares a board photo against a known-good reference of the same layout and side. The goal is to help an operator investigate possible defects.',
'Aligning the board|A shift in camera position can make even a good board look different. The project uses landmarks to align the images and checks registration before comparing expected component regions.',
'Inspecting differences|I evaluated YOLO-based detection alongside OpenCV template matching and structural similarity (SSIM). The comparisons help identify regions worth examining for missing or displaced parts.',
'Testing the limits|I expanded the test suite from 10 to 35 cases. The current local demonstration uses provisional thresholds, so flagged regions still need operator review.',
'YOLO · OpenCV · SSIM · Image registration'],
syn:[
'What can a driver see in a bus’s left blind spot?',
'Synapse is a driver-assistance prototype for spotting people and vehicles beside a bus. My work connected live camera inference to the driver dashboard.',
'From webcam to dashboard|I ran YOLOv8n on live frames captured with OpenCV. Bounding boxes show where an object appears, while a class label identifies what the model detected.',
'Drawing attention|The prototype combines a visible dashboard warning with an audible alert. The bounding box gives the driver a location to check when the warning appears.',
'What I tested|I verified object detection in a local webcam test and tested virtual Controller Area Network (CAN) initialization alongside the vision pipeline. Road performance remains unverified.',
'YOLOv8n · OpenCV · Virtual CAN'],
agent:[
'Who verified the bank account before payment?',
'An invoice can match a purchase order even when the payment is headed to the wrong account. AgentWatch brings supplier onboarding, invoice validation and simulated payments into one review workflow.',
'Following a transaction|The policy gateway checks the supplier, receipt, beneficiary and approval history. The amount slider on this page illustrates just one rule in that larger decision.',
'Human oversight|Flagged actions can go to an independent reviewer. The console brings together agent activity, approval decisions and outcomes so a reviewer can reconstruct what happened across agents.',
'Testing the boundaries|I validated system behavior with 221 backend tests. An external contributor separately reported that all 50 authorization regression tests passed. The payment workflow uses simulated transactions.',
'Python · React · TypeScript · PostgreSQL · Policy checks'],
recall:[
'What did the learner understand on the second try?',
'RecallLoop is an AI learning project in development. It pairs a spoken explanation with targeted practice so a learner can revisit a specific gap in their reasoning.',
'VivaReplay|The learner explains an idea aloud in their own words. A voice-based reasoning assessment makes the explanation itself part of the exercise.',
'Second Attempt|Consider the overfitting example on this page. The first answer mentions high training performance. A follow-up asks about unseen data, giving the learner a chance to explain why that difference matters.',
'Testing the workflow|I validated the multimodal workflows with 130 backend tests and approximately 94% coverage. That figure measures code coverage. Measuring improvements in learning would require a separate study.',
'Voice assessment · Multimodal AI · Targeted practice']
}

const fieldNotes={
pipe:'Reading the logs|A dependency conflict, a configuration error and a failing test can all end in the same red build indicator. PipelineIQ passes the execution log along with the failure event so the diagnosis can point to a specific change for review.',
geo:'Aligning different clocks|Conflict reports arrive as individual events. Market and shipping indicators follow their own schedules. Cleaning and aligning those sources by date makes it possible to compare daily activity with later movements in logistics demand or food prices.',
coe:'Closing an assignment|At NIIT University’s Centre of Excellence in Educational Technology, a desk coordinator assigns a task. The member receives an email, updates the status and submits proof of completion for review before the work feeds into progress reports.',
aero:'Why Faridabad?|Monitoring stations measure pollution where they stand. The Faridabad study explores how satellite observations can complement that limited coverage, drawing on INSAT, MODIS aerosol data, CPCB measurements and NASA MERRA-2 reanalysis.',
doc:'Where the work happens|A document may contain unpublished research or personal records. WebAssembly supports local computation, while compatible devices can use WebGPU for hardware acceleration. Keeping the inference step local removes the need to send that material to a model server.',
ib:'An event in context|A person appearing in ten frames may represent one crossing. Following a track through a virtual boundary gives an operator a more useful unit to review than ten separate detections.',
pcb:'When the image is inconclusive|The inspection design distinguishes present, missing, shifted and rotated components. A low-confidence result goes to review. Failed alignment and a different board layout each have their own outcome, so neither gets counted as a missing part.',
syn:'Why the Nano model?|The dashboard needs a new result as the scene changes. The lightweight YOLOv8n model sits between frame capture and drawing the labels, keeping the entire detection path in a live loop.',
agent:'Recovery and concurrent work|Validation included 20 competing payment workers, a worker restart and a database backup and restoration drill. The test record also includes 14 frontend tests and three browser tests.',
recall:'Across devices|The learning cycle connects source material, spoken reasoning, independent practice and personalised revision. Validation covered 390, 768 and 1280 pixel layouts, four web unit tests, four Rust tests and three mobile component tests. The team also built Windows and Android packages.'
}
for(const [id,note] of Object.entries(fieldNotes))stories[id].splice(4,0,note)

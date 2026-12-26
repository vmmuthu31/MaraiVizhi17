# MaraiVizhi 17
**Gryphin AI · IIT Madras Road Safety Hackathon 2027**

Open [MaraiVizhi17.html](MaraiVizhi17.html) locally after extraction. Start with **10 cm test**. The middle option shows no failures in the random sample and a negative margin at the worst combination of inputs.

## 1. Theme and problem

Theme 2, Protecting Two-Wheeler Riders and Pedestrians. At a college gate, a stopped bus may hide a waiting pedestrian until an approaching rider lacks enough distance to stop at the crossing. Before moving a bus stop, an auditor needs to know how sensitive the result is to where riders actually travel.

## 2. Solution overview

A campus safety team or municipal engineer can compare the original position with upstream alternatives. The tool reports the smallest shift that clears the default stopping requirement and the smallest shift that covers a stated range. It flags cases without a solution. The scope is screening a single straight, level approach with one stationary bus. A positive result cannot certify road safety.

## 3. How it works

- model.js calculates sight distance using similar triangles, subtracts reaction and braking distance, searches a 0–25 m grid in 0.5 m steps and runs paired stress trials.
- view.js draws the scaled plan and computes the guided demonstration frames. Horizontal and lateral scales differ. ui.js manages controls, local speech and CSV downloads. No data leaves the application.
- The adverse corner combines the highest speed and longest reaction with the weakest braking and smallest bus gap. Each change can only reduce or preserve margin. Checking this corner covers the specified four-dimensional range while lateral offsets and the detection cap remain fixed.
- See [Methods.md](Methods.md) for equations, failure modes, citations and reproduction details.

## 4. Setup and run

1. Download and unzip. Open MaraiVizhi17.html in a desktop browser with JavaScript enabled. No server, libraries, credentials or installation needed. index.html is the equivalent unbundled entry.
2. Click Replay ride. Select Minimum shift and Full range to compare. Choose 10 cm test to hold the original 17 m intervention fixed while the rider moves closer. Adjust the input tracks to explore other assumptions. Reset restores the starting example.
3. Guided demo plays the visual sequence. Voice demo uses a local English voice exposed by the browser. Availability and speech timing depend on your system. If speech is unavailable, captions remain. Export CSV saves the three options.
4. Optional tests with Node.js 22+ in this directory, without npm dependencies:

       node build.cjs
       node smoke.cjs
       node check.cjs
       node cases.cjs

The smoke test simulates browser events and verifies all 13 narration cues. It does not assess real browser playback or human comprehension.

## 5. Data and costs

The defaults and ranges are explicit hypothetical assumptions. No training data or learned model. [scenarios.csv](scenarios.csv) gives seven input configurations and sensitivity results from cases.cjs. [pilot.csv](pilot.csv) is a collection template with 12 planned layouts, two observers and two lighting conditions. The measurement fields are deliberately blank. No field data have been collected.

One proposed campus test would use existing staff, a laptop and a stationary screen. Planning allowances are INR 500 for a measuring tape, INR 600 for markers and INR 400 for printing and spares. Total INR 1,500 plus two staff for half a day. This excludes travel, civil works, independent engineering review and subsequent monitoring. No licence or cloud cost for the prototype.

## 6. Results and limits

| Test | Result |
| --- | --- |
| 10,000 synthetic layouts | Geometry and stopping distance agreed with separate numerical checks within 1e-8 m |
| 20,000 optimisation checks | Both grid searches matched the direct formula |
| 9 m shift with 5 m rider offset | 4,136 shortfalls in 10,000 draws, seed 17027 |
| 17 m shift with 5 m offset | No sampled shortfalls, worst margin +0.46875 m |
| 17 m shift with 4.9 m offset | No sampled shortfalls, worst margin −0.43125 m |
| 18 m visibility cap at 40 km/h | No shift can provide the required 29.01 m |

These are implementation checks and synthetic scenarios. The simulation does not predict collisions or measure injury reduction. No actual night, rain or rural validation. The tool omits moving obstacles, driver recognition errors beyond the assumptions, bends, slope and simultaneous pedestrian movement. The 17 m example is not a design rule.

A proposed first pilot compares predicted and observed first sight on a closed site. Count false passes, where the model gives a nonnegative margin but the measured available distance falls short under the same stopping assumptions. Record every overestimate. No live traffic experiments. Before any deployment obtain independent engineering review of walking routes, boarding and conflicts. After approved changes, compare conflicts per 1,000 crossings against a matched site, using fixed observation windows and a prespecified conflict definition.

## 7. Demo and pitch links

- [Main narrated demo, 91 s, 1080p](media/GryphinAI-Narrated.mp4)
- [Captioned visual track without narration](media/GryphinAI-Demo.mp4)
- [Pitch deck, 10 slides](media/GryphinAI-Pitch.pdf)
- [Interactive simulator with Voice demo](MaraiVizhi17.html)

These links resolve relative to the extracted repository. The film renders the same guided sequence directly from the software, without presentation slides, recorded street footage or a browser screen capture. The main video uses macOS speech, with all 13 sentences aligned to their scenes. To create a new narrated copy on macOS with an installed English voice, FFmpeg and ffprobe, run bash Narrate.command in this folder. It uses narration.txt, leaves the original untouched and writes media/GryphinAI-Voiced.mp4.

## 8. Team and credits

- **Vairamuthu M**, team leader. Selected the project direction and set the requirement for reproducible testing. Background in AI research and full-stack development. Proposed pilot lead for model evaluation.
- **Divyadharshana P**, team member. Software development and collaborative hackathon experience. Proposed pilot responsibilities include usability checks and documenting observer disagreements.

Gryphin AI presents this prototype. OpenAI Codex assisted with the concept, implementation, numerical tests, documentation, presentation and video rendering. OpenAI generated the illustrative cover. The tool uses standard browser APIs including SVG and optional Web Speech. Optional voice export uses macOS speech. No external models are needed to run the simulator. See [Methods.md](Methods.md) for source and library credits.

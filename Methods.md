# MaraiVizhi 17
Road Safety Hackathon 2027, Theme 2 — Protecting Two-Wheeler Riders and Pedestrians

How far upstream would a stopped bus have to move before a rider has room to stop? This offline research prototype tests a straight approach to a crossing. The Tamil-inspired name evokes hidden sight. In the synthetic example 17 is both the approximate missing stopping distance and the smallest whole-range shift on our grid. This coincidence is specific to these inputs.

## Start in under a minute

Extract the entire ZIP. Open MaraiVizhi17.html in a modern desktop browser with JavaScript enabled. No server, package install, account, API key or network needed. A cloud file preview may disable scripts. Download and open locally. The equivalent source entry is index.html alongside model.js, view.js and ui.js.

1. Select Replay ride. The rider starts at first sight, travels through the reaction interval and brakes to rest. The fixed pedestrian marker represents a point at the kerb. Gold marks where reaction would need to begin. The display rescales horizontally. Read the distances rather than measuring pixels.
2. Click Minimum shift and then Full range. Replay each. The large values show nominal margins. The smaller worst margin uses all four adverse extremes. A shift is additional separation upstream, not the total distance to the crossing.
3. Click a control track or use Tab and arrow keys. Edits reset the selection. To reproduce the failure, select the visibility cap and use arrows to reach 18 m. At 40 km/h neither shift can pass. At 20 km/h the nominal original passes but full range still fails.
4. Export CSV saves inputs and results locally. Reset restores defaults. Guided demo resets to the example and plays all scenes for 91 seconds. Press Reset to leave the demo early. The 10 cm test loads a separate scenario with a fixed 17 m comparison. Only Reset is active during the guided sequence.
5. For a measured layout use the longitudinal gap from bus front to crossing line and the two lateral offsets measured from the same kerb. The input limits deliberately exclude the rider passing through the bus. Do not extrapolate beyond this geometry.

## Frozen model and what it tests

Coordinates in metres. Put the crossing target at (0,0). Positive x goes upstream. A fully opaque stationary rectangle spans x in [g+s,g+s+10] and y in [0,w]. The rider is a point at (d,L), L>w. At x=g+s the line from target to rider has y=L(g+s)/d. It first clears the bus as d falls through L(g+s)/w. Tangency defines the limiting distance. Bus length does not affect this corner. A finite detection cap C can shorten sight.

    D = min(C, (g+s)L/w)
    v = speed_kmh / 3.6
    S = v t + v²/(2a)
    M = D − S
    v_boundary_kmh = 3.6 (sqrt((at)² + 2aD) − at)

Constant speed for reaction time t, then constant deceleration magnitude a to rest on a level surface. A negative M means inability to stop at the crossing line under these assumptions. The mathematical boundary is not speed advice. No pedestrian trajectory, collision event, injury probability, automated vision, graded road, evasive action, vehicle dimensions or safety buffer is inferred.

We minimise added separation s, a proxy for physical change, without assuming rupee costs. Evaluate s from 0 through 25 m in 0.5 m increments. The first M >= 0 is minimal on that grid. If C < S no bus shift can fix the deficit. Otherwise continuous required shift is max(0, Sw/L − g). Round upward to grid. Displayed values round only after testing.

The full-range test fixes L, w and C. M cannot increase when speed and reaction rise, braking weakens or g falls. Thus evaluating the joint worst corner proves the bound for the entire specified box, independent of random sampling. The assumed box is not a bound on real traffic. If changes in bus position also affect speeds or rider paths the comparison may fail.

## Reproduce the evidence

From this folder with Node.js 22 or newer (tested with 26.0.0), no npm dependencies for these checks:

    node build.cjs
    node smoke.cjs
    node check.cjs

build.cjs regenerates the standalone file. smoke.cjs runs its scripts with simulated events, animation clock and download target. It does not test a real browser. check.cjs prints the numerical evidence stored in results.json. Runtime varies. The scripts exit with an error on failed assertions.

Two distinct experiments:

- Verification seed 726. Across 10,000 synthetic configurations compare uncapped geometry with the sign of cross products at the four rectangle corners and bisection, braking with 0.01 s midpoint integration including a partial last step, and inverse speed with forward substitution. All maximum absolute discrepancies below 1e-8 m. Both grid searches matched the direct formula on each layout. Includes separate invalid-input, capped, zero-gap and no-shift checks. Numerical agreement tests implementation, not external validity.
- Stress study. Defaults g=6 m, w=2.5 m, L=5 m, C=100 m, 40 km/h, t=1.5 s, a=5 m/s². Draw speed ±5 km/h, reaction ±0.5 s, braking ±1 m/s² and longitudinal gap ±0.5 m independently and uniformly. These are chosen sensitivity ranges, not empirical distributions. Use identical draws across shifts with the 32-bit linear congruential generator in model.js. 10,000 draws per seed. Results are scenarios with M<0.

|Shift|Nominal sight|Nominal M|Worst M|Seed 17027|Seed 31337|
|---|---|---|---|---|---|
|0 m|12 m|−17.01 m|−33.53 m|10000|10000|
|9 m|30 m|+0.99 m|−15.53 m|4136|4188|
|17 m|46 m|+16.99 m|+0.47 m|0|0|

At 16.5 m the worst margin is −0.53125 m. At 17 m the worst gap is 22.5 m, giving 45 m sight versus 44.53125 m stopping. A change to L=4.9 m would cut this sight to 44.1 m and reverse the result. This is why a zero count cannot establish real safety. Never interpret the percentages as observed crash rates.

## Video reproduction

The main film combines a macOS voice track with the captioned visual track. GryphinAI-Demo.mp4 is the visual render of the Guided demo function in view.js. The browser and film.cjs share demoFrame, renderAudit and the same model. No external footage. To encode again with Node 26, Sharp 0.35.6 and FFmpeg with libx264 available, use a POSIX shell in a working copy:

    npm install --no-save sharp@0.35.6
    node film.cjs | ffmpeg -f rawvideo -pix_fmt rgb24 -s 1920x1080 -framerate 24 -i - -c:v libx264 -threads 4 -preset veryfast -crf 15 -pix_fmt yuv420p -movflags +faststart replay.mp4

The 13 narration lines in narration.txt use a seven-second cadence. The submitted narration uses macOS speech with timing adjusted to match the scene boundaries. To combine the existing final speech track with a fresh visual render, use:

    ffmpeg -i replay.mp4 -i media/GryphinAI-Narrated.mp4 -map 0:v -map 1:a -c copy -movflags +faststart synced.mp4

## Limits and proposed field pilot

No physical, field, rain, night or rural validation has taken place. A cap is a hypothetical detection constraint only. Lighting, glare, walking speed, bus windows, grades, traffic and human recognition may change actual sight. Real curb availability, passenger desire lines, accessibility, queues and other conflicts need independent engineering review. The system makes no change to vehicles or infrastructure.

On a closed campus site, trained staff could use a stationary opaque screen and fixed target, never a person in moving traffic. Mark 3 gaps × 2 lateral paths × 2 obstruction widths. Freeze predictions before observing. Two observers independently walk the marked approach at fixed camera height, recording first visibility and measurement uncertainty. Repeat in both lighting conditions. Log signed prediction minus observation, median absolute error, maximum overestimate and disagreements. Flag every overestimate and any falsely nonnegative margin for review before use. Reassess after route or kerb changes. A controlled conflict study would still be needed to evaluate road outcomes. No site partner is claimed.

## Credits

- Indian Roads Congress, Manual on Road Safety Audit, IRC:SP:88-2010, discussion of lay-bys and bus stops. https://law.resource.org/pub/in/bis/irc/irc.gov.in.sp.088.2010.pdf
- FHWA, Roundabouts: An Informational Guide, Chapter 6, Eq. 6-2, stopping sight distance. https://www.fhwa.dot.gov/publications/research/safety/00067/000676.pdf
- NACTO, Urban Street Design Guide, Visibility/Sight Distance, for existing sightline practice. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/
- IIT Madras CoERS event brief. https://coers.iitm.ac.in/road-safety-hackathon-2027/
- Original project simulation and SVG interface developed with OpenAI Codex assistance. No external dataset, trained model or third-party browser runtime. Verification uses Node.js (nodejs.org). Video uses Sharp/libvips (sharp.pixelplumbing.com) and FFmpeg/libx264 (ffmpeg.org). Submission PDFs use ReportLab (reportlab.com). The prototype combines established geometry and physics. No priority or trademark claim.

## Evidence and background

- Ministry of Road Transport and Highways, Road Accidents in India 2024, Table 4.4 and §4.14. https://morth.gov.in/backend/documents/uploaded/Road%20Accidents%20in%20India%20-%202024.pdf
- Pedestrian Safety near Bus Stops in Delhi, matched case-control study. https://doi.org/10.1061/JTEPBS.TEENG-9358 and https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=725
- The studies provide context only. The prototype does not train on their data or claim to replicate their results.
- Team background references: https://github.com/vmmuthu31 and https://in.linkedin.com/in/divyadharshana5 . Pilot roles describe proposed work.

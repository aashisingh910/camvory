/**
 * CAMVORY AI Technical Paper Series, Vol. 1 (December 2026).
 * Summaries below paraphrase each paper's own abstract; the PDFs in
 * src/research-papers are the source of record.
 */
export type ResearchTopic = "Counting & tracking" | "Space & behaviour" | "Measurement & operations" | "Privacy & trust" | "Business impact" | "Emerging AI";

export type ResearchPaper = {
  slug: string;
  no: number;
  file: string;
  title: string;
  short: string;
  topic: ResearchTopic;
  summary: string;
  problem: string;
  findings: readonly string[];
  keywords: readonly string[];
  evidence: string;
  sizeMb: number;
  /** Set when a paper is not by the series lead author. */
  author?: { name: string; role: string };
};

export const SERIES_NAME = "CAMVORY AI Technical Paper Series";
export const SERIES_DATE = "December 2026";
export const AUTHOR = { name: "Aashi Singh Bhadouria", role: "Head of Technology, Camvory AI, India" };

export const TEAM_AUTHOR = { name: "Camvory AI Team", role: "Camvory AI, India" };
export const authorOf = (p: ResearchPaper) => p.author ?? AUTHOR;
export const researchTopics: ResearchTopic[] = ["Counting & tracking", "Space & behaviour", "Measurement & operations", "Privacy & trust", "Business impact", "Emerging AI"];

export const researchPapers: readonly ResearchPaper[] = [
  {
    slug: "multi-object-tracking-footfall", no: 1, file: "Camvory_Paper_01_Multi-Object_Tracking_Footfall.pdf", sizeMb: 2.0, topic: "Counting & tracking",
    title: "Score-Aware Multi-Object Tracking with Hysteresis-Based Line-Crossing Inference for Footfall Estimation on Legacy CCTV Streams",
    short: "Counting people accurately at the door",
    problem: "A footfall count is only as reliable as the tracker that links a person across frames. Identity switches, broken trajectories and jitter at the counting line all turn directly into counting error.",
    summary: "Reviews the main tracking-by-detection methods (SORT, DeepSORT, ByteTrack, OC-SORT, BoT-SORT), names four gaps between benchmark practice and real retail doorways, and proposes a counting pipeline built on score-aware association, track repair and a hysteresis-band rule for line crossing.",
    findings: ["A naive sign-change rule overcounts by 75% at 4 cm of positional jitter; the hysteresis rule with gap repair stays within ±1.3% across 0–30% identity-switch rates.", "The hysteresis band has to scale with measured jitter: a fixed 0.3 m band overcounts by 27% when jitter reaches 12 cm.", "Proposes bucket-level weighted absolute percentage error and signed bias as the evaluation protocol."],
    keywords: ["multi-object tracking", "footfall counting", "ByteTrack", "line-crossing", "hysteresis", "identity switches"],
    evidence: "Controlled simulation of 1,500 doorway trajectories per run",
  },
  {
    slug: "domain-shift-legacy-cctv", no: 2, file: "Camvory_Paper_02_Domain_Shift_Legacy_CCTV.pdf", sizeMb: 2.6, topic: "Counting & tracking",
    title: "Covariate Shift in Person Detection on Legacy Retail CCTV: Codec, Resolution, Lens-Geometry and Illumination Effects with a Profile-Based Domain Adaptation Protocol",
    short: "Why detectors degrade on old cameras",
    problem: "Person detectors trained on curated datasets lose accuracy on cameras that were installed for security, not analytics.",
    summary: "Breaks the accuracy loss into five shift sources—compression, low resolution, lens distortion, unusual viewpoint and infrared or low-light capture—compares adaptation strategies, and proposes a profile-based protocol that groups cameras by metadata and image statistics.",
    findings: ["Edge structure stays above 98% up to x264 CRF 33 but falls to 89% at CRF 43 and 81% at CRF 48.", "At D1 sub-stream resolution a person drops below the COCO small-object threshold (32 px) at about 14 m from a 105° wide-angle camera.", "Suggests labelling 200–500 actively selected frames per camera profile and monitoring drift continuously."],
    keywords: ["domain adaptation", "covariate shift", "H.264 compression", "low-light detection", "fisheye", "surveillance video"],
    evidence: "Controlled codec experiment on a synthetic store sequence plus geometric analysis",
  },
  {
    slug: "staff-exclusion-fusion", no: 3, file: "Camvory_Paper_03_Staff_Exclusion_Fusion.pdf", sizeMb: 1.5, topic: "Counting & tracking",
    title: "Track-Level Tempered Bayesian Fusion of Appearance, Spatial and Temporal Cues for Staff Exclusion in Camera-Based Retail Footfall Analytics",
    short: "Telling staff apart from shoppers",
    problem: "Staff walking through entrances, aisles and tills inflate footfall, distort dwell maps and depress measured conversion.",
    summary: "Treats staff exclusion as a per-track decision and fuses appearance, location, trajectory and time-of-day evidence with tempered log-odds aggregation, quality weights and rule-based zone overrides.",
    findings: ["Untempered naive-Bayes fusion reached 11.7% calibration error and a 12.1% false-exclusion rate; tempering cut these to 1.0% and 3.5%.", "Adding staff-zone overrides raised staff recall from 68.7% to 75.6%.", "At a staff-to-customer crossing ratio of 0.25, the resulting count bias moved from −8.9% to +2.6%."],
    keywords: ["staff exclusion", "pedestrian attributes", "few-shot learning", "probabilistic calibration", "evidence fusion"],
    evidence: "Simulation of 6,000 tracks with autocorrelated frame evidence",
  },
  {
    slug: "re-identification-unique-visitors", no: 4, file: "Camvory_Paper_04_Re-Identification_Unique_Visitors.pdf", sizeMb: 1.3, topic: "Counting & tracking",
    title: "Open-Set Person Re-Identification with Time-Bounded Galleries for Unique-Visitor Estimation: A Match-Error-Corrected Estimator and Privacy-Preserving Edge Architecture",
    short: "Counting unique visitors, not just entries",
    problem: "Door counters measure entries, but retailers usually need unique visitors. Re-identification can bridge the gap, yet matching errors bias the result and appearance embeddings are privacy-sensitive.",
    summary: "Explains why closed-set benchmark accuracy does not predict open-set retail performance, derives an estimator corrected for re-entry recall and false merges, and proposes an edge design with face masking, ephemeral embeddings and aggregate-only outputs.",
    findings: ["The naive estimator's error moved from +7.1% to −13.0% as the gallery window grew from 15 to 600 minutes.", "The corrected estimator stayed within ±0.6% mean error across the same range.", "Edge architecture: face masking, ephemeral embeddings, time-bounded galleries and aggregate-only outputs."],
    keywords: ["person re-identification", "open-set recognition", "unique visitors", "estimator bias", "privacy by design", "edge AI"],
    evidence: "Simulation of 150 trading days with 1,500 visitors and 15% re-entry",
  },
  {
    slug: "floor-plane-homography-dwell", no: 5, file: "Camvory_Paper_05_Floor-Plane_Homography_Dwell.pdf", sizeMb: 1.0, topic: "Space & behaviour",
    title: "Metric Floor-Plane Analytics from Uncalibrated Retail CCTV: Ground-Plane Homography, Occlusion-Robust Foot-Point Estimation and Censoring-Aware Dwell-Time Inference",
    short: "Making heatmaps and dwell times trustworthy",
    problem: "Heatmaps and dwell times drawn in image coordinates are geometric artefacts: perspective squeezes far floor area into few pixels, shelving hides feet, and broken tracks bias dwell downward.",
    summary: "Treats spatial analytics as a measurement problem: derives floor-position error for a pinhole camera, quantifies occlusion bias, and uses survival analysis with fragment merging to correct dwell durations.",
    findings: ["For a 3 m mount and 800 px focal length, a 5-pixel foot-point error exceeds a 0.5 m heatmap cell beyond about 15 m.", "Image-space density in the farthest rows was about 30× the nearest rows, while floor-space density was uniform.", "With 40% censoring and 20% fragmentation, the naive median underestimated dwell by 31%, Kaplan–Meier by 22%, and Kaplan–Meier with fragment merging by 5%."],
    keywords: ["homography", "camera calibration", "foot-point estimation", "occupancy heatmap", "dwell time", "Kaplan–Meier"],
    evidence: "Projection experiment on 60,000 floor positions and a dwell simulation",
  },
  {
    slug: "evaluation-framework", no: 6, file: "Camvory_Paper_06_Evaluation_Framework.pdf", sizeMb: 2.5, topic: "Measurement & operations",
    title: "A Measurement-Theoretic Evaluation Framework for Retail Vision Systems: Linking HOTA and IDF1 to Bucket-Level Counting Error, Annotator Agreement and Cluster-Bootstrap Confidence Intervals",
    short: "How to make accuracy claims comparable",
    problem: "Accuracy claims for retail video analytics are usually a single number with no defined metric, ground-truth procedure, sample size or interval.",
    summary: "Proposes three evaluation layers—component diagnostics, metric accuracy and decision accuracy—plus a sample-size rule, Bland–Altman agreement analysis, a warning about four forms of data leakage, and a reporting template.",
    findings: ["For an error coefficient of variation of 0.10, estimating bias to ±2 percentage points needs about 24 hours of double-annotated footage.", "A conventional i.i.d. normal interval covered the true bias only 49.3% of the time; a day-cluster bootstrap reached 92.3%.", "Recommends Bland–Altman analysis rather than correlation for system-versus-manual agreement."],
    keywords: ["HOTA", "IDF1", "bootstrap confidence intervals", "annotator agreement", "evaluation protocol", "data leakage"],
    evidence: "Simulation of 300 evaluation campaigns with autocorrelated errors",
  },
  {
    slug: "edge-inference", no: 7, file: "Camvory_Paper_07_Edge_Inference.pdf", sizeMb: 2.6, topic: "Measurement & operations",
    title: "Throughput-Constrained Edge Inference for Multi-Stream Retail Video Analytics: Decoder-Bound Capacity Planning, Domain-Calibrated INT8 Quantisation and Deadline-Aware Cross-Stream Batching",
    short: "Running 8–32 cameras on one edge device",
    problem: "Analytics on an in-store edge device keeps video local, but decoding, detection, tracking and re-identification for 8–32 cameras must fit on one low-power accelerator.",
    summary: "Shows that hardware decoders, not neural compute, often limit capacity, studies INT8 quantisation calibration, evaluates deadline-aware batching across streams, and models bandwidth against cloud upload.",
    findings: ["INT8 ranges calibrated on daytime activations lose 7.4 dB signal-to-quantisation-noise on night activations (34.0 → 26.6 dB); per-condition calibration recovers it.", "Single-frame inference saturates at about ten 12 fps cameras; batching with a 10 ms timeout serves 32 cameras at a 75 ms 95th-percentile latency.", "Continuous cloud upload of 16 main streams is about 20.7 TB per store per month versus about 46 MB of edge metadata."],
    keywords: ["edge inference", "INT8 quantisation", "batching", "capacity planning", "TensorRT", "fleet operations"],
    evidence: "Synthetic quantisation study and discrete-event simulation under an assumed latency model",
  },
  {
    slug: "privacy-by-design", no: 8, file: "Camvory_Paper_08_Privacy_by_Design.pdf", sizeMb: 2.0, topic: "Privacy & trust",
    title: "Privacy-by-Design Architecture for Retail Computer Vision: Mapping the GDPR, India's DPDP Act 2023 and the EU AI Act to Edge-Level Technical Controls and Protected Aggregate Release",
    short: "Turning privacy law into engineering controls",
    problem: "Computer-vision analytics on store CCTV process images of identifiable people, so data-protection law applies wherever they run.",
    summary: "Translates the GDPR, India's DPDP Act 2023 (with the DPDP Rules notified in November 2025) and the EU AI Act's prohibitions into engineering requirements and a five-zone architecture where raw video stays on existing recorders and only aggregates leave the edge. Technical guidance, not legal advice.",
    findings: ["Laplace-mechanism noise brings mean relative error below 5% only for cells above 20 people at ε = 1, so differential privacy suits coarse counts better than sparse journey matrices.", "Small-cell suppression at k = 10 removed 77.9% of cells and 27.8% of transitions in a synthetic journey dataset.", "Hierarchical coarsening should be applied before suppression."],
    keywords: ["privacy by design", "GDPR", "DPDP Act 2023", "EU AI Act", "differential privacy", "edge analytics"],
    evidence: "Regulatory mapping plus evaluation on a synthetic dataset of 1,081 zone–zone–hour cells",
  },
  {
    slug: "camera-health-monitoring", no: 9, file: "Camvory_Paper_09_Camera_Health_Monitoring.pdf", sizeMb: 2.1, topic: "Measurement & operations",
    title: "Multi-Layer Health Monitoring for Analytics-Grade Surveillance Cameras: Image-Statistic Fault Detection, Feature-Based Displacement Estimation and Robust Seasonal Change Detection on Footfall Series",
    short: "Catching silent camera failures",
    problem: "The most damaging failures are silent: a bumped camera, smeared lens or blocking display keeps the stream online while counts drift.",
    summary: "Proposes four monitoring layers—stream telemetry, image statistics, geometric verification and metric-level self-checks—plus an entry–exit imbalance index and a three-state data model so outages are never reported as zero traffic.",
    findings: ["A focus measure fell to 41% of baseline at 1 px defocus and 50% at 30% haze, supporting a relative alert threshold of 40%.", "ORB features with RANSAC homography recovered counting-line displacement of up to 51 px with a maximum error of 0.9 px.", "A CUSUM on robust seasonal residuals alarmed two days after a 35% level drop; a rule comparing daily totals with 50% of the trailing mean never alarmed."],
    keywords: ["camera health", "fault detection", "displacement estimation", "CUSUM", "seasonal decomposition", "data quality"],
    evidence: "Synthetic store frames and an eight-week synthetic hourly footfall series",
  },
  {
    slug: "queue-analytics", no: 10, file: "Camvory_Paper_10_Queue_Analytics.pdf", sizeMb: 3.8, topic: "Space & behaviour",
    title: "Detection-Based Queue Analytics for Retail Service Points: Operational Event Definitions, Fragmentation-Robust Wait-Time Estimation via Little's Law, and Density Methods for Congested Scenes",
    short: "Measuring queues and waits reliably",
    problem: "Queues at tills, fitting rooms and counters are where stores most directly lose sales, yet queue length is often approximated by zone occupancy and wait time by per-track timing.",
    summary: "Defines queue events operationally (join, service, abandonment), shows that direct per-track timing is biased by track fragmentation, and estimates waits with Little's law from instantaneous counts and departures.",
    findings: ["True mean wait was 102 s; direct timing estimated 69 s at 0.25 track breaks per minute and 23 s at 2 breaks per minute.", "The Little's-law estimate matched the true 102 s at every fragmentation rate.", "A simple next-customer wait predictor, (L + 1)/(cμ̂), correlated with realised waits at r = 0.72."],
    keywords: ["queue analytics", "Little's law", "wait time", "abandonment", "crowd counting", "retail operations"],
    evidence: "Discrete-event simulation of ten eight-hour trading days at a two-till checkout",
  },
  {
    slug: "footfall-to-conversion", no: 11, file: "Camvory_Paper_11_Footfall_to_Conversion.pdf", sizeMb: 2.9, topic: "Business impact",
    title: "Party-Level Store Conversion Estimation from Camera Footfall and Point-of-Sale Data: Trajectory-Based Group Detection, Lag-Aligned Attribution and Empirical-Bayes Shrinkage",
    short: "A fairer conversion rate from footfall and POS",
    problem: "Conversion inherits every counting error in its denominator, plus three definitional problems: staff, re-entries and shopping parties that pay once.",
    summary: "Replaces person counts with party counts using trajectory-based group detection, aligns visits and transactions with a dwell-derived lag model, and uses empirical-Bayes shrinkage so small stores can be compared fairly.",
    findings: ["With a true conversion of 30%, the same-bucket ratio ranged from 18.9% to 52.0% across 15-minute buckets; lag-aligned conversion stayed within 27.4–32.4%.", "Shrinkage cut conversion RMSE from 1.79 to 1.44 percentage points across 150 simulated stores.", "Small stores (under 500 parties a week) in the top ten fell from six to four."],
    keywords: ["conversion rate", "group detection", "POS integration", "lag alignment", "empirical Bayes", "store benchmarking"],
    evidence: "Simulated trading day and 150 simulated stores",
  },
  {
    slug: "forecasting-and-staffing", no: 12, file: "Camvory_Paper_12_Forecasting_and_Staffing.pdf", sizeMb: 2.4, topic: "Business impact",
    title: "From Footfall to Rosters: Probabilistic Store-Traffic Forecasting with Gradient-Boosted Quantile Models, Erlang-C Workload Translation and Cost-Optimal Quantile Shift Scheduling",
    short: "Turning footfall forecasts into staff rosters",
    problem: "Staffing is decided weeks ahead, so camera footfall only creates value if it can be forecast and converted into rosters. Traffic is a cleaner demand signal than sales, which are already limited by past staffing.",
    summary: "Presents a pipeline from measured footfall to shifts: global quantile forecasting with calendar, event, promotion and weather features; Erlang C to turn traffic into till and floor requirements; and integer shift scheduling at a cost-optimal quantile.",
    findings: ["Gradient-boosted quantile model WAPE was 14.8%, against 15.8% for Holt–Winters and 20.9% for a seasonal naive baseline.", "Its nominal 80% interval covered only 55.1% of outcomes, indicating the need for conformal recalibration.", "With understaffing cost three times the wage, expected cost was minimised at the 0.75 quantile, matching q = cu/(cu + co)."],
    keywords: ["traffic forecasting", "quantile regression", "Erlang C", "shift scheduling", "workforce planning", "conformal prediction"],
    evidence: "Rolling-origin backtest on three years of synthetic daily store traffic",
  },
  {
    slug: "open-vocabulary-and-vlms", no: 13, file: "Camvory_Paper_13_Open-Vocabulary_and_VLMs.pdf", sizeMb: 2.9, topic: "Emerging AI",
    title: "Open-Vocabulary Detection and Vision–Language Models in Store Analytics: Capabilities, Failure Modes and a Teacher–Student Distillation Architecture for Edge Deployment",
    short: "Where vision–language models help and fail",
    problem: "Footfall detectors recognise only people, yet quality often depends on other objects: mannequins that create false tracks, prams and wheelchairs, baskets that signal intent and uniforms that identify staff.",
    summary: "Reviews open-vocabulary detectors and vision–language models, documents failure modes such as hallucination and weak counting, and proposes a teacher–student architecture where a heavy model proposes labels offline, people verify a confidence band and a small detector runs on the edge.",
    findings: ["A single mannequin detected in 30% of frames contributes 42% of reported occupancy in a zone with five true person-hours per day.", "A 0.74 auto-accept threshold yields 98.8% label precision at about 28 review minutes per 1,000 labels, against about 117 minutes for manual boxes (under stated cost assumptions).", "Reviews Grounding DINO (52.5 AP zero-shot on COCO) and YOLO-World (35.4 AP on LVIS at 52 FPS)."],
    keywords: ["open-vocabulary detection", "vision–language models", "distillation", "mannequin false positives", "edge deployment", "label efficiency"],
    evidence: "Literature review, analytical derivation and a cost model with stated assumptions",
  },
  {
    slug: "shelf-availability", no: 14, file: "Camvory_Paper_14_Shelf_Availability.pdf", sizeMb: 1.6, topic: "Measurement & operations", author: TEAM_AUTHOR,
    title: "On-Shelf Availability from Existing CCTV: Occlusion-Aware Facing Classification with Temporal Median Filtering for Retail Gap Detection",
    short: "Spotting empty shelves from existing cameras",
    problem: "Out-of-stock events lose sales that no transaction log records, and periodic manual audits find them late.",
    summary: "Classifies each configured shelf facing from simple appearance features, ignores facings hidden by shoppers, and takes a temporal median before raising a restocking task.",
    findings: ["As occluded frames rose from 20% to 60%, single-frame gap F1 fell from 94.6% to 89.3%; a five-frame median kept it at 99.7% or above.", "Facings need enough pixels: F1 was 98.6% at 16 px and 78.6% at 5 px.", "The interval between checks and the restocking time, more than further classifier accuracy, govern lost units."],
    keywords: ["on-shelf availability", "out-of-stock detection", "temporal filtering", "occlusion", "legacy CCTV", "replenishment"],
    evidence: "Controlled synthetic benchmark; no claim about field accuracy",
  },
  {
    slug: "checkout-video-pos-alignment", no: 15, file: "Camvory_Paper_15_Checkout_Video_POS_Alignment.pdf", sizeMb: 1.3, topic: "Measurement & operations", author: TEAM_AUTHOR,
    title: "Time-Gated Video–POS Sequence Alignment for Checkout Exception Review: Base Rates, Clock Skew and Cost-Sensitive Alert Thresholds",
    short: "Matching checkout video with the till journal",
    problem: "A camera sees an item cross the counter and the point-of-sale journal records a scan. Reconciling the two can surface transactions worth a second look, but both streams are noisy.",
    summary: "Treats reconciliation as time-gated sequence alignment with clock-offset estimation. Its output can only prioritise human review and must never be treated as evidence of wrongdoing.",
    findings: ["With 2% of transactions truly deviating, alerting on two or more unmatched events gave 17.2% precision and 52.7% recall.", "An uncorrected five-second clock offset cut precision to 2.1%; estimating it from 30 transactions restored it.", "Alignment was not more precise than a simple count difference; its value is locating the unmatched moment."],
    keywords: ["checkout monitoring", "video analytics", "point of sale", "sequence alignment", "base-rate fallacy", "human review"],
    evidence: "Monte Carlo simulation",
  },
  {
    slug: "multi-camera-association", no: 16, file: "Camvory_Paper_16_Multi-Camera_Association.pdf", sizeMb: 1.4, topic: "Counting & tracking", author: TEAM_AUTHOR,
    title: "Topology-Aware Multi-Camera Association: Fusing Appearance and Transit-Time Likelihoods under Global Assignment for In-Store Journey Reconstruction",
    short: "Joining one visit across several cameras",
    problem: "A single camera sees only part of a store, and appearance alone becomes ambiguous as traffic rises and clothing repeats.",
    summary: "Combines an appearance likelihood ratio with transit-time likelihoods over a camera adjacency graph and solves a global assignment.",
    findings: ["Fused association reached 88.5% F1 at ten transitions a minute, against 67.7% for appearance alone and 49.7% for transit time alone.", "A transit model learned from 300 confident matches recovered most of the benefit; one learned from 100 did not help.", "Errors compound: a five-transition journey was fully correct only 54.3% of the time."],
    keywords: ["multi-camera tracking", "re-identification", "camera topology", "spatio-temporal priors", "Hungarian assignment", "customer journey"],
    evidence: "Six-camera simulation",
  },
  {
    slug: "live-occupancy-fusion", no: 17, file: "Camvory_Paper_17_Live_Occupancy_Fusion.pdf", sizeMb: 1.1, topic: "Counting & tracking", author: TEAM_AUTHOR,
    title: "Drift-Corrected Live Occupancy Estimation: Kalman Fusion of Entrance Flow Counts with Camera-Based Density Snapshots",
    short: "Live occupancy that does not drift",
    problem: "Subtracting exits from entries accumulates every counting error, so a small imbalance between the two grows through the day.",
    summary: "Fuses entrance counts with noisy but drift-free camera snapshots of the floor using a Kalman filter.",
    findings: ["Counting alone had a mean absolute error of 21.7 people and snapshots alone 9.2; fusion reduced it to 3.1.", "A biased area sensor cannot be repaired by fusion: at 30% under-estimation it barely beat counting.", "For a capacity alert, fusion raised precision from 40% to 84% at 94% recall."],
    keywords: ["occupancy estimation", "people counting", "Kalman filter", "sensor fusion", "counting drift", "capacity monitoring"],
    evidence: "Simulation",
  },
  {
    slug: "active-learning-adaptation", no: 18, file: "Camvory_Paper_18_Active_Learning.pdf", sizeMb: 1.1, topic: "Emerging AI", author: TEAM_AUTHOR,
    title: "Label-Efficient Adaptation of Retail Detectors to New Stores: Uncertainty–Diversity Active Learning with Source Replay",
    short: "Adapting a detector to a new store with few labels",
    problem: "A detector that works in one store degrades in the next, and labelling every new camera is expensive.",
    summary: "Compares random, uncertainty, diversity and hybrid sampling for choosing which frames to label, with and without replaying source data.",
    findings: ["After 240 labels, random selection reached 93.8% average precision, uncertainty 95.8% and hybrid 95.9%.", "When only 2% of the pool was positive, uncertainty sampling reached 69.3% against 47.3% for random.", "Without replay, precision on the original store fell to 79.1%; replay kept it at 99.5%."],
    keywords: ["active learning", "domain adaptation", "uncertainty sampling", "core-set", "replay", "annotation cost"],
    evidence: "Feature-space simulation, not real imagery",
  },
  {
    slug: "federated-multi-store-learning", no: 19, file: "Camvory_Paper_19_Federated_Learning.pdf", sizeMb: 0.3, topic: "Privacy & trust", author: TEAM_AUTHOR,
    title: "When Does Federation Help? Federated Averaging, Proximal Regularisation and Local Fine-Tuning for Heterogeneous Multi-Store Vision Classifiers under Privacy and Bandwidth Constraints",
    short: "When stores should learn together",
    problem: "Federated learning lets stores train a shared model without sending footage to a central site, but a shared model is not always better than a local one.",
    summary: "Compares local-only training, federated averaging, proximal regularisation and local fine-tuning across different stores, with differential privacy and compressed updates.",
    findings: ["With plenty of local data, local-only training reached 90.2%, federated averaging 81.6% and federation with fine-tuning 87.5%.", "With 10 examples per store the ranking reversed: federation 79.4% against 70.4% for local training.", "Differential privacy (ε ≈ 4.8) cost about two points, and 2-bit updates matched full precision."],
    keywords: ["federated learning", "non-IID data", "personalisation", "differential privacy", "communication compression", "edge training"],
    evidence: "Synthetic 40-store simulation",
  },
  {
    slug: "overhead-fisheye-detection", no: 20, file: "Camvory_Paper_20_Overhead_Fisheye.pdf", sizeMb: 0.9, topic: "Counting & tracking", author: TEAM_AUTHOR,
    title: "Person Detection Geometry in Overhead Fisheye Retail Cameras: Radial Resolution, Oriented Boxes, Floor-Projection Error and Rotation Normalisation",
    short: "Detecting people under ceiling fisheye cameras",
    problem: "One ceiling fisheye camera covers a wide floor, but presents people at every orientation and at very different sizes.",
    summary: "Analyses the equidistant projection model and supports it with rendering and a controlled recognition experiment.",
    findings: ["At a 3.5 m mount, a person appears longest about 2 m from directly below and shrinks to 53 px at 10 m.", "The floor distance covered by one pixel rose from 1.1 to 10.2 cm.", "Accuracy on any orientation was 55.5% trained upright, 90.8% trained with rotations and 100% after rotating each crop upright, on simplified shapes."],
    keywords: ["fisheye camera", "overhead view", "rotated bounding box", "camera calibration", "dewarping", "floor projection"],
    evidence: "Geometric analysis and a synthetic task, not a deployed detector",
  },
  {
    slug: "synthetic-data-recognition", no: 21, file: "Camvory_Paper_21_Synthetic_Data.pdf", sizeMb: 1.4, topic: "Emerging AI", author: TEAM_AUTHOR,
    title: "Domain-Randomised Synthetic Imagery for In-Store Person Recognition: Factor Ablation, Feature-Distribution Distance and the Limits of the Randomisation Envelope",
    short: "Training on synthetic images",
    problem: "Annotated retail footage is costly and privacy-sensitive, while synthetic images are free to label.",
    summary: "Measures which kinds of randomisation close the gap to a target domain, using a parametric image generator.",
    findings: ["Accuracy rose from 70.1% with plain synthetic images to 98.3% with every factor randomised.", "Removing sensor effects cost 14 points, far more than removing any other factor.", "Outside the randomised ranges it fell sharply: 73% under a side occluder and 65% under a 30° rotation."],
    keywords: ["synthetic data", "domain randomisation", "sim-to-real gap", "data augmentation", "Fréchet distance", "privacy-preserving training"],
    evidence: "Both domains are synthetic, so results are an upper bound",
  },
  {
    slug: "in-store-path-analytics", no: 22, file: "Camvory_Paper_22_Path_Analytics.pdf", sizeMb: 1.5, topic: "Space & behaviour", author: TEAM_AUTHOR,
    title: "In-Store Path Analytics from Camera Tracks: Markov Mixture Segmentation, Initialisation Pathologies and Bias from Fragmented Trajectories",
    short: "What shopper paths can and cannot tell you",
    problem: "Zone-to-zone paths can show how shoppers use a store, but only if both the clustering and the tracks can be trusted.",
    summary: "Simulates four visit types as Markov chains over eight zones and compares three ways of segmenting them.",
    findings: ["Simple k-means on time per zone recovered the visit types well (adjusted Rand index 0.93).", "A Markov mixture did poorly from random starts (0.44) and reached 0.96 when seeded by those clusters.", "Broken tracks are damaging: a 20% break chance per step cut agreement from 0.82 to 0.14 and paths reaching the tills from 72% to 51%."],
    keywords: ["customer journey", "path analytics", "Markov chain mixture", "trajectory clustering", "track fragmentation", "k-anonymity"],
    evidence: "Simulation",
  },
  {
    slug: "measuring-layout-changes", no: 23, file: "Camvory_Paper_23_Causal_Layout_Tests.pdf", sizeMb: 1.5, topic: "Business impact", author: TEAM_AUTHOR,
    title: "Measuring the Effect of Store-Layout Changes on Camera-Derived Footfall: Difference-in-Differences, Synthetic Control, Placebo Inference and Statistical Power",
    short: "Did the layout change actually work?",
    problem: "Retailers often judge a layout or display change by comparing footfall before and after it, which also picks up weather, holidays and everything else.",
    summary: "Compares the before-and-after habit with difference-in-differences and synthetic control across 21 simulated stores over 30 weeks.",
    findings: ["For a true 5% lift, error was 17.9 points for before-and-after, 8.1 for difference-in-differences and 5.3 for synthetic control.", "With one treated store, a 5% lift was detected only 9% of the time.", "Single-store pilots are rarely able to support the conclusions drawn from them."],
    keywords: ["causal inference", "difference-in-differences", "synthetic control", "placebo test", "statistical power", "retail experiments"],
    evidence: "Monte Carlo simulation",
  },
  {
    slug: "calibrated-counts", no: 24, file: "Camvory_Paper_24_Calibration_and_Conformal_Counts.pdf", sizeMb: 1.8, topic: "Measurement & operations", author: TEAM_AUTHOR,
    title: "Calibrated Detection Confidence and Conformal Prediction Intervals for Camera-Based People Counting: Post-Hoc Scaling, Box-Size Dependence, Shift and Adaptive Coverage",
    short: "Saying how sure a count is",
    problem: "Occupancy and footfall are usually reported as single numbers, with no indication of how wrong they might be.",
    summary: "Studies how to calibrate detector confidence and attach prediction intervals to per-frame person counts.",
    findings: ["Platt scaling reduced calibration error to 1.05%, while temperature scaling did not help (4.95% against 4.72%).", "Intervals covered 90.6% by day but only 63.3% at night; an adaptive version restored 89.9%.", "Coverage guarantees need monitoring and labelled feedback."],
    keywords: ["confidence calibration", "conformal prediction", "uncertainty quantification", "people counting", "distribution shift", "adaptive inference"],
    evidence: "Simulation",
  },
  {
    slug: "drift-detection-and-rollout", no: 25, file: "Camvory_Paper_25_Drift_Detection_and_Rollout.pdf", sizeMb: 2.2, topic: "Measurement & operations", author: TEAM_AUTHOR,
    title: "Drift Detection and Safe Model Rollout for Camera Fleets: Image Health Statistics, Change-Point Charts, Multiplicity Control and Sequential Canary Testing",
    short: "Catching model drift and releasing safely",
    problem: "A video-analytics model that was accurate at installation can degrade without any error message.",
    summary: "Studies how to notice degradation across a camera fleet and how to replace a model without taking undue risk.",
    findings: ["No single image statistic caught all three rendered faults.", "Shared fleet variation raised false alarms from 6% to 71%; subtracting the fleet median removed the effect.", "Repeatedly peeking at a canary test promoted an equivalent model 29% of the time; a sequential test held it to 4%."],
    keywords: ["model drift", "change-point detection", "CUSUM", "canary release", "sequential testing", "MLOps"],
    evidence: "Rendered images and Monte Carlo simulation",
  },
];

export const paperNumber = (n: number) => `Vol. 1, No. ${n}`;
export const getPaper = (slug: string | undefined) => researchPapers.find((p) => p.slug === slug);

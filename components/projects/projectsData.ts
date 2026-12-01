export type Category = "Systems" | "Machine learning" | "Vision";
export type ProjectId = "futurestack" | "driftsense" | "realitydiff" | "biochem";

export interface Reading {
  label: string;
  metrics: [string, string][];
  interpretation: string;
}

export interface Project {
  id: ProjectId;
  title: string;
  field: string;
  category: Category;
  repository: string;
  evidence: string;
  technologies: string[];
  summary: string;
  question: string;
  challenge: string;
  architecture: string;
  outcome: string;
  image: string;
  imageAlt: string;
  screenshot: string;
  screenshotAlt: string;
  demoTitle: string;
  demoContext: string;
  readings?: Reading[];
}

const github = "https://github.com/IkhlasQass19";

export const projects: Project[] = [
  {
    id: "futurestack",
    title: "FutureStack AI",
    field: "Architecture simulation",
    category: "Systems",
    repository: `${github}/FutureStack-AI`,
    evidence: `${github}/FutureStack-AI/blob/main/docs/demo.md`,
    technologies: ["LangGraph", "SimPy", "FastAPI"],
    summary: "Replay the same traffic against two architectures to see where requests queue, what fails and what extra capacity costs.",
    question: "When ticket demand triples, where should the next dollar of infrastructure spend go?",
    challenge: "A change in traffic can disguise the effect of a design change. The workbench preserves versioned dependency graphs and replays exactly the same offered workload against both versions.",
    architecture: "LangGraph turns a brief into a reviewable design. NetworkX checks the dependencies, then SimPy steps through arrivals, queues and service capacity. A Next.js workbench exposes the assumptions behind each run.",
    outcome: "At the simulated month-24 horizon, increasing the database from one replica to three reduced foreground failures from 396 to zero across 864 requests. Modeled monthly cost rose from $220 to $380. The result depends on each replica contributing independent processing capacity.",
    image: "futurestack",
    imageAlt: "FutureStack ticketing dependency graph with a database outage highlighted",
    screenshot: "futurestack",
    screenshotAlt: "FutureStack architecture workbench with a ticketing graph, workload controls and impact analysis",
    demoTitle: "Change the replica count",
    demoContext: "Explore the two recorded ticketing runs. Each offered 864 requests at 72 requests per second over 12 simulated seconds.",
    readings: [
      { label: "1 replica", metrics: [["Foreground failures", "396"], ["Successful-request p95", "991.89 ms"], ["Modeled monthly cost", "$220"]], interpretation: "The single modeled database exhausted its processing capacity during the traffic surge." },
      { label: "3 replicas", metrics: [["Foreground failures", "0"], ["Successful-request p95", "113.00 ms"], ["Modeled monthly cost", "$380"]], interpretation: "Two extra pools of processing slots cleared the modeled queue. A component-wide database outage could still interrupt all three." },
    ],
  },
  {
    id: "driftsense",
    title: "DriftSense AI",
    field: "Predictive maintenance",
    category: "Machine learning",
    repository: `${github}/DriftSense-AI`,
    evidence: `${github}/DriftSense-AI/blob/main/reports/results.md`,
    technologies: ["FastAPI", "scikit-learn", "SHAP"],
    summary: "Catch a change in how sensors move together, even when each reading stays inside its usual range.",
    question: "Can a simulated engine show an early sign of failure while every sensor still looks normal?",
    challenge: "A useful alarm needs a lead time and a known false-alarm cost. Splitting by engine keeps readings from the same operating life out of both training and testing.",
    architecture: "A FastAPI service replays NASA C-MAPSS telemetry one cycle at a time. Calibrated single-sensor limits and a joint-distance rule run alongside failure-risk and remaining-life models. The dashboard connects a warning with its sensor history.",
    outcome: "At cycle 137, the joint detector flagged engine 28 with 28 cycles until simulated failure. Across 20 held-out engines, it added 39 within-horizon alarms over five engines and 80 outside-horizon alarms missed by individual limits.",
    image: "driftsense",
    imageAlt: "Cutaway turbofan engine from the DriftSense dashboard",
    screenshot: "driftsense-monitor",
    screenshotAlt: "DriftSense engine replay dashboard with time-series sensor readings and prediction drivers",
    demoTitle: "Inspect the warning",
    demoContext: "Compare both detectors on the same recorded reading from engine 28, cycle 137. Each detector uses its own units and threshold.",
    readings: [
      { label: "Individual limits", metrics: [["Largest absolute z-score", "3.18"], ["Alarm threshold", "4.28"], ["Decision", "In range"]], interpretation: "Every individual sensor remained inside its calibrated limit." },
      { label: "Joint distance", metrics: [["Squared joint distance", "44.36"], ["Alarm threshold", "41.05"], ["Decision", "Warning"]], interpretation: "The combination of sensor readings crossed its joint threshold 28 cycles before the recorded simulated failure." },
    ],
  },
  {
    id: "realitydiff",
    title: "RealityDiff AI",
    field: "Visual change detection",
    category: "Vision",
    repository: `${github}/RealityDiff-AI`,
    evidence: `${github}/RealityDiff-AI/blob/main/evaluation/results/coco.md`,
    technologies: ["OpenCV", "PyTorch", "FastAPI"],
    summary: "Trace a reported change between two photographs back to the object, its mask and its position.",
    question: "What actually changed between two captures of the same scene?",
    challenge: "A darker exposure changes many pixels at once. The pipeline must align the images and decide which objects persist across captures before assigning a move, addition or removal.",
    architecture: "The CPU demo matches colored calibration markers. The optional learned pipeline combines YOLO detections, Segment Anything masks and OpenCLIP embeddings. A finding ID connects each reported change to its visual evidence.",
    outcome: "On eight controlled edits of two COCO photographs, the learned pipeline scored 0.889 F1 on the pair-level change flag and 0.308 on correctly typed, localized events. The second score captures the harder task of explaining exactly what changed.",
    image: "reality-after",
    imageAlt: "Calibration-board capture with a blue circle, green rectangle and relocated pink circle",
    screenshot: "reality-workbench",
    screenshotAlt: "RealityDiff workbench showing the divider between two calibration-board captures and their inspection findings",
    demoTitle: "Compare the captures",
    demoContext: "Drag the divider across the bundled calibration board. The later capture is darker. The pink circle moved, the orange triangle disappeared and a blue circle appeared.",
  },
  {
    id: "biochem",
    title: "BioChem Atlas AI",
    field: "Scientific machine learning",
    category: "Machine learning",
    repository: `${github}/Biochem-atlas`,
    evidence: `${github}/Biochem-atlas/blob/main/docs/modeling.md`,
    technologies: ["RDKit", "PyTorch", "Next.js"],
    summary: "Compare four ways to predict aqueous solubility, using the same chemically grouped test set.",
    question: "How well does a molecular graph predict solubility on a held-out group of structures?",
    challenge: "Closely related molecules can make a random test split look deceptively easy. The split groups equal scaffolds and highly similar fingerprints, then reserves separate validation, calibration and test partitions.",
    architecture: "RDKit standardizes the structures and computes descriptors and fingerprints. Three baselines and a bond-aware graph network share a split manifest. FastAPI serves the evaluated predictions and intervals to the explorer.",
    outcome: "On 111 held-out structures, the graph model had the lowest mean absolute error at 0.708 log₁₀(mol/L). Its nominal 90% intervals covered 104 of those structures. These measurements apply to this split and seed.",
    image: "biochem",
    imageAlt: "Molecular surface and highlighted chemical structure from BioChem Atlas",
    screenshot: "biochem-dashboard",
    screenshotAlt: "BioChem Atlas research dashboard with its molecular library, split design and model evaluation",
    demoTitle: "Compare the models",
    demoContext: "Select a model to inspect its stored test results on the same 111 structures. Mean absolute error and root mean squared error are measured in log₁₀(mol/L).",
    readings: [
      { label: "Training mean", metrics: [["Mean absolute error", "2.061"], ["Root mean squared error", "2.628"], ["Interval coverage", "83.8%"]], interpretation: "This baseline predicts one value for every structure, using the average measured response in training." },
      { label: "Ridge", metrics: [["Mean absolute error", "0.903"], ["Root mean squared error", "1.254"], ["Interval coverage", "91.0%"]], interpretation: "A linear regressor models solubility from five standardized molecular descriptors." },
      { label: "Random forest", metrics: [["Mean absolute error", "1.543"], ["Root mean squared error", "1.911"], ["Interval coverage", "86.5%"]], interpretation: "The forest uses Morgan fingerprints to represent local molecular neighborhoods." },
      { label: "Graph network", metrics: [["Mean absolute error", "0.708"], ["Root mean squared error", "0.886"], ["Interval coverage", "93.7%"]], interpretation: "The bond-aware graph network produced the lowest measured error on this held-out split." },
    ],
  },
];

export const projectAsset = (name: string) => `./projects/${name}.webp`;

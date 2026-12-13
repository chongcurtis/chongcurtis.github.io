import React from "react";
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

interface Backend {
    key: string;
    name: string;
    color: string;
}

const BACKENDS: Backend[] = [
    { key: "semsketch", name: "SemSketch", color: "#FF947D" },
    { key: "vulture", name: "Vulture", color: "#66ccff" },
    { key: "convpaint", name: "Convpaint", color: "#9ca3af" },
];

interface Metric {
    key: string;
    name: string;
    description: string;
    domain: [number, number];
}

const METRICS: Metric[] = [
    {
        key: "topline",
        name: "Topline score",
        description: "0.5 × mIoU + 0.4 × boundary mIoU + 0.1 × island score",
        domain: [20, 90],
    },
    {
        key: "mIoU",
        name: "mIoU",
        description: "Mean intersection over union across classes",
        domain: [40, 90],
    },
    {
        key: "boundaryIoU",
        name: "Boundary mIoU",
        description: "mIoU restricted to the pixels near class boundaries",
        domain: [10, 80],
    },
    {
        key: "islandScore",
        name: "Island score",
        description:
            "Expected over predicted count of small isolated regions, capped at 100 (fewer speckles is better)",
        domain: [0, 100],
    },
];

// scores for rounds 1-5, keyed by backend
type RoundScores = Record<string, number[]>;

interface Dataset {
    name: string;
    numImages?: number;
    // keyed by metric
    scores: Record<string, RoundScores>;
}

const DATASETS: Dataset[] = [
    {
        // equal weight per dataset
        name: "Mean",
        scores: {
            topline: {
                semsketch: [52.0, 62.5, 66.2, 68.9, 70.6],
                convpaint: [34.2, 41.2, 45.3, 48.4, 50.9],
                vulture: [40.3, 46.0, 51.1, 55.3, 57.7],
            },
            mIoU: {
                semsketch: [67.3, 78.0, 81.1, 83.4, 84.6],
                convpaint: [50.1, 58.9, 63.7, 67.4, 70.3],
                vulture: [54.6, 62.0, 68.4, 72.7, 75.2],
            },
            boundaryIoU: {
                semsketch: [36.7, 47.8, 51.8, 55.4, 57.6],
                convpaint: [21.6, 27.8, 31.7, 34.6, 37.3],
                vulture: [27.1, 32.6, 37.6, 41.9, 44.5],
            },
            islandScore: {
                semsketch: [36.9, 43.8, 48.8, 50.8, 52.8],
                convpaint: [5.2, 6.5, 7.7, 8.5, 8.5],
                vulture: [22.0, 19.7, 19.2, 21.4, 23.3],
            },
        },
    },
    {
        name: "MedScribble",
        numImages: 28,
        scores: {
            topline: {
                semsketch: [42.9, 54.8, 59.9, 64.2, 66.1],
                convpaint: [45.7, 47.6, 50.0, 52.4, 55.1],
                vulture: [35.8, 39.4, 43.0, 48.0, 52.3],
            },
            mIoU: {
                semsketch: [62.6, 78.2, 84.2, 87.0, 88.8],
                convpaint: [66.7, 69.1, 72.9, 76.0, 79.4],
                vulture: [51.2, 57.3, 63.5, 69.5, 74.4],
            },
            boundaryIoU: {
                semsketch: [23.8, 33.3, 36.3, 41.3, 43.2],
                convpaint: [29.6, 29.5, 30.5, 32.0, 34.7],
                vulture: [19.5, 22.0, 25.9, 28.9, 32.1],
            },
            islandScore: {
                semsketch: [21.3, 23.6, 33.0, 42.0, 44.3],
                convpaint: [4.8, 12.9, 13.6, 16.0, 15.1],
                vulture: [24.5, 19.7, 9.4, 16.5, 22.1],
            },
        },
    },
    {
        name: "MetalDAM",
        numImages: 42,
        scores: {
            topline: {
                semsketch: [72.0, 77.9, 79.9, 80.9, 81.7],
                convpaint: [36.9, 45.9, 50.0, 53.4, 55.3],
                vulture: [67.3, 70.4, 72.5, 74.6, 75.4],
            },
            mIoU: {
                semsketch: [76.2, 82.4, 84.4, 85.4, 86.1],
                convpaint: [46.1, 55.8, 60.0, 63.7, 65.9],
                vulture: [74.6, 77.5, 79.5, 81.4, 82.6],
            },
            boundaryIoU: {
                semsketch: [64.1, 72.0, 74.9, 76.3, 77.3],
                convpaint: [33.3, 43.8, 48.8, 52.3, 54.3],
                vulture: [62.9, 68.1, 70.4, 72.6, 73.4],
            },
            islandScore: {
                semsketch: [82.4, 78.8, 76.9, 77.5, 77.4],
                convpaint: [5.2, 5.0, 5.1, 6.0, 6.6],
                vulture: [48.7, 43.9, 46.0, 48.8, 47.5],
            },
        },
    },
    {
        name: "Ni Superalloys",
        numImages: 23,
        scores: {
            topline: {
                semsketch: [64.1, 74.9, 77.5, 79.0, 79.9],
                convpaint: [29.7, 39.5, 44.6, 47.1, 49.7],
                vulture: [31.7, 41.2, 50.0, 55.0, 57.8],
            },
            mIoU: {
                semsketch: [78.6, 84.7, 85.5, 87.0, 87.5],
                convpaint: [43.9, 56.4, 62.7, 65.7, 68.6],
                vulture: [45.4, 57.4, 68.0, 72.6, 75.1],
            },
            boundaryIoU: {
                semsketch: [50.9, 64.2, 67.0, 69.5, 70.6],
                convpaint: [19.0, 27.7, 32.6, 35.1, 38.0],
                vulture: [20.5, 29.7, 38.2, 44.2, 47.5],
            },
            islandScore: {
                semsketch: [44.9, 68.5, 79.5, 77.3, 79.7],
                convpaint: [1.5, 2.1, 2.4, 2.0, 2.3],
                vulture: [7.5, 6.2, 7.5, 9.9, 12.0],
            },
        },
    },
    {
        name: "Environmental Barrier Coatings",
        numImages: 24,
        scores: {
            topline: {
                semsketch: [37.1, 49.6, 54.9, 58.5, 61.7],
                convpaint: [27.8, 37.2, 41.0, 45.0, 47.9],
                vulture: [25.7, 32.2, 36.8, 42.5, 44.6],
            },
            mIoU: {
                semsketch: [55.3, 69.2, 73.1, 75.7, 77.6],
                convpaint: [44.7, 57.0, 61.3, 65.5, 68.7],
                vulture: [42.5, 52.2, 57.5, 63.3, 65.1],
            },
            boundaryIoU: {
                semsketch: [22.8, 35.8, 43.1, 48.4, 53.1],
                convpaint: [13.6, 21.6, 25.8, 30.5, 33.7],
                vulture: [11.0, 15.0, 19.7, 26.7, 29.4],
            },
            islandScore: {
                semsketch: [2.9, 7.2, 11.3, 13.3, 16.4],
                convpaint: [0.3, 0.5, 0.7, 0.9, 0.9],
                vulture: [0.9, 1.0, 1.6, 1.9, 2.4],
            },
        },
    },
    {
        name: "CSEM",
        numImages: 32,
        scores: {
            topline: {
                semsketch: [44.0, 55.3, 58.7, 61.9, 63.6],
                convpaint: [31.0, 35.7, 41.0, 44.0, 46.5],
                vulture: [41.2, 47.1, 53.3, 56.2, 58.6],
            },
            mIoU: {
                semsketch: [63.8, 75.5, 78.5, 81.9, 82.8],
                convpaint: [48.9, 56.0, 61.9, 66.0, 69.0],
                vulture: [59.3, 65.9, 73.4, 76.7, 78.8],
            },
            boundaryIoU: {
                semsketch: [22.0, 33.6, 37.8, 41.4, 43.9],
                convpaint: [12.7, 16.4, 20.9, 23.2, 25.6],
                vulture: [21.7, 28.4, 33.8, 37.0, 39.9],
            },
            islandScore: {
                semsketch: [32.9, 40.6, 43.2, 43.6, 46.0],
                convpaint: [14.1, 11.8, 16.7, 17.4, 17.8],
                vulture: [28.6, 27.8, 31.7, 29.9, 32.3],
            },
        },
    },
];

const TOTAL_NUM_IMAGES = DATASETS.reduce((total, d) => total + (d.numImages ?? 0), 0);

// recharts wants one row per x value: [{ round: 1, semsketch: 67.1, ... }, ...]
function toChartRows(scores: RoundScores) {
    const numRounds = scores[BACKENDS[0].key].length;
    return Array.from({ length: numRounds }, (_, i) => {
        const row: Record<string, number> = { round: i + 1 };
        for (const { key } of BACKENDS) {
            row[key] = scores[key][i];
        }
        return row;
    });
}

interface Ablation {
    key: string;
    name: string;
}

interface AblationGroup {
    title: string;
    ablations: Ablation[];
}

// rows are named by who gets to see the user's strokes; “Astra only” is the configuration plotted above
const ABLATION_GROUPS: AblationGroup[] = [
    {
        title: "All embedders + ImageGen",
        ablations: [
            { key: "strokesShown", name: "Astra and ImageGen" },
            { key: "strokesHidden", name: "Astra only" },
            { key: "imageOnly6to9", name: "Neither*" },
            { key: "noPriors", name: "No ImageGen embedding" },
        ],
    },
    {
        title: "ImageGen only",
        ablations: [
            { key: "priorsOnlyStrokesShown", name: "Astra and ImageGen" },
            { key: "priorsOnlyStrokesHidden", name: "Astra only" },
            { key: "priorsOnlyImageOnly6to9", name: "Neither*" },
        ],
    },
];

// final-round (R5) scores in METRICS order, keyed by dataset name then ablation
const ABLATION_SCORES: Record<string, Record<string, number[]>> = {
    // equal weight per dataset
    Mean: {
        strokesShown: [70.1, 84.3, 57.1, 51.2],
        strokesHidden: [70.6, 84.6, 57.6, 52.8],
        imageOnly6to9: [69.4, 83.8, 56.2, 50.7],
        noPriors: [66.9, 82.3, 53.2, 44.4],
        priorsOnlyStrokesShown: [64.7, 80.8, 51.8, 36.1],
        priorsOnlyStrokesHidden: [65.3, 81.2, 52.8, 35.6],
        priorsOnlyImageOnly6to9: [61.3, 78.2, 47.7, 31.1],
    },
    MedScribble: {
        strokesShown: [64.8, 88.1, 42.5, 37.6],
        strokesHidden: [66.1, 88.8, 43.2, 44.3],
        imageOnly6to9: [64.0, 87.2, 40.9, 39.9],
        noPriors: [60.7, 84.8, 37.8, 31.6],
        priorsOnlyStrokesShown: [65.5, 88.0, 43.3, 42.5],
        priorsOnlyStrokesHidden: [62.6, 85.7, 41.7, 30.8],
        priorsOnlyImageOnly6to9: [56.8, 82.3, 33.9, 21.1],
    },
    MetalDAM: {
        strokesShown: [81.4, 85.8, 76.9, 77.6],
        strokesHidden: [81.7, 86.1, 77.3, 77.4],
        imageOnly6to9: [81.5, 85.9, 77.2, 76.2],
        noPriors: [81.2, 85.7, 76.9, 75.1],
        priorsOnlyStrokesShown: [68.1, 76.6, 66.0, 33.8],
        priorsOnlyStrokesHidden: [69.3, 78.0, 67.4, 33.1],
        priorsOnlyImageOnly6to9: [67.8, 76.4, 65.7, 33.2],
    },
    "Ni Superalloys": {
        strokesShown: [79.5, 87.1, 70.2, 78.7],
        strokesHidden: [79.9, 87.5, 70.6, 79.7],
        imageOnly6to9: [79.2, 86.9, 69.8, 78.2],
        noPriors: [75.3, 85.9, 66.3, 57.7],
        priorsOnlyStrokesShown: [78.0, 86.4, 68.5, 73.6],
        priorsOnlyStrokesHidden: [79.8, 87.4, 70.0, 80.6],
        priorsOnlyImageOnly6to9: [76.9, 85.7, 67.8, 69.5],
    },
    "Environmental Barrier Coatings": {
        strokesShown: [61.6, 77.8, 52.8, 16.1],
        strokesHidden: [61.7, 77.6, 53.1, 16.4],
        imageOnly6to9: [59.4, 76.2, 49.7, 14.0],
        noPriors: [54.9, 73.3, 42.1, 13.6],
        priorsOnlyStrokesShown: [56.6, 75.5, 46.8, 2.0],
        priorsOnlyStrokesHidden: [58.3, 76.7, 49.4, 2.1],
        priorsOnlyImageOnly6to9: [48.8, 68.4, 36.3, 1.4],
    },
    CSEM: {
        strokesShown: [63.3, 82.6, 43.5, 46.1],
        strokesHidden: [63.6, 82.8, 43.9, 46.0],
        imageOnly6to9: [63.1, 82.5, 43.3, 45.3],
        noPriors: [62.5, 81.9, 42.8, 44.2],
        priorsOnlyStrokesShown: [55.5, 77.6, 34.4, 28.8],
        priorsOnlyStrokesHidden: [56.7, 78.5, 35.7, 31.4],
        priorsOnlyImageOnly6to9: [56.1, 78.2, 34.9, 30.5],
    },
};

interface AblationsTableProps {
    datasetName: string;
    selectedMetricIdx: number;
}

function AblationsTable({ datasetName, selectedMetricIdx }: AblationsTableProps) {
    const scores = ABLATION_SCORES[datasetName];
    // every metric is higher-is-better; ties are all bolded
    const best = METRICS.map((_, i) => Math.max(...Object.values(scores).map((row) => row[i])));
    return (
        <div className="mt-4 overflow-x-auto">
            <p>Our ablations explain: what makes the ImageGen embedding work?</p>
            <ul className="mt-2 list-disc space-y-1 pl-8 text-sm">
                <li>The ImageGen embedding raises the mean topline score from 66.9 to 70.6.</li>
                <li>
                    The strokes matter because they help Astra describe the right textures. Without
                    them, the ImageGen embedding on its own drops from 65.3 to 61.3.
                </li>
                <li>Showing ImageGen the strokes as well doesn’t help.</li>
            </ul>
            <table className="mt-4 w-full text-left text-sm">
                <thead>
                    <tr className="border-b-2 border-gray-300">
                        <th className="py-2 pr-4">Classifier uses</th>
                        <th className="py-2 pr-4">Strokes shown to</th>
                        {METRICS.map(({ key, name }, i) => (
                            <th
                                key={key}
                                className={`whitespace-nowrap py-2 pl-4 text-right ${
                                    i === selectedMetricIdx ? "text-sleepover-primary" : ""
                                }`}
                            >
                                {name} ↑
                            </th>
                        ))}
                    </tr>
                </thead>
                {ABLATION_GROUPS.map(({ title, ablations }) => (
                    <tbody key={title} className="border-b-2 border-gray-300">
                        {ablations.map(({ key, name }, rowIdx) => (
                            <tr key={key} className="border-b border-gray-200">
                                {rowIdx === 0 && (
                                    <th rowSpan={ablations.length} className="py-2 pr-4 align-top">
                                        {title}
                                    </th>
                                )}
                                <td className="py-2 pr-4">{name}</td>
                                {scores[key].map((score, i) => (
                                    <td
                                        key={METRICS[i].key}
                                        className={`py-2 pl-4 text-right tabular-nums ${
                                            score === best[i] ? "font-bold" : ""
                                        }`}
                                    >
                                        {score.toFixed(1)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                ))}
            </table>
            <p className="mt-2 text-sm text-gray-500">
                Scores after the final scribble round (round 5), one seed.
            </p>
            <p className="mt-2 text-sm text-gray-500">
                * <span className="font-bold">Neither:</span> nobody sees the user’s strokes. Astra
                is given only the image (no strokes or class names) and chooses 6–9 textures to
                describe on its own.
            </p>
        </div>
    );
}

interface PillTabsProps {
    names: string[];
    selectedIdx: number;
    onSelect: (idx: number) => void;
}

function PillTabs({ names, selectedIdx, onSelect }: PillTabsProps) {
    return (
        <div className="flex flex-wrap gap-2">
            {names.map((name, i) => (
                <button
                    key={name}
                    onClick={() => onSelect(i)}
                    className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                        i === selectedIdx
                            ? "border-sleepover-primary bg-sleepover-primary text-white"
                            : "border-gray-300 text-gray-600 hover:border-sleepover-primary"
                    }`}
                >
                    {name}
                </button>
            ))}
        </div>
    );
}

// score vs. scribble round for each backend, with tabs to switch the metric and the dataset (or their mean)
export const ScalingPlot = ({ children }: { children: React.ReactNode }) => {
    const [metricIdx, setMetricIdx] = React.useState(0);
    const [datasetIdx, setDatasetIdx] = React.useState(0);
    const [showAblations, setShowAblations] = React.useState(false);
    const metric = METRICS[metricIdx];
    const dataset = DATASETS[datasetIdx];

    return (
        <div className="fade-in-on-scroll mt-8">
            <p className="mb-1 text-sm text-gray-500">Metric</p>
            <PillTabs
                names={METRICS.map((m) => m.name)}
                selectedIdx={metricIdx}
                onSelect={setMetricIdx}
            />
            <div className="mt-3">
                <p className="mb-1 text-sm text-gray-500">Dataset</p>
                <PillTabs
                    names={DATASETS.map((d) => d.name)}
                    selectedIdx={datasetIdx}
                    onSelect={setDatasetIdx}
                />
            </div>
            <p className="mt-3 text-sm text-gray-500">
                {metric.description}.{" "}
                {dataset.numImages === undefined
                    ? `Mean across the 5 test datasets (${TOTAL_NUM_IMAGES} images, equal weight per dataset)`
                    : `${dataset.numImages} images`}
            </p>
            <div className="mt-2">
                <ResponsiveContainer width="100%" height={320}>
                    <LineChart
                        data={toChartRows(dataset.scores[metric.key])}
                        margin={{ top: 10, right: 20, bottom: 20, left: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="round"
                            label={{ value: "Scribble round", position: "insideBottom", offset: -10 }}
                        />
                        <YAxis
                            domain={metric.domain}
                            label={{
                                value: metric.name,
                                angle: -90,
                                position: "insideLeft",
                                offset: 10,
                            }}
                        />
                        <Tooltip
                            labelFormatter={(round) => `Round ${round}`}
                            formatter={(value: number) => value.toFixed(1)}
                        />
                        <Legend verticalAlign="top" height={30} />
                        {BACKENDS.map(({ key, name, color }) => (
                            <Line
                                key={key}
                                type="monotone"
                                dataKey={key}
                                name={name}
                                stroke={color}
                                strokeWidth={key === "semsketch" ? 3 : 2}
                                dot={{ r: 3 }}
                                isAnimationActive={false}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            {children}
            <button
                onClick={() => setShowAblations(!showAblations)}
                aria-expanded={showAblations}
                className="mt-6 flex items-center gap-2 text-xl font-bold hover:text-sleepover-primary"
            >
                <span className="text-sm">{showAblations ? "▼" : "▶"}</span>
                Ablations
            </button>
            {showAblations && (
                <AblationsTable datasetName={dataset.name} selectedMetricIdx={metricIdx} />
            )}
        </div>
    );
};

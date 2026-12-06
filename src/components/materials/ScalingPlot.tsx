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
    isDashed?: boolean;
}

const BACKENDS: Backend[] = [
    { key: "semsketch", name: "SemSketch + imggen 2.5", color: "#FF947D" },
    { key: "semsketchNoPriors", name: "SemSketch, no priors", color: "#FF947D", isDashed: true },
    { key: "vulture", name: "Vulture", color: "#66ccff" },
    { key: "convpaint", name: "Convpaint", color: "#9ca3af" },
];

// scores for rounds 1-5, keyed by backend
type RoundScores = Record<string, number[]>;

interface Dataset {
    name: string;
    numImages?: number;
    scores: RoundScores;
}

const DATASETS: Dataset[] = [
    {
        // equal weight per dataset
        name: "Mean",
        scores: {
            semsketch: [67.1, 78.1, 80.9, 83.2, 84.3],
            semsketchNoPriors: [61.8, 73.9, 77.8, 80.6, 82.3],
            convpaint: [50.1, 58.9, 63.7, 67.4, 70.3],
            vulture: [54.6, 62.0, 68.4, 72.7, 75.2],
        },
    },
    {
        name: "MedScribble",
        numImages: 28,
        scores: {
            semsketch: [61.6, 78.7, 84.3, 86.8, 88.1],
            semsketchNoPriors: [54.4, 70.6, 77.9, 81.0, 84.8],
            convpaint: [66.7, 69.1, 72.9, 76.0, 79.4],
            vulture: [51.2, 57.3, 63.5, 69.5, 74.4],
        },
    },
    {
        name: "MetalDAM",
        numImages: 42,
        scores: {
            semsketch: [76.2, 81.9, 84.0, 85.2, 85.8],
            semsketchNoPriors: [76.3, 81.7, 84.0, 85.2, 85.7],
            convpaint: [46.1, 55.8, 60.0, 63.7, 65.9],
            vulture: [74.6, 77.5, 79.5, 81.4, 82.6],
        },
    },
    {
        name: "Ni Superalloys",
        numImages: 23,
        scores: {
            semsketch: [78.1, 84.1, 85.4, 86.5, 87.1],
            semsketchNoPriors: [67.6, 80.2, 82.7, 84.9, 85.9],
            convpaint: [43.9, 56.4, 62.7, 65.7, 68.6],
            vulture: [45.4, 57.4, 68.0, 72.6, 75.1],
        },
    },
    {
        name: "Environmental Barrier Coatings",
        numImages: 24,
        scores: {
            semsketch: [55.8, 69.9, 72.3, 75.8, 77.8],
            semsketchNoPriors: [48.9, 62.8, 67.3, 71.1, 73.3],
            convpaint: [44.7, 57.0, 61.3, 65.5, 68.7],
            vulture: [42.5, 52.2, 57.5, 63.3, 65.1],
        },
    },
    {
        name: "CSEM",
        numImages: 32,
        scores: {
            semsketch: [63.6, 75.5, 78.3, 81.6, 82.6],
            semsketchNoPriors: [62.0, 74.0, 77.3, 80.8, 81.9],
            convpaint: [48.9, 56.0, 61.9, 66.0, 69.0],
            vulture: [59.3, 65.9, 73.4, 76.7, 78.8],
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

// score vs. scribble round for each backend, with tabs to switch between the mean and each dataset
export const ScalingPlot = () => {
    const [selectedIdx, setSelectedIdx] = React.useState(0);
    const dataset = DATASETS[selectedIdx];

    return (
        <div className="fade-in-on-scroll mt-8">
            <div className="flex flex-wrap gap-2">
                {DATASETS.map((d, i) => (
                    <button
                        key={d.name}
                        onClick={() => setSelectedIdx(i)}
                        className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                            i === selectedIdx
                                ? "border-sleepover-primary bg-sleepover-primary text-white"
                                : "border-gray-300 text-gray-600 hover:border-sleepover-primary"
                        }`}
                    >
                        {d.name}
                    </button>
                ))}
            </div>
            <p className="mt-3 text-sm text-gray-500">
                {dataset.numImages === undefined
                    ? `Mean across the 5 test datasets (${TOTAL_NUM_IMAGES} images, equal weight per dataset)`
                    : `${dataset.numImages} images`}
            </p>
            <div className="mt-2">
                <ResponsiveContainer width="100%" height={320}>
                    <LineChart
                        data={toChartRows(dataset.scores)}
                        margin={{ top: 10, right: 20, bottom: 20, left: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="round"
                            tickFormatter={(round) => `R${round}`}
                            label={{ value: "Scribble round", position: "insideBottom", offset: -10 }}
                        />
                        <YAxis
                            domain={[40, 90]}
                            label={{ value: "mIoU", angle: -90, position: "insideLeft", offset: 10 }}
                        />
                        <Tooltip
                            labelFormatter={(round) => `Round ${round}`}
                            formatter={(value: number) => value.toFixed(1)}
                        />
                        <Legend verticalAlign="top" height={30} />
                        {BACKENDS.map(({ key, name, color, isDashed }) => (
                            <Line
                                key={key}
                                type="monotone"
                                dataKey={key}
                                name={name}
                                stroke={color}
                                strokeDasharray={isDashed ? "6 4" : undefined}
                                strokeWidth={key === "semsketch" ? 3 : 2}
                                dot={{ r: 3 }}
                                isAnimationActive={false}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

import { initAnimations, NORMAL_ANIMATION_TRIGGER_DECIMAL } from "@/common/animations";
import React from "react";
import { FrameSlider } from "@/components/materials/FrameSlider";
import { ScalingPlot } from "@/components/materials/ScalingPlot";

const linkClassName =
    "underline decoration-sleepover-secondary underline-offset-2 hover:decoration-wavy";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" className={linkClassName}>
            {children}
        </a>
    );
}

const END_TO_END_METRICS = ["mIoU ↑", "Dice ↑", "Boundary IoU ↑", "Island ratio ↓"];
const END_TO_END_RESULTS = [
    {
        tool: "SemSketch + ImgGen 2.5 priors",
        isBest: true,
        values: ["0.804 ± 0.027", "0.880 ± 0.019", "0.556 ± 0.052", "1.86 ± 0.83"],
    },
    {
        tool: "SemSketch, no priors",
        values: ["0.770 ± 0.032", "0.855 ± 0.025", "0.491 ± 0.049", "3.37 ± 1.21"],
    },
    {
        tool: "Vulture",
        values: ["0.623 ± 0.042", "0.747 ± 0.036", "0.309 ± 0.043", "14.44 ± 3.47"],
    },
    {
        tool: "Convpaint",
        values: ["0.591 ± 0.046", "0.720 ± 0.040", "0.297 ± 0.033", "90.96 ± 26.65"],
    },
];

function EndToEndResultsTable() {
    return (
        <div className="fade-in-on-scroll mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b-2 border-gray-300">
                        <th className="py-2 pr-4">Tool</th>
                        {END_TO_END_METRICS.map((metric) => (
                            <th key={metric} className="whitespace-nowrap py-2 pr-4">
                                {metric}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {END_TO_END_RESULTS.map(({ tool, isBest, values }) => (
                        <tr
                            key={tool}
                            className={`border-b border-gray-200 ${isBest ? "font-bold" : ""}`}
                        >
                            <td className="py-2 pr-4">{tool}</td>
                            {values.map((value, i) => (
                                <td
                                    key={END_TO_END_METRICS[i]}
                                    className="whitespace-nowrap py-2 pr-4"
                                >
                                    {value}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className="mt-2 text-sm text-gray-500">
                Mean ± 95% Student t interval over 23 human annotations, split roughly evenly
                among 3 annotators. Island ratio is the number of connected components in the
                predicted mask relative to the number in the target mask (closer to 1 is better).
            </p>
        </div>
    );
}

const MAX_SCRIBBLE_PCT = 5;
const SCRIBBLE_DIR = "/materials/semsketch";
const AUTOPLAY_INTERVAL_MS = 1200;

// 0% is the original image; 1-5% show scribbles covering that percent of each class
function scribbleImageSrcs(pct: number) {
    if (pct === 0) {
        return {
            random: `${SCRIBBLE_DIR}/random_pct_scribbles/original.png`,
            realistic: `${SCRIBBLE_DIR}/realistic_scribbles/original.png`,
        };
    }
    return {
        random: `${SCRIBBLE_DIR}/random_pct_scribbles/random_${pct}pct_scribbles.png`,
        realistic: `${SCRIBBLE_DIR}/realistic_scribbles/round${pct - 1}_scribbles.png`,
    };
}

function ScribblePctSlider() {
    const [pct, setPct] = React.useState(0);
    const [isUsingSlider, setIsUsingSlider] = React.useState(false);

    // cycle through the percentages unless the user is using the slider
    React.useEffect(() => {
        if (isUsingSlider) return;
        const interval = setInterval(() => {
            setPct((prev) => (prev + 1) % (MAX_SCRIBBLE_PCT + 1));
        }, AUTOPLAY_INTERVAL_MS);
        return () => clearInterval(interval);
    }, [isUsingSlider]);

    const { random, realistic } = scribbleImageSrcs(pct);
    const allPcts = Array.from({ length: MAX_SCRIBBLE_PCT + 1 }, (_, i) => i);

    return (
        <div className="fade-in-on-scroll mt-8 flex flex-col items-center">
            <div className="grid w-full max-w-2xl grid-cols-2 gap-4">
                <figure className="flex flex-col items-center">
                    <img
                        src={random}
                        alt={`Random scribbles, ${pct}% per class`}
                        className="w-full rounded"
                    />
                    <figcaption className="mt-2 text-sm text-gray-500">Random scribbles</figcaption>
                </figure>
                <figure className="flex flex-col items-center">
                    <img
                        src={realistic}
                        alt={`Realistic scribbles, ${pct}% per class`}
                        className="w-full rounded"
                    />
                    <figcaption className="mt-2 text-sm text-gray-500">
                        Realistic scribbles
                    </figcaption>
                </figure>
            </div>
            <div className="mt-4 w-full max-w-2xl">
                <p className="text-center text-sm text-gray-500">
                    {pct === 0 ? "Original image" : `${pct}% of pixels scribbled per class`}
                </p>
                <FrameSlider
                    isUsingSlider={isUsingSlider}
                    onIsUsingSliderChange={setIsUsingSlider}
                    value={pct}
                    onChange={setPct}
                    min={0}
                    max={MAX_SCRIBBLE_PCT}
                />
            </div>
            {/* preload every percentage so sliding doesn't flicker */}
            <div className="hidden">
                {allPcts.map((value) => {
                    const srcs = scribbleImageSrcs(value);
                    return (
                        <React.Fragment key={value}>
                            <img src={srcs.random} alt="" />
                            <img src={srcs.realistic} alt="" />
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}

export default function SemSketch() {
    const prevAnimation = React.useRef(null);
    React.useEffect(() => {
        return initAnimations(NORMAL_ANIMATION_TRIGGER_DECIMAL, prevAnimation);
    }, []);

    return (
        <div className="text-md px-3">
            <p className="fade-in-on-scroll mt-20 text-center text-2xl">SemSketch</p>
            <p className="fade-in-on-scroll mt-2 text-center text-lg">
                Semantic Priors for Interactive Micrograph Segmentation
            </p>
            <p className="fade-in-on-scroll mt-4 text-center text-sm text-gray-500">
                Curtis Chong, Hasan Amin, Keithen Orson, Nihal Dhamani, Charlie Meisel, Yuval
                Krimer, Michael Pavel, Delia McGrath
            </p>
            <p className="fade-in-on-scroll mt-10">
                In alloys, microstructural features can indicate material properties. For example:
            </p>
            <ul className="fade-in-on-scroll mt-2 list-disc space-y-2 pl-8">
                <li className="fade-in-on-scroll">
                    Grain sizes: Yield strength rises as grain size falls (Hall–Petch relation).
                </li>
                <li className="fade-in-on-scroll">
                    Porosity: More or larger pores lower strength, ductility and fatigue life.
                </li>
            </ul>
            <p className="fade-in-on-scroll mt-10">
                Since we care about microstructure, we want to identify them by segmenting
                micrographs. Unfortunately, segmenting intricate features by hand is difficult. A
                single 256x256 patch took me 20 minutes! Ideally, we manually segment a bit, and
                have computers segment the rest.
            </p>
            <div className="fade-in-on-scroll mt-8 flex justify-center">
                <img
                    src={`${SCRIBBLE_DIR}/semsketch.gif`}
                    alt="SemSketch segmenting a micrograph from user scribbles"
                    className="w-full max-w-2xl rounded"
                />
            </div>
            <p className="fade-in-on-scroll mt-10">
                This is called interactive segmentation. Most of this work for microscopy was
                pioneered by Trainable Weka Segmentation.
            </p>
            <p className="fade-in-on-scroll mt-10">The main idea is to:</p>
            <ol className="fade-in-on-scroll mt-2 list-decimal space-y-2 pl-8">
                <li className="fade-in-on-scroll">
                    Create an embedding for each pixel, which describes the pixel’s appearance (is
                    it part of a dendrite? Or a particle?)
                </li>
                <li className="fade-in-on-scroll">
                    Train a classifier to map a pixel’s embedding → its class.
                </li>
                <li className="fade-in-on-scroll">
                    Apply this classifier on all pixels in the image.
                </li>
            </ol>

            <p className="fade-in-on-scroll mt-10 text-2xl">How do we train the classifier?</p>
            <p className="fade-in-on-scroll mt-6">
                Our classifier learns how to map a pixel’s embedding to the user annotated label. Only pixels with a user annotation are used for training. So
                if the user annotated 300 pixels as class A, and 100 pixels as class B, then our
                classifier will train on 400 labels.
            </p>
            <div className="fade-in-on-scroll mt-8 flex justify-center">
                <img
                    src={`${SCRIBBLE_DIR}/pipeline-b-vertical.svg`}
                    alt="Classifier training: scribble classes select pixel embeddings used to train the classifier"
                    className="w-full max-w-md rounded"
                />
            </div>
            <p className="fade-in-on-scroll mt-10">
                Looking to improve this workflow, there are three things we can change:
            </p>
            <ol className="fade-in-on-scroll mt-2 list-decimal space-y-2 pl-8">
                <li className="fade-in-on-scroll">The input image</li>
                <li className="fade-in-on-scroll">The image embedder</li>
                <li className="fade-in-on-scroll">The classifier</li>
            </ol>
            <p className="fade-in-on-scroll mt-10">
                Since we have few labelled datapoints, my testing revealed that the best way to
                improve this workflow is to improve the embedder because better embeddings make
                it easier for the classifier to discern different features.
            </p>
            <p className="fade-in-on-scroll mt-10">SemSketch solves this problem in two ways:</p>

            <p className="fade-in-on-scroll mt-10 text-xl font-bold">
                1. Using an Ensemble of Embedders
            </p>
            <p className="fade-in-on-scroll mt-6">
                Existing tools like{" "}
                <ExternalLink href="https://github.com/tldr-group/vulture">Vulture</ExternalLink>{" "}
                and{" "}
                <ExternalLink href="https://github.com/guiwitz/napari-convpaint">
                    Convpaint
                </ExternalLink>{" "}
                only use a single embedder. So why not use more?
            </p>
            <p className="fade-in-on-scroll mt-6">
                Since different embedders are trained with different objectives, they prioritize and
                focus on different aspects of the image. So by concatenating the embeddings from
                multiple embedders, the downstream classifier has multiple different semantic
                representations to focus on. SemSketch uses an ensemble of embedders trained in
                different manners: <ExternalLink href="https://arxiv.org/abs/2508.10104">DINO</ExternalLink>
                , <ExternalLink href="https://arxiv.org/abs/2511.16719">SAM</ExternalLink>, and
                diffusion model features (
                <ExternalLink href="https://arxiv.org/abs/2306.03881">DiFT</ExternalLink>).
            </p>
            <p className="fade-in-on-scroll mt-6">
                This idea is not new. The Vulture paper improved performance by concatenating DINO features
                with classically-derived pixel features.
            </p>

            <p className="fade-in-on-scroll mt-10 text-xl font-bold">
                2. Tailoring Embeddings to a User’s Annotations
            </p>
            <p className="fade-in-on-scroll mt-6">
                These embedders are good, but there’s a challenge: it’s hard to create a good
                embedding if you don't know the task you’re creating it for. Since there is{` `}
                <ExternalLink href="https://arxiv.org/pdf/2508.21038">
                    a limit to how much information a pre-defined embedding can store
                </ExternalLink>
                ,{" "}
                <ExternalLink href="https://arxiv.org/abs/1901.04085">cross-encoders</ExternalLink>{" "}
                circumvent this
                problem by creating embeddings with the query in mind. As a result, the embeddings
                are stronger since we know what task they will be used for.
            </p>
            <p className="fade-in-on-scroll mt-6">
                This makes sense - it’s unrealistic for a generic embedder (e.g., DINO) to create a
                world-class embedding for an image that best satisfies all segmentation tasks. For
                example, the optimal embedding to identify the pores is different from the one for
                oxidation layers.
            </p>
            <figure className="fade-in-on-scroll mt-8 flex flex-col items-center">
                <div className="grid w-full max-w-3xl grid-cols-3 gap-4">
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/original.png`}
                        alt="Original micrograph"
                        className="w-full rounded"
                    />
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/pores.png`}
                        alt="Segmentation highlighting the pores"
                        className="w-full rounded"
                    />
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/oxide_layers.png`}
                        alt="Segmentation highlighting the oxide layers"
                        className="w-full rounded"
                    />
                </div>
                <figcaption className="mt-2 max-w-3xl text-center text-sm text-gray-500">
                    Left: the original micrograph. Middle: segmenting the pores (blue). Right:
                    segmenting the oxide layers (red, green, and blue bands). Each task has a
                    different optimal embedding: pores need features for small dark blobs, while
                    oxide layers need features for large-scale bands.
                </figcaption>
            </figure>
            <p className="fade-in-on-scroll mt-6">
                To enhance the embedding, SemSketch uses OpenAI image generation models to condition
                the output image on the user’s strokes. The idea is that features of an image in the
                same class have similar visual characteristics (e.g., black pores, fuzzy textures,
                large dark lines). So SemSketch:
            </p>
            <ol className="fade-in-on-scroll mt-2 list-decimal space-y-2 pl-8">
                <li className="fade-in-on-scroll">
                    Asks GPT6 Astra to create textual descriptions of the regions that the red/green
                    strokes cover (e.g., “Compact bounded silhouettes”, “Smooth lower gray field”).
                </li>
                <li className="fade-in-on-scroll">
                    Asks OpenAI ImageGen to highlight those regions. These highlights indicate how
                    much each pixel looks like a “Compact bounded silhouette”.
                </li>
            </ol>
            <p className="fade-in-on-scroll mt-6">
                As a result, our generated embedding is much more relevant and useful for the model
                - just like a cross-encoder.
            </p>

            <h3 className="fade-in-on-scroll mt-10 text-2xl">Results</h3>
            <p className="fade-in-on-scroll mt-10">
                Across the{` `}
                <ExternalLink href="https://github.com/halleewong/ScribblePrompt/tree/182c44975f77749b559974ce8db558c8bde57788/MedScribble">
                    MedScribble
                </ExternalLink>
                ,{` `}
                <ExternalLink href="https://github.com/ari-dasci/OD-MetalDAM">
                    MetalDAM
                </ExternalLink>
                , NASA{` `}
                <ExternalLink href="https://github.com/nasa/pretrained-microscopy-models">
                    Ni Superalloys and Environmental Barrier Coatings
                </ExternalLink>
                {` `}datasets, and CSEM (an internal SEM segmentation dataset), SemSketch
                outperforms similar tools in the field.
            </p>

            <p className="fade-in-on-scroll mt-10 text-xl font-bold">
                Synthetic Scribbles Benchmarking
            </p>
            <ScalingPlot />

            <p className="fade-in-on-scroll mt-6">
                Each eval dataset is a manually annotated whole-mask image. Using an approach
                inspired by{` `}
                <ExternalLink href="https://arxiv.org/pdf/2303.11320">ScribbleSeg</ExternalLink>, we
                draw synthetic scribbles in each class covering up to x% of that class. As with
                human scribbles, earlier scribbles are broader, whereas later scribbles are finer
                and aim to sharpen the boundaries between classes. Below is a comparison of our
                scribble algorithm with a naive random scribble routine.
            </p>
            <ScribblePctSlider />

            <p className="fade-in-on-scroll mt-10">
                Unfortunately, these datasets have started to saturate because of ambiguities in the
                final training set. One next step is to introduce harder validation and test sets.
                The best way to do this economically is using{` `}
                <ExternalLink href="https://www.polaron.ai/newsroom/trust-in-microstructure-quantification">
                    this technique
                </ExternalLink>
                {` `}by Polaron AI. The idea is to manually annotate images, provide the model x% of these scribbles
                as labels, and check whether the remaining (100-x)% of the scribbles are correctly
                annotated.
            </p>
            <p className="fade-in-on-scroll mt-10 text-xl font-bold">
                End-to-end Manual Benchmarking
            </p>
            <EndToEndResultsTable />

            <p className="fade-in-on-scroll mt-10">
                Most of SemSketch’s success comes from its evaluation pipeline and the engineering
                that makes it pleasant to use.
            </p>
            <p className="fade-in-on-scroll mt-10">
                In our internal testing, SemSketch requires fewer strokes and produces much higher
                quality masks. This fast iteration cycle is needed to train the best image
                segmentation models in the world - and with these, we can calculate correlations
                between an alloy’s microstructure and its performance.
            </p>
            <p className="fade-in-on-scroll mt-10">
                A slightly better tool isn’t better just because it's more accurate. It’s better
                because it reduces your iteration cycle and makes correcting errors much
                simpler - so you have better masks at the end of the day. A faster iteration cycle
                also allows you to create masks for many different kinds of tasks.
            </p>
            <p className="fade-in-on-scroll mt-10">
                Overall, I make SemSketch because automating characterization is quite important.
                It gives us more quantifiable metrics from population statistics only visible at
                automated-lab scale. It’s the future of science!
            </p>
            <p className="fade-in-on-scroll mt-10">- Curtis</p>

            <h3 className="fade-in-on-scroll mt-20 text-2xl">Appendix</h3>
            <p className="fade-in-on-scroll mt-6">The eval set is comprised of:</p>
            <ul className="fade-in-on-scroll mt-2 list-disc space-y-2 pl-8">
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://github.com/halleewong/ScribblePrompt/tree/182c44975f77749b559974ce8db558c8bde57788/MedScribble">
                        MedScribble-eval
                    </ExternalLink>
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://github.com/bdecost/uhcs-segment">
                        Ultrahigh carbon steel
                    </ExternalLink>
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://arxiv.org/abs/2606.19934">Microsteel</ExternalLink>
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://zenodo.org/records/21931379">
                        High-chromium cast iron SEM dataset
                    </ExternalLink>
                </li>
            </ul>
            <div className="h-96"></div>
        </div>
    );
}

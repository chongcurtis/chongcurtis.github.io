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

// authors without a linkedin profile are shown as plain text
const AUTHORS: { name: string; linkedin?: string }[] = [
    { name: "Curtis Chong", linkedin: "https://www.linkedin.com/in/chongcurtis" },
    { name: "Hasan Amin", linkedin: "https://www.linkedin.com/in/hnaa" },
    { name: "Keithen Orson" , linkedin: "https://www.linkedin.com/in/keithen-orson" },
    { name: "Nihal Dhamani", linkedin: "https://www.linkedin.com/in/nihaldhamani" },
    { name: "Charlie Meisel", linkedin: "https://www.linkedin.com/in/charlie-meisel" },
    { name: "Yuval Krimer", linkedin: "https://www.linkedin.com/in/yuval-krimer" },
    {
        name: "Michael Pavel",
        linkedin: "https://www.linkedin.com/in/michael-pavel-381565104",
    },
    { name: "Delia McGrath", linkedin: "https://www.linkedin.com/in/deliamcgrath" },
];

// listed in order of first appearance so the [n] numbers read top to bottom
const REFERENCES = [
    {
        id: "weka",
        text: "Arganda-Carreras, I., Kaynig, V., Rueden, C., Eliceiri, K. W., Schindelin, J., Cardona, A., & Seung, H. S. (2017). Trainable Weka Segmentation: a machine learning tool for microscopy pixel classification. Bioinformatics, 33(15), 2424–2426.",
        href: "https://doi.org/10.1093/bioinformatics/btx180",
    },
    {
        id: "vulture",
        text: "Docherty, R., Vamvakeros, A., & Cooper, S. J. (2025). Maybe you don't need a U-Net: convolutional feature upsampling for materials micrograph segmentation. arXiv:2508.21529.",
        href: "https://arxiv.org/abs/2508.21529",
    },
    {
        id: "convpaint",
        text: "Hinderling, L., Schwob, R., Witz, G., Stojiljković, A., Dobrzyński, M., Vladymyrov, M., Frei, J., Grädel, B., Frismantiene, A., & Pertz, O. (2026). Convpaint—Interactive pixel classification using pretrained neural networks. Cell Reports Methods, 6(3), 101335.",
        href: "https://doi.org/10.1016/j.crmeth.2026.101335",
    },
    {
        id: "dinov3",
        text: "Siméoni, O., Vo, H. V., Seitzer, M., et al. (2025). DINOv3. arXiv:2508.10104.",
        href: "https://arxiv.org/abs/2508.10104",
    },
    {
        id: "sam3",
        text: "Carion, N., Gustafson, L., Hu, Y.-T., et al. (2025). SAM 3: Segment Anything with Concepts. arXiv:2511.16719.",
        href: "https://arxiv.org/abs/2511.16719",
    },
    {
        id: "dift",
        text: "Tang, L., Jia, M., Wang, Q., Phoo, C. P., & Hariharan, B. (2023). Emergent Correspondence from Image Diffusion. NeurIPS 2023.",
        href: "https://arxiv.org/abs/2306.03881",
    },
    {
        id: "ssd-1b",
        text: "Gupta, Y., Jaddipal, V. V., Prabhala, H., Paul, S., & von Platen, P. (2024). Progressive Knowledge Distillation Of Stable Diffusion XL Using Layer Level Loss. arXiv:2401.02677.",
        href: "https://arxiv.org/abs/2401.02677",
    },
    {
        id: "embedding-limits",
        text: "Weller, O., Boratko, M., Naim, I., & Lee, J. (2026). On the Theoretical Limitations of Embedding-Based Retrieval. ICLR 2026.",
        href: "https://arxiv.org/abs/2508.21038",
    },
    {
        id: "cross-encoder",
        text: "Nogueira, R., & Cho, K. (2019). Passage Re-ranking with BERT. arXiv:1901.04085.",
        href: "https://arxiv.org/abs/1901.04085",
    },
    {
        id: "scribbleprompt",
        text: "Wong, H. E., Rakic, M., Guttag, J., & Dalca, A. V. (2024). ScribblePrompt: Fast and Flexible Interactive Segmentation for Any Biomedical Image. ECCV 2024.",
        href: "https://arxiv.org/abs/2312.07381",
    },
    {
        id: "metaldam",
        text: "Luengo, J., Moreno, R., Sevillano, I., Charte, D., Peláez-Vegas, A., Fernández-Moreno, M., Mesejo, P., & Herrera, F. (2022). A tutorial on the segmentation of metallographic images: Taxonomy, new MetalDAM dataset, deep learning-based ensemble model, experimental analysis and challenges. Information Fusion, 78, 232–253.",
        href: "https://doi.org/10.1016/j.inffus.2021.09.018",
    },
    {
        id: "nasa",
        text: "Stuckner, J., Harder, B., & Smith, T. M. (2022). Microstructure segmentation with deep learning encoders pre-trained on a large microscopy dataset. npj Computational Materials, 8, 200.",
        href: "https://doi.org/10.1038/s41524-022-00878-5",
    },
    {
        id: "scribbleseg",
        text: "Chen, X., Cheung, Y. S. J., Lim, S.-N., & Zhao, H. (2023). ScribbleSeg: Scribble-based Interactive Image Segmentation. arXiv:2303.11320.",
        href: "https://arxiv.org/abs/2303.11320",
    },
    {
        id: "polaron",
        text: "Polaron. (2026, August 12). Trust in Microstructure Quantification.",
        href: "https://www.polaron.ai/newsroom/trust-in-microstructure-quantification",
    },
    {
        id: "boundary-iou",
        text: "Cheng, B., Girshick, R., Dollár, P., Berg, A. C., & Kirillov, A. (2021). Boundary IoU: Improving Object-Centric Image Segmentation Evaluation. CVPR 2021.",
        href: "https://arxiv.org/abs/2103.16562",
    },
    {
        id: "uhcs",
        text: "DeCost, B. L., Lei, B., Francis, T., & Holm, E. A. (2019). High throughput quantitative metallography for complex microstructures using deep learning: A case study in ultrahigh carbon steel. Microscopy and Microanalysis, 25(1), 21–29.",
        href: "https://doi.org/10.1017/S1431927618015635",
    },
    {
        id: "microsteel",
        text: "Fernandez-Moreno, M., Guerrero, M., Rementeria, R., Mesejo, P., & Moreno, R. (2026). Speeding up the annotation process in semantic segmentation industrial applications. arXiv:2606.19934.",
        href: "https://arxiv.org/abs/2606.19934",
    },
    {
        id: "hicr-cast-iron",
        text: "Bachmann, B.-I., Stiefel, M., Müller, M., & Mücklich, F. T. (2026). A Systematically Designed Open-Access SEM Dataset and Robustness Benchmark for Machine Learning-Based Microstructure Segmentation: A High-Chromium Cast Iron Case Study [Dataset]. Zenodo.",
        href: "https://doi.org/10.5281/zenodo.21931379",
    },
];

function Cite({ id }: { id: string }) {
    const n = REFERENCES.findIndex((ref) => ref.id === id) + 1;
    return (
        <sup>
            <a href={`#ref-${id}`} className="text-sleepover-secondary hover:underline">
                [{n}]
            </a>
        </sup>
    );
}

function References() {
    return (
        <ol className="fade-in-on-scroll mt-6 list-decimal space-y-2 pl-8 text-sm">
            {REFERENCES.map(({ id, text, href }) => (
                <li key={id} id={`ref-${id}`} className="scroll-mt-20">
                    {text}{" "}
                    <ExternalLink href={href}>{href.replace(/^https:\/\//, "")}</ExternalLink>
                </li>
            ))}
        </ol>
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
                among 3 annotators. Boundary IoU<Cite id="boundary-iou" /> uses a boundary distance of 0.4% of the image
                diagonal, rounded to the nearest pixel, with a minimum of 1 px. Island ratio is the number of connected components in the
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
                {AUTHORS.map(({ name, linkedin }, i) => (
                    <React.Fragment key={name}>
                        {i > 0 && ", "}
                        {linkedin ? <ExternalLink href={linkedin}>{name}</ExternalLink> : name}
                    </React.Fragment>
                ))}
            </p>
            <p className="fade-in-on-scroll mt-10">
                In alloys, microstructural features affect material properties. For example:
            </p>
            <ul className="fade-in-on-scroll mt-2 list-disc space-y-2 pl-8">
                <li className="fade-in-on-scroll">
                    Larger grain sizes lower yield strength (Hall–Petch relation)
                </li>
                <li className="fade-in-on-scroll">
                    More/larger pores lower strength, ductility and fatigue life.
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
                popularized by{" "}
                <ExternalLink href="https://imagej.net/plugins/tws/">
                    Trainable Weka Segmentation
                </ExternalLink>
                <Cite id="weka" />.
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
                <ExternalLink href="https://github.com/tldr-group/vulture">Vulture</ExternalLink>
                <Cite id="vulture" />{" "}
                and{" "}
                <ExternalLink href="https://github.com/guiwitz/napari-convpaint">
                    Convpaint
                </ExternalLink>
                <Cite id="convpaint" />{" "}
                only use a single semantic embedder. So why not use more?
            </p>
            <p className="fade-in-on-scroll mt-6">
                Since different embedders are trained with different objectives, they prioritize and
                focus on different aspects of the image. So by concatenating the embeddings from
                multiple embedders, the downstream classifier has multiple different semantic
                representations to focus on. SemSketch uses an ensemble of embedders trained in
                different manners: <ExternalLink href="https://arxiv.org/abs/2508.10104">DINO</ExternalLink>
                <Cite id="dinov3" />,{" "}
                <ExternalLink href="https://arxiv.org/abs/2511.16719">SAM</ExternalLink>
                <Cite id="sam3" />, and
                diffusion model features (
                <ExternalLink href="https://arxiv.org/abs/2306.03881">DiFT</ExternalLink>
                <Cite id="dift" /> extracted from{" "}
                <ExternalLink href="https://huggingface.co/segmind/SSD-1B">SSD-1B</ExternalLink>
                <Cite id="ssd-1b" />).
            </p>
            <p className="fade-in-on-scroll mt-6">
                This idea is not new. The Vulture paper<Cite id="vulture" /> improved performance by concatenating DINO features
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
                <Cite id="embedding-limits" />,{" "}
                <ExternalLink href="https://arxiv.org/abs/1901.04085">cross-encoders</ExternalLink>
                <Cite id="cross-encoder" />{" "}
                circumvent this
                problem by creating embeddings with the query in mind. As a result, the embeddings
                are stronger since we know what task they will be used for.
            </p>
            <p className="fade-in-on-scroll mt-6">
                This makes sense - it’s unrealistic for a generic embedder (e.g., DINO) to create an
                embedding that best satisfies all segmentation tasks. For
                example, the optimal embedding to identify pores is different from the one for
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
                    Asks GPT6 Astra to create textual descriptions (~100 words) of the regions that the red/green
                    strokes cover (e.g., “Locally dark cores”, “Smooth lower gray field”).
                </li>
                <li className="fade-in-on-scroll">
                    Asks OpenAI ImageGen to highlight those regions. These highlights indicate how
                    much each pixel looks like a “Locally dark core”.
                </li>
            </ol>
            <p className="fade-in-on-scroll mt-6">
                As a result, our generated embedding is much more relevant and useful for the model
                - just like a cross-encoder.
            </p>
            <figure className="fade-in-on-scroll mt-8 flex flex-col items-center">
                <div className="grid w-full max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/pores_highlight.png`}
                        alt="Generated highlight of the pores"
                        className="w-full rounded"
                    />
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/oxide_layer1.png`}
                        alt="Generated highlight of the top oxide layer"
                        className="w-full rounded"
                    />
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/oxide_layer2.png`}
                        alt="Generated highlight of the middle oxide layer"
                        className="w-full rounded"
                    />
                    <img
                        src={`${SCRIBBLE_DIR}/suitable_embedding/oxide_layer3.png`}
                        alt="Generated highlight of the bottom oxide layer"
                        className="w-full rounded"
                    />
                </div>
                <figcaption className="mt-2 max-w-3xl text-center text-sm text-gray-500">
                    Highlights generated by OpenAI ImageGen for the micrograph above. Left: the
                    pores. Right three: each oxide layer, from top to bottom. Each highlight
                    becomes an extra channel in the pixel embedding.
                </figcaption>
            </figure>

            <h3 className="fade-in-on-scroll mt-10 text-2xl">Results</h3>
            <p className="fade-in-on-scroll mt-10">
                Across the{` `}
                <ExternalLink href="https://github.com/halleewong/ScribblePrompt/tree/182c44975f77749b559974ce8db558c8bde57788/MedScribble">
                    MedScribble
                </ExternalLink>
                <Cite id="scribbleprompt" />,{` `}
                <ExternalLink href="https://github.com/ari-dasci/OD-MetalDAM">
                    MetalDAM
                </ExternalLink>
                <Cite id="metaldam" />, NASA{` `}
                <ExternalLink href="https://github.com/nasa/pretrained-microscopy-models">
                    Ni Superalloys and Environmental Barrier Coatings
                </ExternalLink>
                <Cite id="nasa" />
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
                <ExternalLink href="https://arxiv.org/pdf/2303.11320">ScribbleSeg</ExternalLink>
                <Cite id="scribbleseg" />, we
                draw synthetic scribbles in each class covering up to x% of that class. As with
                human scribbles, earlier scribbles are broader, whereas later scribbles are finer
                and aim to sharpen the boundaries between classes. Below is a comparison of our
                scribble algorithm with a naive random scribble routine.
            </p>
            <ScribblePctSlider />

            <p className="fade-in-on-scroll mt-10">
                Unfortunately, these datasets have started to saturate because of ambiguities in the
                final training set. One next step is to introduce harder validation and test sets.
                I believe the most economical way to do this is using{` `}
                <ExternalLink href="https://www.polaron.ai/newsroom/trust-in-microstructure-quantification">
                    this technique
                </ExternalLink>
                <Cite id="polaron" />
                {` `}by Polaron AI. The idea is to manually annotate images, provide the model x% of these scribbles
                as labels, and check whether the remaining (100-x)% of the scribbles are correctly
                annotated.
            </p>
            <p className="fade-in-on-scroll mt-10 text-xl font-bold">
                End-to-end Manual Benchmarking
            </p>
            <EndToEndResultsTable />

            <p className="fade-in-on-scroll mt-10">
                In our internal testing, SemSketch requires fewer strokes and produces much higher
                quality masks. SemSketch isn’t better just because it's more accurate, it's because
                it reduces the iteration cycle and makes correcting errors much
                simpler. This results in better masks.
            </p>
            <p className="fade-in-on-scroll mt-6">
                Now that we’ve improved the embedder, what if we improve the classifier? What if we
                change the image itself? Since SemSketch is an annotation tool, the user can tailor
                the autosegmentation settings for the current image. This is why speed is critical -
                it lets users “hyperparam search” for better settings.
            </p>
            <p className="fade-in-on-scroll mt-10">
                Overall, I made SemSketch because automating characterization is quite important.
                For example, image models we build with SemSketch can teach us the full distribution of dendrite sizes.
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
                    <Cite id="scribbleprompt" />
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://github.com/bdecost/uhcs-segment">
                        Ultrahigh carbon steel
                    </ExternalLink>
                    <Cite id="uhcs" />
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://arxiv.org/abs/2606.19934">Microsteel</ExternalLink>
                    <Cite id="microsteel" />
                </li>
                <li className="fade-in-on-scroll">
                    <ExternalLink href="https://zenodo.org/records/21931379">
                        High-chromium cast iron SEM dataset
                    </ExternalLink>
                    <Cite id="hicr-cast-iron" />
                </li>
            </ul>

            <h3 className="fade-in-on-scroll mt-20 text-2xl">References</h3>
            <References />
            <div className="h-96"></div>
        </div>
    );
}

import type { InteriorConcept } from './types';

export const CONCEPT_OPTIONS: InteriorConcept[] = ["Nordic", "Industrial", "Vintage", "Japandi"];

export const CONCEPT_PROMPTS: Record<InteriorConcept, string> = {
    "Nordic": (
        "Materials: light oak, ash, birch; matte finishes only. " +
        "Palette: warm whites, soft greige, pale wood, small black accents. " +
        "Lighting: 2700–3000K warm diffused light, fabric or paper shades, no harsh spotlights. " +
        "Metals: brushed brass or matte black hardware (minimal). " +
        "Fabrics: natural linen, cotton, light wool; subtle herringbone/plain weave. " +
        "Furniture: clean lines, rounded edges, light wood legs; avoid bulky forms. " +
        "Floor: light oak plank or pale concrete micro-topping. " +
        "Decor: a few neutral ceramics, simple greenery (olive tree, monstera), no clutter."
    ),
    "Industrial": (
        "Materials: exposed brick, raw or sealed concrete, reclaimed dark oak with visible grain. " +
        "Palette: charcoal, warm gray, rust, espresso wood, off-white accents. " +
        "Lighting: 2200–2700K warm Edison bulbs, metal shades, caged pendants; localized pools of light. " +
        "Metals: blackened steel, iron, brushed stainless; visible fasteners and brackets. " +
        "Fabrics: distressed leather (saddle brown), coarse canvas, wool felt. " +
        "Furniture: sturdy silhouettes, riveted details, pipe frames; mix wood and metal. " +
        "Floor: sealed concrete or dark-stained wood. " +
        "Decor: factory clocks, subtle signage, avoid bright pastels."
    ),
    "Vintage": (
        "Materials: walnut or mahogany wood, inlay details, aged mirror glass. " +
        "Palette: cream, mustard, olive, burgundy, desaturated teal; film-like warm tonality. " +
        "Lighting: 2400–2700K warm with frosted or pleated fabric shades; gentle falloff. " +
        "Metals: antique brass, patinated bronze. " +
        "Fabrics: velvet, tweed, small floral or pinstripe patterns. " +
        "Furniture: curved profiles, spindle legs, caning; curated mixed-era pieces. " +
        "Floor: checkerboard tile or medium/dark wood with layered rugs. " +
        "Decor: framed retro posters and analogue objects; cohesive but not cluttered."
    ),
    "Japandi": (
        "Materials: natural oak/ash/bamboo, rattan, washi paper, honed beige/gray stone. " +
        "Palette: warm neutrals (sand, oat, taupe) with soft black accents; generous negative space. " +
        "Lighting: 2700–3000K indirect warm light; shoji-like diffusers; avoid glare. " +
        "Metals: matte black or brushed brass, extremely minimal. " +
        "Fabrics: textured linen, cotton, wool; neutral solids with subtle slub. " +
        "Furniture: low-profile, clean joinery, chamfered edges; balanced asymmetry. " +
        "Floor: light wood plank or tatami-inspired rug elements. " +
        "Decor: handmade ceramics, a single branch arrangement; calm and uncluttered."
    ),
};

export const KOREAN_TRANSLATIONS = {
    style: {
        "Nordic":"노르딕", 
        "Industrial":"인더스트리얼", 
        "Vintage":"빈티지", 
        "Japandi":"재팬디"
    },
    category: {
        "chair":"의자", 
        "counter stool":"카운터 스툴", 
        "bar chair":"바체어", 
        "stool":"스툴",
        "sofa":"소파", 
        "table":"테이블", 
        "shelving":"선반", 
        "cabinet":"수납장",
        "pendant light":"펜던트 조명", 
        "floor lamp":"스탠드 조명", 
        "sconce":"벽등",
        "rug":"러그", 
        "planter":"화분", 
        "poster":"포스터", 
        "curtain":"커튼",
        "lighting": "조명",
        "bookshelf": "책장",
        "paint": "페인트",
        "props": "소품"
    }
};

const MODULES = [
 {group:"CAMERA",items:[
  {key:"lens",label:"Lens",multi:false,options:[
   {id:"tilt",label:"Tilt-Shift",value:"tilt-shift lens, razor-thin depth of field, only lips and nose in sharp focus"},
   {id:"macro",label:"Macro 100mm",value:"macro lens 100mm, extreme close-up, pore-level skin detail fully in focus"},
   {id:"wide",label:"Wide 28mm",value:"wide angle 28mm, slight perspective distortion, subtle barrel warp at edges"},
   {id:"p85",label:"Portrait 85mm",value:"portrait lens 85mm, perfect compression, buttery background separation"},
   {id:"p135",label:"135mm",value:"135mm portrait compression, face flattened beautifully, zero distortion"},
   {id:"fish",label:"Fisheye",value:"fisheye lens, extreme barrel distortion, face warped and curved at edges"},
   {id:"pin",label:"Pinhole",value:"pinhole camera aesthetic, soft vignette, infinite depth of field, grain"},
  ]},
  {key:"angle",label:"Angle",multi:false,options:[
   {id:"34d",label:"3/4 Down",value:"3/4 downward gaze angle, face slightly bowed in melancholic withdrawal"},
   {id:"over",label:"Overhead",value:"overhead bird's eye view, face flat against void looking straight up into lens"},
   {id:"low",label:"Low Angle",value:"low angle from below, face looming upward, chin dominant in frame"},
   {id:"str",label:"Straight On",value:"dead straight frontal angle, face perfectly centered, symmetrical"},
   {id:"prof",label:"Profile",value:"pure side profile, only one half of face visible, razor-sharp silhouette"},
   {id:"34u",label:"3/4 Up",value:"face tilted slightly upward, chin raised, exposed throat, distant gaze"},
   {id:"dutch",label:"Dutch Tilt",value:"dutch tilt 25 degrees, unsettling diagonal composition, psychological unease"},
  ]},
  {key:"dof",label:"Depth of Field",multi:false,options:[
   {id:"razor",label:"Razor Thin",value:"razor-thin depth of field, single focal plane"},
   {id:"shal",label:"Shallow",value:"shallow depth of field, soft bokeh background"},
   {id:"med",label:"Medium",value:"medium depth of field, face sharp, background soft"},
   {id:"deep",label:"Deep",value:"deep focus, every detail sharp front to back"},
   {id:"sel",label:"Selective",value:"selective focus, only one eye sharp, rest blurs"},
  ]},
 ]},
 {group:"FACE",items:[
  {key:"face",label:"Geometry",multi:false,options:[
   {id:"nat",label:"Natural",value:"natural human face proportions"},
   {id:"alien",label:"Alien",value:"face geometry subtly wrong — forehead too vast and domed, cheekbones impossibly high, jaw tapering to almost nothing, eye sockets too deep"},
   {id:"elon",label:"Elongated",value:"face unnaturally elongated, features stretched vertically, mannequin proportions"},
   {id:"comp",label:"Compressed",value:"face compressed horizontally, features crowded, unsettling flatness"},
   {id:"doll",label:"Doll",value:"perfect doll-like symmetry, features slightly too small, porcelain mannequin"},
   {id:"asym",label:"Asymmetric",value:"subtle disturbing asymmetry, one eye lower, jawline uneven, beauty in wrongness"},
  ]},
  {key:"eyes",label:"Eyes",multi:false,options:[
   {id:"closed",label:"Closed",value:"eyes closed, heavy lids, serene or unconscious"},
   {id:"half",label:"Half-Open",value:"eyes half-open, heavy drowsy lids, gaze barely visible"},
   {id:"glassy",label:"Glassy",value:"glassy doll eyes wide open, no emotion, reflective like marbles"},
   {id:"rolled",label:"Rolled Back",value:"eyes rolled back showing whites, unsettling trance state"},
   {id:"black",label:"All Black",value:"eyes entirely black, no iris, no white, voidlike"},
   {id:"white",label:"All White",value:"eyes entirely white, no iris, like marble statues"},
   {id:"red",label:"Red Iris",value:"blood red irises, supernatural intensity"},
   {id:"hidden",label:"Hidden",value:"eyes hidden beneath hair or shadow, entirely obscured"},
  ]},
  {key:"expr",label:"Expression",multi:false,options:[
   {id:"void",label:"Void",value:"completely void expression, no emotion, post-human blankness"},
   {id:"mel",label:"Melancholy",value:"deep melancholic withdrawal, internal anguish barely contained"},
   {id:"trance",label:"Trance",value:"trance-like dissociation, absent gaze, ritual stillness"},
   {id:"pain",label:"Silent Pain",value:"silent restrained pain, tension in jaw, suppressed expression"},
   {id:"ec",label:"Cold Ecstasy",value:"cold ecstasy, lips slightly parted, eyes closed, frozen feeling"},
   {id:"pred",label:"Predatory",value:"subtle predatory awareness, calculated stillness, dangerous calm"},
  ]},
  {key:"lips",label:"Lips",multi:false,options:[
   {id:"diss",label:"Dissolving",value:"dark wine lips dissolving at corners into skin, bleeding edges"},
   {id:"metal",label:"Liquid Metal",value:"lips coated in liquid metal, mercury-like sheen, edges bleeding into skin"},
   {id:"erased",label:"Erased",value:"lips almost absent, same tone as skin, barely visible, erased"},
   {id:"crack",label:"Cracked",value:"dark cracked lips, deep burgundy fractures, parched ceramic texture"},
   {id:"glass",label:"Glass",value:"hyper-glossy lips like wet glass, transparent, light source reflected"},
   {id:"blk",label:"Matte Black",value:"matte black lips, light-absorbing, void-colored"},
   {id:"bruise",label:"Bruised",value:"bruised lips, deep purple-blue, swollen, hyperrealistic"},
   {id:"open",label:"Open",value:"lips parted showing teeth, breath visible, threshold between inside and out"},
  ]},
 ]},
 {group:"SKIN",items:[
  {key:"sbase",label:"Texture",multi:false,options:[
   {id:"moon",label:"Moonstone",value:"skin like polished moonstone, translucent, wet, impossibly luminous with subsurface glow as if light passes through from within"},
   {id:"merc",label:"Mercury",value:"skin like liquid mercury, reflective, metallic, shifting between solid and liquid states"},
   {id:"porc",label:"Porcelain",value:"skin texture of cracked glazed porcelain, hairline fractures at edges, smooth center, ceramic coldness"},
   {id:"wax",label:"Wax",value:"skin like dripping wax, slightly melted at edges, too smooth, translucent drips"},
   {id:"sil",label:"Silicone",value:"hyper-realistic silicone doll skin, too perfect, uncanny smoothness, subtle seam lines"},
   {id:"latex",label:"Latex",value:"skin surface like stretched latex, tight, synthetic sheen, wrong reflectivity"},
   {id:"marb",label:"Marble",value:"skin like cold white marble, grey veining visible, stone-cold sculptural stillness"},
   {id:"glass",label:"Glass",value:"skin appears glass-like, semi-transparent, internal structure faintly visible beneath"},
  ]},
  {key:"sfx",label:"Effects",multi:true,options:[
   {id:"mpool",label:"Mercury Pool",value:"liquid mercury pooling in hollows of cheeks and temples"},
   {id:"glit",label:"Micro-glitter",value:"micro-glitter particles embedded in skin, invisible until light hits"},
   {id:"veins",label:"Veins",value:"faint iridescent veins visible beneath translucent skin surface"},
   {id:"frost",label:"Frost",value:"crystalline frost forming at hairline and jaw edges, skin crystallizing"},
   {id:"wet",label:"Wet",value:"fine sweat droplets on skin, glistening, high humidity, dewy wet sheen"},
   {id:"crack",label:"Cracks",value:"hairline surface cracks spreading from edges, skin fragmenting"},
   {id:"oil",label:"Oil Slick",value:"iridescent oil-slick sheen, rainbow refraction in highlights"},
   {id:"matte",label:"Ultra-matte",value:"ultra-matte powder finish, skin absorbs all light, zero reflection"},
  ]},
  {key:"stone",label:"Tone",multi:false,options:[
   {id:"ghost",label:"Ghost White",value:"ghost-white complexion, almost no pigment, ethereal pallor"},
   {id:"ash",label:"Ash Grey",value:"ashen grey skin, desaturated, drained of all warmth"},
   {id:"pale",label:"Pale Ivory",value:"pale ivory skin, cold undertones, porcelain delicacy"},
   {id:"warm",label:"Warm Pale",value:"pale skin with subtle warm undertones, alive yet otherworldly"},
   {id:"deep",label:"Deep",value:"deep dark skin tone, rich undertones, luminous darkness"},
   {id:"blue",label:"Blue-tinted",value:"skin with cool blue tint, hypothermic beauty, frozen quality"},
  ]},
 ]},
 {group:"LIGHT",items:[
  {key:"light",label:"Type",multi:false,options:[
   {id:"chiar",label:"Chiaroscuro",value:"impossible chiaroscuro lighting, single cold beam dissecting face diagonally, one half in absolute black void, light bends unnaturally around jawline"},
   {id:"under",label:"Underlighting",value:"dramatic underlighting from below, cold white beam, shadows inverted unnaturally, face floats in darkness"},
   {id:"bio",label:"Bioluminescent",value:"bioluminescent inner glow, face emitting cold blue-white light from within, no external source"},
   {id:"voidl",label:"Void",value:"light absorbed into skin rather than reflected, anti-glow, darkness radiating outward"},
   {id:"rim",label:"Cold Rim",value:"single cold rim light from behind, face mostly dark, edges glowing like halo"},
   {id:"split",label:"Split Colour",value:"split lighting, cold blue on one half, deep red on other, face divided between worlds"},
   {id:"over",label:"Overexposed",value:"extreme overexposure, face bleached into near-white, features dissolving into light"},
   {id:"strobe",label:"Strobe",value:"strobe frozen mid-flash, harsh flat light, high-contrast shadows, forensic quality"},
  ]},
  {key:"lfx",label:"Effects",multi:true,options:[
   {id:"bloom",label:"Glitch Bloom",value:"glitch-like overexposed highlight blooming on nose bridge, light malfunctioning"},
   {id:"flare",label:"Lens Flare",value:"anamorphic lens flare cutting across frame, cold blue streak"},
   {id:"caust",label:"Caustics",value:"underwater caustic light patterns rippling across skin"},
   {id:"hard",label:"Hard Shadows",value:"impossibly hard-edged shadows, surgical precision, no soft falloff"},
   {id:"sss",label:"Subsurface",value:"intense subsurface scattering, skin glowing from blood beneath"},
   {id:"haze",label:"Light Haze",value:"atmospheric light haze, photons visible, air has texture"},
  ]},
  {key:"grade",label:"Colour Grade",multi:false,options:[
   {id:"mono",label:"Pure Mono",value:"pure monochrome, desaturated entirely"},
   {id:"cold",label:"Cold Mono",value:"cold monochrome, slight blue-silver toning, arctic palette"},
   {id:"warm",label:"Warm Mono",value:"warm monochrome, amber-sepia undertone"},
   {id:"teal",label:"Teal+Black",value:"teal and black grade, shadows crushed to green-black"},
   {id:"red",label:"Red Accent",value:"near-monochrome with single deep red accent, everything else grey"},
   {id:"silver",label:"Silver",value:"silver metallic grade, everything has gunmetal sheen"},
   {id:"ir",label:"Infrared",value:"infrared photography look, skin glows white, darks inverted"},
  ]},
 ]},
 {group:"WORLD",items:[
  {key:"bg",label:"Background",multi:false,options:[
   {id:"void",label:"Black Void",value:"absolute black void background, subject dissolving into darkness"},
   {id:"tile",label:"Clinical Tile",value:"cold clinical white tile wall, institutional horror aesthetic"},
   {id:"fog",label:"White Fog",value:"white fog, face emerging from nothingness, no horizon"},
   {id:"glitch",label:"Digital Glitch",value:"digital glitch background, pixel corruption, data artifact noise"},
   {id:"mirror",label:"Infinite Mirror",value:"infinite mirror reflection, face repeating into darkness forever"},
   {id:"water",label:"Underwater",value:"submerged, air bubbles, caustic light refraction from surface above"},
   {id:"smoke",label:"Dark Smoke",value:"dark smoke and vapour, face partially veiled"},
   {id:"conc",label:"Concrete",value:"raw concrete brutalist wall, cold industrial texture"},
   {id:"static",label:"TV Static",value:"television static noise background, analogue signal interference"},
  ]},
  {key:"atmo",label:"Atmosphere",multi:false,options:[
   {id:"surr",label:"Surrealist",value:"surrealist body horror beauty, post-human digital flesh"},
   {id:"rit",label:"Ritual",value:"ritual stillness, sacred and profane simultaneously, ceremony of silence"},
   {id:"clin",label:"Clinical",value:"clinical coldness, specimen-like observation, scientific detachment"},
   {id:"fash",label:"High Fashion",value:"high fashion editorial, avant-garde beauty, conceptual luxury"},
   {id:"hor",label:"Art Horror",value:"art horror aesthetic, beautiful and deeply wrong, slow dread"},
   {id:"ghost",label:"Digital Ghost",value:"digital ghost, being made of data and light, fading from existence"},
   {id:"sac",label:"Dark Sacred",value:"dark sacred iconography, saint and demon simultaneously, devotional horror"},
  ]},
  {key:"over",label:"Overlay",multi:true,options:[
   {id:"grain",label:"Film Grain",value:"heavy analogue film grain overlay"},
   {id:"scan",label:"Scan Lines",value:"CRT scan lines visible"},
   {id:"dust",label:"Dust+Scratch",value:"dust particles and scratches, degraded print"},
   {id:"noise",label:"Digital Noise",value:"digital noise artifacts, high ISO pattern"},
   {id:"half",label:"Halftone",value:"halftone dot pattern overlay, printed matter aesthetic"},
   {id:"none",label:"Clean",value:""},
  ]},
 ]},
 {group:"RENDER",items:[
  {key:"hair",label:"Hair",multi:false,options:[
   {id:"bleed",label:"Bleeds to BG",value:"wet dark hair bleeding into black background, merging with void, no boundary"},
   {id:"wvoid",label:"White to Void",value:"platinum white hair dissolving into white void at edges"},
   {id:"static",label:"Static Float",value:"hair floating in zero gravity, static electricity visibly arcing"},
   {id:"wetf",label:"Wet Across Face",value:"wet dark strands plastered across face, obscuring features"},
   {id:"bald",label:"Bald",value:"completely bald, skull shape fully exposed, uninterrupted skin"},
   {id:"hood",label:"Hooded",value:"deep hood casting face in shadow, shape obscured"},
   {id:"feath",label:"Feathers",value:"white feathers merging with hair, bird-like, hybrid creature quality"},
   {id:"wetw",label:"Wet White",value:"soaking wet white hair plastered flat, water dripping from strands"},
  ]},
  {key:"body",label:"Body Detail",multi:true,options:[
   {id:"chain",label:"Chain",value:"heavy silver chain at throat, cold metal against skin"},
   {id:"fab",label:"Dark Fabric",value:"dark hooded fabric framing face, merging with background void"},
   {id:"bare",label:"Bare",value:"bare exposed shoulders, collarbone prominent, vulnerable"},
   {id:"wfab",label:"Wet Fabric",value:"wet fabric clinging to shoulders, translucent"},
   {id:"paint",label:"Body Paint",value:"body paint extending from face down neck"},
   {id:"none",label:"None",value:""},
  ]},
  {key:"unc",label:"Uncanny Level",multi:false,options:[
   {id:"sub",label:"Subtle",value:"subtly uncanny, almost human, something slightly wrong"},
   {id:"med",label:"Medium",value:"uncanny valley maximized, clearly post-human AI beauty"},
   {id:"ext",label:"Extreme",value:"extreme uncanny valley, fully non-human entity wearing human appearance"},
  ]},
  {key:"rend",label:"Render Type",multi:false,options:[
   {id:"photo",label:"Hyperreal Photo",value:"hyperrealistic photography, indistinguishable from photograph"},
   {id:"cgi",label:"CGI / 3D",value:"cinematic CGI render, Unreal Engine 5 quality, ray-traced"},
   {id:"hyb",label:"Photo-CGI",value:"photo-CGI hybrid, uncertain medium, neither real nor rendered"},
   {id:"paint",label:"Digital Paint",value:"digital painting aesthetic, hyperreal face, painted background"},
  ]},
  {key:"res",label:"Resolution",multi:false,options:[
   {id:"4k",label:"4K",value:"4K"},
   {id:"8k",label:"8K",value:"8K"},
   {id:"8ku",label:"8K Ultra",value:"8K ultra-detailed"},
  ]},
  {key:"ratio",label:"Ratio",multi:false,options:[
   {id:"45",label:"4:5",value:"--ar 4:5"},
   {id:"11",label:"1:1",value:"--ar 1:1"},
   {id:"916",label:"9:16",value:"--ar 9:16"},
   {id:"34",label:"3:4",value:"--ar 3:4"},
   {id:"23",label:"2:3",value:"--ar 2:3"},
  ]},
  {key:"chaos",label:"Chaos",multi:false,options:[
   {id:"0",label:"0",value:"--chaos 0"},
   {id:"20",label:"20",value:"--chaos 20"},
   {id:"30",label:"30",value:"--chaos 30"},
   {id:"50",label:"50",value:"--chaos 50"},
   {id:"80",label:"80",value:"--chaos 80"},
  ]},
  {key:"sty",label:"Stylize",multi:false,options:[
   {id:"100",label:"100",value:"--stylize 100"},
   {id:"300",label:"300",value:"--stylize 300"},
   {id:"600",label:"600",value:"--stylize 600"},
   {id:"1000",label:"1000",value:"--stylize 1000"},
  ]},
 ]},
 {group:"CUSTOM",custom:true},
];

const DEFAULTS = {
 lens:"tilt",angle:"34d",dof:"razor",
 face:"alien",eyes:"half",expr:"void",lips:"diss",
 sbase:"moon",sfx:["mpool"],stone:"ghost",
 light:"chiar",lfx:["bloom"],grade:"cold",
 bg:"void",atmo:"surr",over:["none"],
 hair:"bleed",body:["none"],
 unc:"med",rend:"photo",res:"8k",ratio:"45",chaos:"30",sty:"600",
};
const CUSTOM_FIELDS=[
 {key:"prefix",label:"Prefix",labelRu:"Префикс",hint:"Inserted at the very beginning of the prompt",hintRu:"Вставляется в самое начало промпта",ph:"cinematic still from —",rows:2},
 {key:"subject",label:"Subject / Object",labelRu:"Субъект / объект",hint:"Main subject or scene, placed right after base",hintRu:"Главный объект или сцена — сразу после базы",ph:"a girl with butterfly wings holding a glass sphere...",rows:3},
 {key:"notes",label:"Additional",labelRu:"Дополнительно",hint:"Details, style, artist, camera, reference",hintRu:"Детали, стиль, художник, камера, референс",ph:"inspired by Beksinski, shot on Canon EOS R5, volumetric fog...",rows:3},
 {key:"suffix",label:"Suffix / Parameters",labelRu:"Суффикс / параметры",hint:"Inserted at the end: model versions, seeds, params",hintRu:"Вставляется в конец: версии, seed, параметры",ph:"--v 6.1 --seed 42",rows:2},
 {key:"negative",label:"Negative Prompt",labelRu:"Negative Prompt",hint:"What to exclude, appended as --no",hintRu:"Что исключить, добавляется как --no",ph:"text, watermark, blurry, extra fingers, deformed...",rows:2},
];

let sel = JSON.parse(JSON.stringify(DEFAULTS));
const custom={prefix:"",subject:"",notes:"",suffix:"",negative:""};
let active=0;
let lang="ru";
const RANDOM_ID="__random";
const randomCache={};
const selectedNeg=new Set();

const UI={
 en:{
  copy:"COPY ↗",reset:"RESET",copyShort:"COPY",clear:"CLEAR ALL CUSTOM",random:"Random",
  multi:"MULTI",tab:"TAB",tokens:"tokens",chars:"CHARS",generated:"GENERATED PROMPT",
  hero:"Join the <em>uncanny</em>",engine:"Engine v4.1",engineSub:"Modular synthesis",params:"22 params",paramsSub:"100+ options",
  output:"Output",outputSub:"MJ · Nano · GPT",live:"Generated live",negativeBuilder:"Negative Prompt Builder",
  negativeHint:"Fast exclusions based on common Stable Diffusion and Midjourney cleanup terms.",
  modules:"Modules",more:"More",system:"System",language:"LANG"
 },
 ru:{
  copy:"КОПИРОВАТЬ ↗",reset:"СБРОС",copyShort:"COPY",clear:"ОЧИСТИТЬ CUSTOM",random:"Рандом",
  multi:"МУЛЬТИ",tab:"ВКЛАДКА",tokens:"токенов",chars:"СИМВ.",generated:"ГОТОВЫЙ ПРОМПТ",
  hero:"Собери <em>uncanny</em>",engine:"Engine v4.1",engineSub:"Модульный синтез",params:"22 параметра",paramsSub:"100+ опций",
  output:"Output",outputSub:"MJ · Nano · GPT",live:"Генерируется live",negativeBuilder:"Negative Prompt Builder",
  negativeHint:"Быстрые исключения на базе частых cleanup-термов для Stable Diffusion и Midjourney.",
  modules:"Модули",more:"Ещё",system:"Система",language:"ЯЗЫК"
 }
};
const GROUP_RU={CAMERA:"Камера",FACE:"Лицо",SKIN:"Кожа",LIGHT:"Свет",WORLD:"Мир",RENDER:"Рендер",CUSTOM:"Кастом"};
const LABEL_RU={
 "Lens":"Объектив","Angle":"Ракурс","Depth of Field":"Глубина резкости","Geometry":"Геометрия","Eyes":"Глаза","Expression":"Выражение","Lips":"Губы",
 "Texture":"Текстура","Effects":"Эффекты","Tone":"Тон","Type":"Тип","Colour Grade":"Цветокор","Background":"Фон","Atmosphere":"Атмосфера","Overlay":"Оверлей",
 "Hair":"Волосы","Body Detail":"Детали тела","Uncanny Level":"Уровень uncanny","Render Type":"Тип рендера","Resolution":"Разрешение","Ratio":"Формат","Chaos":"Chaos","Stylize":"Stylize",
 "Tilt-Shift":"Tilt-shift","Macro 100mm":"Macro 100mm","Wide 28mm":"Широкий 28mm","Portrait 85mm":"Портрет 85mm","135mm":"135mm","Fisheye":"Fisheye","Pinhole":"Pinhole",
 "3/4 Down":"3/4 сверху","Overhead":"Сверху","Low Angle":"Снизу","Straight On":"Фронтально","Profile":"Профиль","3/4 Up":"3/4 снизу","Dutch Tilt":"Dutch tilt",
 "Razor Thin":"Сверхтонкая","Shallow":"Малая","Medium":"Средняя","Deep":"Глубокая","Selective":"Выборочная","Natural":"Натуральная","Alien":"Alien","Elongated":"Вытянутая",
 "Compressed":"Сжатая","Doll":"Кукольная","Asymmetric":"Асимметрия","Closed":"Закрыты","Half-Open":"Полуоткрыты","Glassy":"Стеклянные","Rolled Back":"Закатанные",
 "All Black":"Чёрные","All White":"Белые","Red Iris":"Красная радужка","Hidden":"Скрыты","Void":"Пустота","Melancholy":"Меланхолия","Trance":"Транс","Silent Pain":"Тихая боль",
 "Cold Ecstasy":"Холодный экстаз","Predatory":"Хищность","Dissolving":"Растворение","Liquid Metal":"Жидкий металл","Erased":"Стерты","Cracked":"Трещины","Glass":"Стекло",
 "Matte Black":"Матовый чёрный","Bruised":"Синяки","Open":"Приоткрыты","Moonstone":"Лунный камень","Mercury":"Ртуть","Porcelain":"Фарфор","Wax":"Воск","Silicone":"Силикон",
 "Latex":"Латекс","Marble":"Мрамор","Mercury Pool":"Ртутные лужи","Micro-glitter":"Микро-глиттер","Veins":"Вены","Frost":"Иней","Wet":"Влажность","Cracks":"Трещины",
 "Oil Slick":"Oil slick","Ultra-matte":"Ультрамат","Ghost White":"Призрачный белый","Ash Grey":"Пепельный","Pale Ivory":"Бледный ivory","Warm Pale":"Тёплый pale","Deep":"Глубокий",
 "Blue-tinted":"Синий оттенок","Chiaroscuro":"Кьяроскуро","Underlighting":"Свет снизу","Bioluminescent":"Биолюминесценция","Cold Rim":"Холодный контур","Split Colour":"Split colour",
 "Overexposed":"Пересвет","Strobe":"Строб","Glitch Bloom":"Glitch bloom","Lens Flare":"Lens flare","Caustics":"Каустика","Hard Shadows":"Жёсткие тени","Subsurface":"Subsurface",
 "Light Haze":"Световая дымка","Pure Mono":"Чистый моно","Cold Mono":"Холодный моно","Warm Mono":"Тёплый моно","Teal+Black":"Teal+Black","Red Accent":"Красный акцент",
 "Silver":"Серебро","Infrared":"Инфракрасный","Black Void":"Чёрная пустота","Clinical Tile":"Клиническая плитка","White Fog":"Белый туман","Digital Glitch":"Digital glitch",
 "Infinite Mirror":"Бесконечное зеркало","Underwater":"Под водой","Dark Smoke":"Тёмный дым","Concrete":"Бетон","TV Static":"TV static","Surrealist":"Сюрреализм",
 "Ritual":"Ритуал","Clinical":"Клиника","High Fashion":"High fashion","Art Horror":"Art horror","Digital Ghost":"Digital ghost","Dark Sacred":"Dark sacred",
 "Film Grain":"Плёночное зерно","Scan Lines":"Scan lines","Dust+Scratch":"Пыль+царапины","Digital Noise":"Digital noise","Halftone":"Halftone","Clean":"Чисто",
 "Bleeds to BG":"В фон","White to Void":"Белый в void","Static Float":"Статика","Wet Across Face":"Мокрые на лице","Bald":"Лысая голова","Hooded":"Капюшон",
 "Feathers":"Перья","Wet White":"Мокрые белые","Chain":"Цепь","Dark Fabric":"Тёмная ткань","Bare":"Открыто","Wet Fabric":"Мокрая ткань","Body Paint":"Боди-арт",
 "None":"Нет","Subtle":"Слабо","Extreme":"Экстрим","Hyperreal Photo":"Гиперреал фото","CGI / 3D":"CGI / 3D","Photo-CGI":"Фото-CGI","Digital Paint":"Digital paint",
 "4K":"4K","8K":"8K","8K Ultra":"8K Ultra"
};
const NEGATIVE_GROUPS=[
 {id:"quality",label:"Quality",labelRu:"Качество",value:"low quality, worst quality, lowres, blurry, out of focus"},
 {id:"anatomy",label:"Anatomy",labelRu:"Анатомия",value:"bad anatomy, bad proportions, deformed, disfigured, malformed limbs"},
 {id:"hands",label:"Hands",labelRu:"Руки/пальцы",value:"bad hands, poorly drawn hands, extra fingers, missing fingers, fused fingers, mutated hands"},
 {id:"face",label:"Face / eyes",labelRu:"Лицо/глаза",value:"poorly drawn face, deformed face, bad eyes, asymmetrical eyes, extra eyes"},
 {id:"crop",label:"Crop / frame",labelRu:"Кадрирование",value:"cropped, cut off, out of frame, body out of frame, duplicate"},
 {id:"text",label:"Text / marks",labelRu:"Текст/знаки",value:"text, watermark, logo, signature, username, caption"},
 {id:"artifacts",label:"Artifacts",labelRu:"Артефакты",value:"jpeg artifacts, pixelated, grainy, noisy, compression artifacts"},
 {id:"style",label:"Wrong medium",labelRu:"Лишний стиль",value:"cartoon, anime, sketch, 3d render, plastic skin"}
];

function t(key){return UI[lang][key]||UI.en[key]||key}
function groupName(g){return lang==="ru"?(GROUP_RU[g]||g):g.charAt(0)+g.slice(1).toLowerCase()}
function labelName(label){return lang==="ru"?(LABEL_RU[label]||label):label}
function optionText(o){return labelName(o.label)}
function randOption(item){
  const pool=item.options.filter(o=>o.id!=="none"&&o.value);
  return pool[Math.floor(Math.random()*pool.length)]||item.options[0];
}
function resolvedOption(item){
  if(item.multi){
    const current=sel[item.key]||[];
    if(current.includes(RANDOM_ID)){
      if(!randomCache[item.key])randomCache[item.key]=randOption(item).id;
      return [item.options.find(x=>x.id===randomCache[item.key])].filter(Boolean);
    }
    return current.map(id=>item.options.find(x=>x.id===id)).filter(Boolean);
  }
  if(sel[item.key]===RANDOM_ID){
    if(!randomCache[item.key])randomCache[item.key]=randOption(item).id;
    return item.options.find(x=>x.id===randomCache[item.key]);
  }
  return item.options.find(x=>x.id===sel[item.key]);
}

function buildTabs(){
  const nav=document.getElementById("navtabs");
  const mob=document.getElementById("mobnav");
  nav.innerHTML="";mob.innerHTML="";
  MODULES.forEach((g,i)=>{
    const html=`<span class="gi">0${i+1}</span>${groupName(g.group)}`;
    const b=document.createElement("button");
    b.className="nav-tab"+(i===active?" on":"");b.innerHTML=html;b.onclick=()=>{active=i;renderAll();};
    nav.appendChild(b);
    const b2=b.cloneNode(true);b2.onclick=()=>{active=i;renderAll();};
    mob.appendChild(b2);
  });
}

function buildPanel(){
  const root=document.getElementById("panels");
  root.innerHTML="";
  const g=MODULES[active];
  const panel=document.createElement("div");
  panel.className="panel"+(g.custom?" custom-panel":"");
  let bodyHtml="";
  if(g.custom){
    bodyHtml=CUSTOM_FIELDS.map(f=>{
      const fieldHtml=`
      <div class="field">
        <label>${lang==="ru"?f.labelRu:f.label}</label>
        <div class="hint">${lang==="ru"?f.hintRu:f.hint}</div>
        <textarea data-c="${f.key}" rows="${f.rows}" placeholder="${f.ph}">${custom[f.key]}</textarea>
      </div>`;
      return f.key==="negative"?buildNegativeBuilder()+fieldHtml:fieldHtml;
    }).join("")+
      `<button class="btn" id="clearcustom" style="margin-top:6px">${t("clear")}</button>`;
  }else{
    bodyHtml=g.items.map((item,ii)=>{
      const randomOn=item.multi?(sel[item.key]||[]).includes(RANDOM_ID):sel[item.key]===RANDOM_ID;
      const randomPill=`<div class="pill pill-random${randomOn?" on":""}" data-k="${item.key}" data-id="${RANDOM_ID}" data-multi="${item.multi}" title="${t("random")}"><span class="rand-icon">↯</span>${t("random")}</div>`;
      const opts=randomPill+item.options.map(o=>{
        const on=item.multi?(sel[item.key]||[]).includes(o.id):sel[item.key]===o.id;
        return `<div class="pill${on?" on":""}" data-k="${item.key}" data-id="${o.id}" data-multi="${item.multi}">${optionText(o)}</div>`;
      }).join("");
      return `<div class="mrow">
        <div class="mnum">0${ii+1}</div>
        <div>
          <div class="mlabel"><span class="nm">${labelName(item.label)}</span>${item.multi?`<span class="multi">${t("multi")}</span>`:''}</div>
          <div class="opts">${opts}</div>
        </div>
      </div>`;
    }).join("");
  }
  const prevIndex=(active-1+MODULES.length)%MODULES.length;
  const nextIndex=(active+1)%MODULES.length;
  const panelNav=`<div class="panel-nav">
    <button class="panel-step" type="button" data-step="${prevIndex}"><span>←</span>${lang==="ru"?"Назад":"Previous"}<small>0${prevIndex+1} ${groupName(MODULES[prevIndex].group)}</small></button>
    <button class="panel-step panel-step-next" type="button" data-step="${nextIndex}">${lang==="ru"?"Далее":"Next"}<span>→</span><small>0${nextIndex+1} ${groupName(MODULES[nextIndex].group)}</small></button>
  </div>`;
  panel.innerHTML=`
    <div class="panel-head"><h2>${groupName(g.group)}</h2><span class="meta">[ ${t("tab")} 0${active+1} / 0${MODULES.length} ]</span></div>
    <div class="panel-body">${bodyHtml}</div>
    ${panelNav}`;
  root.appendChild(panel);

  // wire custom textareas
  if(g.custom){
    panel.querySelectorAll("textarea[data-c]").forEach(t=>{
      t.addEventListener("input",()=>{custom[t.dataset.c]=t.value;renderOut();});
    });
    panel.querySelector("#clearcustom").onclick=()=>{
      Object.keys(custom).forEach(k=>custom[k]="");
      buildPanel();renderOut();
    };
  }
}

function buildNegativeBuilder(){
  const chips=NEGATIVE_GROUPS.map(g=>{
    const on=selectedNeg.has(g.id);
    return `<button class="neg-chip${on?" on":""}" type="button" data-neg="${g.id}">${lang==="ru"?g.labelRu:g.label}</button>`;
  }).join("");
  return `<div class="neg-builder">
    <div class="neg-head">
      <label>${t("negativeBuilder")}</label>
      <div class="hint">${t("negativeHint")}</div>
    </div>
    <div class="neg-grid">${chips}</div>
  </div>`;
}

function buildPrompt(){
  const parts=[];
  if(custom.prefix.trim())parts.push(custom.prefix.trim());
  parts.push("Hyperrealistic AI beauty portrait");
  if(custom.subject.trim())parts.push(custom.subject.trim());
  MODULES.forEach(g=>{if(g.custom)return;g.items.forEach(item=>{
    if(item.multi){resolvedOption(item).forEach(o=>{if(o&&o.value)parts.push(o.value);});}
    else{const o=resolvedOption(item);if(o&&o.value)parts.push(o.value);}
  });});
  if(custom.notes.trim())parts.push(custom.notes.trim());
  parts.push("--style raw");
  if(custom.suffix.trim())parts.push(custom.suffix.trim());
  let main=parts.filter(Boolean).join(", ");
  const negParts=[...selectedNeg].map(id=>NEGATIVE_GROUPS.find(x=>x.id===id)?.value).filter(Boolean);
  if(custom.negative.trim())negParts.push(custom.negative.trim());
  if(negParts.length)main+="\n\n--no "+negParts.join(", ");
  return main;
}
function esc(s){return s.replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]))}
function renderOut(){
  const p=buildPrompt();
  const lines=p.split("\n\n");
  let html=lines[0].split(", ").map((c,i)=>{
    let cls=i===0?"first":(c.startsWith("--")?"par":"");
    return `<span class="${cls}">${esc(c)}</span>`;
  }).join('<span style="color:#555">, </span>');
  if(lines[1])html+=`<br><br><span class="neg">${esc(lines[1])}</span>`;
  document.getElementById("out").innerHTML=html;
  const tok=lines[0].split(", ").length;
  document.getElementById("ccount").textContent=p.length;
  document.getElementById("liveToken").textContent=String(tok).padStart(2,"0")+" "+t("tokens");
}
function renderStaticText(){
  document.documentElement.lang=lang;
  document.getElementById("copytop").textContent=t("copy");
  document.getElementById("copy").textContent=t("copyShort");
  document.getElementById("reset").textContent=t("reset");
  document.getElementById("heroTitle").innerHTML=t("hero");
  document.getElementById("engineMeta").textContent=t("engine");
  document.getElementById("engineText").textContent=t("engineSub");
  document.getElementById("paramsMeta").textContent=t("params");
  document.getElementById("paramsText").textContent=t("paramsSub");
  document.getElementById("outputMeta").textContent=t("output");
  document.getElementById("outputText").textContent=t("outputSub");
  document.getElementById("liveText").textContent=t("live");
  document.getElementById("dockGenerated").textContent=t("generated");
  document.getElementById("dockChars").textContent=t("chars");
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
}
function renderAll(){renderStaticText();buildTabs();buildPanel();renderOut();}

document.addEventListener("click",e=>{
  const pill=e.target.closest(".pill");
  if(!pill)return;
  const k=pill.dataset.k,id=pill.dataset.id,multi=pill.dataset.multi==="true";
  if(multi){
    let cur=sel[k]||[];
    if(id===RANDOM_ID){cur=[RANDOM_ID];randomCache[k]=null;}
    else if(id==="none")cur=["none"];
    else{cur=cur.filter(x=>x!=="none"&&x!==RANDOM_ID);if(cur.includes(id))cur=cur.filter(x=>x!==id);else cur=[...cur,id];if(!cur.length)cur=["none"];}
    sel[k]=cur;
  }else{
    sel[k]=id;
    if(id===RANDOM_ID)randomCache[k]=null;
  }
  buildPanel();renderOut();
});
document.addEventListener("click",e=>{
  const neg=e.target.closest("[data-neg]");
  if(!neg)return;
  selectedNeg.has(neg.dataset.neg)?selectedNeg.delete(neg.dataset.neg):selectedNeg.add(neg.dataset.neg);
  buildPanel();renderOut();
});
document.addEventListener("click",e=>{
  const step=e.target.closest("[data-step]");
  if(!step)return;
  active=parseInt(step.dataset.step,10);
  renderAll();
  document.getElementById("panels").scrollIntoView({behavior:"smooth",block:"start"});
});
document.querySelectorAll("[data-lang]").forEach(b=>{
  b.onclick=()=>{lang=b.dataset.lang;renderAll();};
});
document.querySelectorAll(".fitem[data-go]").forEach(f=>{
  f.onclick=()=>{active=parseInt(f.dataset.go);renderAll();window.scrollTo({top:0,behavior:"smooth"});};
});
function doCopy(){
  navigator.clipboard.writeText(buildPrompt());
  const tt=document.getElementById("toast");tt.classList.add("show");setTimeout(()=>tt.classList.remove("show"),1500);
}
document.getElementById("copy").onclick=doCopy;
document.getElementById("copytop").onclick=doCopy;
document.getElementById("reset").onclick=()=>{
  sel=JSON.parse(JSON.stringify(DEFAULTS));
  Object.keys(custom).forEach(k=>custom[k]="");
  Object.keys(randomCache).forEach(k=>delete randomCache[k]);
  selectedNeg.clear();
  renderAll();
};
renderAll();


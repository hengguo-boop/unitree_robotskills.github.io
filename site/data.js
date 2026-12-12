/* Unitree RobotSkills — site content.
   To add a new demo later: append one entry to FILMS (video + poster in assets/).
   To add a new skill: append one entry to SKILLS. Nothing else needs editing. */

const REPO = "https://github.com/unitreerobotics/unitree_robotskills";
const A = "assets/";

const FILMS = [
  { id: "navigation",        task: { en: "Navigation", zh: "自主导航" },        robot: "R1-D",   model: "GPT6-Astra",    video: A + "demo_navigation.mp4",   poster: A + "preview_navigation.webp" },
  { id: "draw-r1d",          task: { en: "Painting", zh: "绘画" },              robot: "R1-D",   model: "Fable 5.2",     video: A + "demo_draw_r1d.mp4",     poster: A + "preview_draw_r1d.webp" },
  { id: "gomoku-r1d",        task: { en: "Gomoku", zh: "五子棋" },              robot: "R1-D",   model: "Fable 5.2",     video: A + "demo_gomuku_r1d.mp4",   poster: A + "preview_gomoku_r1d.webp" },
  { id: "chess-r1d",         task: { en: "Chinese chess", zh: "中国象棋" },     robot: "R1-D",   model: "Fable 5.2",     video: A + "demo_chess_r1d.mp4",    poster: A + "preview_chess_r1d.webp" },
  { id: "sandwich",          task: { en: "Sandwich making", zh: "做三明治" },   robot: "R1-D",   model: "Fable 5.2",     video: A + "demo_sandwich_r1d.mp4", poster: A + "preview_sandwich_r1d.webp" },
  { id: "open-curtain",      task: { en: "Open the curtain", zh: "拉开窗帘" },  robot: "R1-D",   model: "Fable 5.2",     video: A + "demo_open_curtain_r1d.mp4", poster: A + "preview_open_curtain_r1d.webp" },
  { id: "bottle-bin",        task: { en: "Bottle into the bin", zh: "空瓶入桶" },        robot: "R1-D", model: "Fable 5.2", video: A + "demo_put_empty_bottle_in_bin_r1d.mp4", poster: A + "preview_put_empty_bottle_in_bin_r1d.webp" },
  { id: "laundry",           task: { en: "Laundry into the hamper", zh: "衣物入篓" },    robot: "R1-D", model: "Fable 5.2", video: A + "demo_put_laundry_in_hamper_r1d.mp4",   poster: A + "preview_put_laundry_in_hamper_r1d.webp" },
  { id: "shoes",             task: { en: "Shoes onto the rack", zh: "鞋子归架" },         robot: "R1-D", model: "Fable 5.2", video: A + "demo_put_shoes_on_rack_r1d.mp4",       poster: A + "preview_put_shoes_on_rack_r1d.webp" },
  { id: "pillow",            task: { en: "Straighten the pillow", zh: "摆正枕头" },       robot: "R1-D", model: "Fable 5.2", video: A + "demo_straighten_pillow_r1d.mp4",       poster: A + "preview_straighten_pillow_r1d.webp" },
  { id: "quilt",             task: { en: "Tidy the quilt", zh: "整理被子" },             robot: "R1-D", model: "Fable 5.2", video: A + "demo_tidy_quilt_r1d.mp4",             poster: A + "preview_tidy_quilt_r1d.webp" },
  { id: "microwave",         task: { en: "Microwave bread", zh: "微波炉热面包" },         robot: "R1-D", model: "Fable 5.2", video: A + "demo_microwave_bread.mp4",            poster: A + "preview_microwave_bread.webp" },
  { id: "fold-cloth-r1d",     task: { en: "Shirt folding", zh: "叠衬衫" },                 robot: "R1-D", model: "Fable 5.2", video: A + "demo_fold_cloth_r1d.mp4",             poster: A + "preview_fold_cloth_r1d.webp" },
  { id: "marker-sort",       task: { en: "Marker sorting", zh: "马克笔分拣" },            robot: "R1-7a", model: "Fable 5.2", video: A + "demo_marker_sort.mp4",                poster: A + "preview_marker_sort.webp" },
  { id: "bathroom-tidy",     task: { en: "Bathroom counter tidy", zh: "台面整理" },       robot: "R1-7a", model: "Fable 5.2", video: A + "demo_bathroom_tidy.mp4",              poster: A + "preview_bathroom_tidy.webp" },
  { id: "draw-g1d",          task: { en: "Painting", zh: "绘画" },                        robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_draw.mp4",                       poster: A + "preview_draw.webp" },
  { id: "gomoku-g1d",        task: { en: "Gomoku", zh: "五子棋" },                        robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_gomoku.mp4",                     poster: A + "preview_gomoku.webp" },
  { id: "chess-g1d",         task: { en: "Chinese chess", zh: "中国象棋" },               robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_chess.mp4",                      poster: A + "preview_chess.webp" },
  { id: "fold-cloth",        task: { en: "Shirt folding", zh: "叠衬衫" },                 robot: "G1-D",  model: "Gemini4-Neon", video: A + "demo_fold_cloth_g1d.mp4",           poster: A + "preview_fold_cloth_g1d.webp" },
  /* Mandarin cuts of the same films */
  { id: "navigation-zh",     task: { en: "Navigation", zh: "自主导航" },      robot: "R1-D",   model: "GPT6-Astra", video: A + "demo_navigation.zh.mp4",      poster: A + "preview_navigation.zh.webp", lang: "zh" },
  { id: "marker-sort-zh",    task: { en: "Marker sorting", zh: "马克笔分拣" }, robot: "R1-7a", model: "Fable 5.2",  video: A + "demo_marker_sort.zh.mp4",     poster: A + "preview_marker_sort.zh.webp", lang: "zh" },
  { id: "bathroom-tidy-zh",  task: { en: "Bathroom counter tidy", zh: "台面整理" }, robot: "R1-7a", model: "Fable 5.2", video: A + "demo_bathroom_tidy.zh.mp4", poster: A + "preview_bathroom_tidy.zh.webp", lang: "zh" },
  { id: "microwave-zh",      task: { en: "Microwave bread", zh: "微波炉热面包" }, robot: "R1-D", model: "Fable 5.2", video: A + "demo_microwave_bread.zh.mp4", poster: A + "preview_microwave_bread.zh.webp", lang: "zh" }
];

const SKILLS = [
  { id: "g1d-r1d-navigation",            task: { en: "Navigation", zh: "自主导航" },                 robot: "R1-D / G1-D", model: "GPT6-Astra",   video: A + "demo_navigation.mp4" },
  { id: "r1d-draw",                      task: { en: "Painting", zh: "绘画" },                       robot: "R1-D",  model: "Fable 5.2", video: A + "demo_draw_r1d.mp4" },
  { id: "r1d-chess",                     task: { en: "Chinese chess", zh: "中国象棋" },              robot: "R1-D",  model: "Fable 5.2", video: A + "demo_chess_r1d.mp4" },
  { id: "r1d-sandwich",                  task: { en: "Sandwich making", zh: "做三明治" },            robot: "R1-D",  model: "Fable 5.2", video: A + "demo_sandwich_r1d.mp4" },
  { id: "r1d-open-curtain",              task: { en: "Open the curtain", zh: "拉开窗帘" },           robot: "R1-D",  model: "Fable 5.2", video: A + "demo_open_curtain_r1d.mp4" },
  { id: "r1d-put-empty-bottle-in-bin",   task: { en: "Bottle into the bin", zh: "空瓶入桶" },        robot: "R1-D",  model: "Fable 5.2", video: A + "demo_put_empty_bottle_in_bin_r1d.mp4" },
  { id: "r1d-put-laundry-in-hamper",     task: { en: "Laundry into the hamper", zh: "衣物入篓" },    robot: "R1-D",  model: "Fable 5.2", video: A + "demo_put_laundry_in_hamper_r1d.mp4" },
  { id: "r1d-put-shoes-on-rack",         task: { en: "Shoes onto the rack", zh: "鞋子归架" },        robot: "R1-D",  model: "Fable 5.2", video: A + "demo_put_shoes_on_rack_r1d.mp4" },
  { id: "r1d-straighten-pillow",         task: { en: "Straighten the pillow", zh: "摆正枕头" },      robot: "R1-D",  model: "Fable 5.2", video: A + "demo_straighten_pillow_r1d.mp4" },
  { id: "r1d-tidy-quilt",                task: { en: "Tidy the quilt", zh: "整理被子" },             robot: "R1-D",  model: "Fable 5.2", video: A + "demo_tidy_quilt_r1d.mp4" },
  { id: "r1d-microwave-bread",           task: { en: "Microwave bread", zh: "微波炉热面包" },        robot: "R1-D",  model: "Fable 5.2", video: A + "demo_microwave_bread.mp4" },
  { id: "r1d-fold-clothes",              task: { en: "Shirt folding", zh: "叠衬衫" },                 robot: "R1-D",  model: "Fable 5.2", video: A + "demo_fold_cloth_r1d.mp4" },
  { id: "r17a-marker-sort",              task: { en: "Marker sorting", zh: "马克笔分拣" },            robot: "R1-7a", model: "DeepSeek 4.1 Flash / Fable 5.2 / GPT-6.1 Terra", video: A + "demo_marker_sort.mp4" },
  { id: "r17a-bathroom-tidy",            task: { en: "Bathroom counter tidy", zh: "台面整理" },      robot: "R1-7a", model: "Fable 5.2", video: A + "demo_bathroom_tidy.mp4" },
  { id: "g1d-draw",                      task: { en: "Painting", zh: "绘画" },                       robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_draw.mp4" },
  { id: "g1d-chess",                     task: { en: "Chinese chess", zh: "中国象棋" },              robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_chess.mp4" },
  { id: "g1d-gomoku",                    task: { en: "Gomoku", zh: "五子棋" },                       robot: "G1-D",  model: "GPT6-Astra", video: A + "demo_gomoku.mp4" },
  { id: "g1d-fold-cloth",                task: { en: "Shirt folding", zh: "叠衬衫" },                 robot: "G1-D",  model: "Gemini4-Neon", video: A + "demo_fold_cloth_g1d.mp4" }
];

/* Extra moving images that join the hero star wall but have no film of their own.
   Append GIF / animated WebP entries here. */
const HERO_EXTRA = [
  { id: "dashboard", task: { en: "Live dashboard", zh: "实时看板" }, robot: "R1-7a", poster: "skills/r17a-bathroom-tidy/docs/img/dashboard_walkthrough.gif" }
];

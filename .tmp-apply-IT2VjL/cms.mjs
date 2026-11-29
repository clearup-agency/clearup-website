var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// test/stubs/next-cache.mjs
var unstable_cache = (fn) => fn;

// src/lib/stories-sample.ts
var ls = (ar2, en2) => ({ _type: "localeString", ar: ar2, en: en2 });
var lt = (ar2, en2) => ({ _type: "localeText", ar: ar2, en: en2 });
var SAMPLE_STORY_CLIENTS = [
  {
    _key: "kcA",
    _type: "storyClient",
    name: ls("\u0639\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u0623", "Sample client A"),
    logo: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054981/clearup/stories-sample/logo_A.png", width: 400, height: 400, alt: ls("\u0634\u0639\u0627\u0631 \u062A\u062C\u0631\u064A\u0628\u064A", "Sample logo") },
    items: [
      { _key: "ksA1", _type: "storyItem", caption: ls("\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Brand identity \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054985/clearup/stories-sample/work_A_1.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksA2", _type: "storyItem", caption: ls("\u0645\u0646\u0634\u0648\u0631 \u0633\u0648\u0634\u0627\u0644 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Social post \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054986/clearup/stories-sample/work_A_2.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksA3", _type: "storyItem", caption: ls("\u062D\u0645\u0644\u0629 \u0625\u0639\u0644\u0627\u0646\u064A\u0629 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Ad campaign \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054987/clearup/stories-sample/work_A_3.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } }
    ]
  },
  {
    _key: "kcB",
    _type: "storyClient",
    name: ls("\u0639\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u0628", "Sample client B"),
    logo: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054982/clearup/stories-sample/logo_B.png", width: 400, height: 400, alt: ls("\u0634\u0639\u0627\u0631 \u062A\u062C\u0631\u064A\u0628\u064A", "Sample logo") },
    items: [
      { _key: "ksB1", _type: "storyItem", caption: ls("\u0645\u0646\u0634\u0648\u0631 \u0633\u0648\u0634\u0627\u0644 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Social post \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054987/clearup/stories-sample/work_B_1.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksB2", _type: "storyItem", caption: ls("\u062D\u0645\u0644\u0629 \u0625\u0639\u0644\u0627\u0646\u064A\u0629 \u2014 \u0641\u064A\u062F\u064A\u0648 \u062A\u062C\u0631\u064A\u0628\u064A", "Ad campaign \u2014 sample video"), video: { _type: "file", url: "https://res.cloudinary.com/smxxrryc/video/upload/v1794054984/clearup/stories-sample/sample_video_B_2.mp4" } },
      { _key: "ksB3", _type: "storyItem", caption: ls("\u062A\u0635\u0645\u064A\u0645 \u0645\u0648\u0642\u0639 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Web design \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054989/clearup/stories-sample/work_B_3.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksB4", _type: "storyItem", caption: ls("\u0645\u062D\u062A\u0648\u0649 \u0631\u064A\u0644\u0632 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Reels content \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054990/clearup/stories-sample/work_B_4.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } }
    ]
  },
  {
    _key: "kcC",
    _type: "storyClient",
    name: ls("\u0639\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u062C", "Sample client C"),
    logo: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054982/clearup/stories-sample/logo_C.png", width: 400, height: 400, alt: ls("\u0634\u0639\u0627\u0631 \u062A\u062C\u0631\u064A\u0628\u064A", "Sample logo") },
    items: [
      { _key: "ksC1", _type: "storyItem", caption: ls("\u062D\u0645\u0644\u0629 \u0625\u0639\u0644\u0627\u0646\u064A\u0629 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Ad campaign \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054990/clearup/stories-sample/work_C_1.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksC2", _type: "storyItem", caption: ls("\u062A\u0635\u0645\u064A\u0645 \u0645\u0648\u0642\u0639 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Web design \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054991/clearup/stories-sample/work_C_2.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } }
    ]
  },
  {
    _key: "kcD",
    _type: "storyClient",
    name: ls("\u0639\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u062F", "Sample client D"),
    logo: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054983/clearup/stories-sample/logo_D.png", width: 400, height: 400, alt: ls("\u0634\u0639\u0627\u0631 \u062A\u062C\u0631\u064A\u0628\u064A", "Sample logo") },
    items: [
      { _key: "ksD1", _type: "storyItem", caption: ls("\u062A\u0635\u0645\u064A\u0645 \u0645\u0648\u0642\u0639 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Web design \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054992/clearup/stories-sample/work_D_1.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksD2", _type: "storyItem", caption: ls("\u0645\u062D\u062A\u0648\u0649 \u0631\u064A\u0644\u0632 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Reels content \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054992/clearup/stories-sample/work_D_2.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksD3", _type: "storyItem", caption: ls("\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Brand identity \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054993/clearup/stories-sample/work_D_3.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } }
    ]
  },
  {
    _key: "kcE",
    _type: "storyClient",
    name: ls("\u0639\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u0647\u0640", "Sample client E"),
    logo: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054983/clearup/stories-sample/logo_E.png", width: 400, height: 400, alt: ls("\u0634\u0639\u0627\u0631 \u062A\u062C\u0631\u064A\u0628\u064A", "Sample logo") },
    items: [
      { _key: "ksE1", _type: "storyItem", caption: ls("\u0645\u062D\u062A\u0648\u0649 \u0631\u064A\u0644\u0632 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Reels content \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054994/clearup/stories-sample/work_E_1.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksE2", _type: "storyItem", caption: ls("\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Brand identity \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054995/clearup/stories-sample/work_E_2.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } },
      { _key: "ksE3", _type: "storyItem", caption: ls("\u0645\u0646\u0634\u0648\u0631 \u0633\u0648\u0634\u0627\u0644 \u2014 \u0639\u0645\u0644 \u062A\u062C\u0631\u064A\u0628\u064A", "Social post \u2014 sample work"), image: { _type: "image", url: "https://res.cloudinary.com/smxxrryc/image/upload/v1794054995/clearup/stories-sample/work_E_3.jpg", width: 1080, height: 1920, alt: ls("\u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0624\u0642\u062A\u0629", "Temporary sample image") } }
    ]
  }
];
function sampleClientStories() {
  return JSON.parse(JSON.stringify({
    index: "",
    eyebrow: ls("\u0623\u0639\u0645\u0627\u0644 \u0639\u0645\u0644\u0627\u0626\u0646\u0627", "Client work"),
    title: ls("\u0634\u063A\u0644\u0646\u0627 \u0643\u0645\u0627 \u064A\u0631\u0627\u0647 \u062C\u0645\u0647\u0648\u0631\u0647\u0645.", "Our work, the way their audience sees it."),
    lead: lt("\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0634\u0639\u0627\u0631 \u0623\u064A \u0639\u0645\u064A\u0644 \u0648\u062A\u0635\u0641\u0651\u062D \u0645\u0627 \u0635\u0646\u0639\u0646\u0627\u0647 \u0645\u0639\u0647\u060C \u062A\u0645\u0627\u0645\u0627\u064B \u0643\u0627\u0644\u0633\u062A\u0648\u0631\u064A.", "Tap a client\u2019s logo and flip through what we made together, just like stories."),
    hint: ls("\u0623\u0645\u062B\u0644\u0629 \u0645\u0624\u0642\u062A\u0629 \u2014 \u062A\u064F\u0633\u062A\u0628\u062F\u0644 \u0628\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629.", "Temporary samples \u2014 to be replaced with real client work."),
    clients: SAMPLE_STORY_CLIENTS
  }));
}

// src/lib/polish.ts
var clone = (v) => v === void 0 ? v : JSON.parse(JSON.stringify(v));
var ls2 = (ar2, en2) => ({ _type: "localeString", ar: ar2, en: en2 });
var PROMISE = {
  ar: "30 \u062F\u0642\u064A\u0642\u0629\u060C \u062A\u062E\u0631\u062C \u0645\u0646\u0647\u0627 \u0628\u0623\u0643\u0628\u0631 3 \u062A\u0633\u0631\u064A\u0628\u0627\u062A \u0641\u064A \u062A\u0633\u0648\u064A\u0642\u0643\u060C \u0633\u0648\u0627\u0621 \u0639\u0645\u0644\u062A \u0645\u0639\u0646\u0627 \u0623\u0648 \u0644\u0627.",
  en: "30 minutes. You leave with the 3 biggest leaks in your marketing, whether you work with us or not."
};
var OLD_PROMISE = { ar: ["\u0646\u0631\u062F \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629 [\u0648\u0639\u062F \u064A\u0624\u0643\u062F\u0647 ClearUp]"], en: ["We reply within 24 hours [promise to be confirmed by ClearUp]"] };
var TEAM_PLACEHOLDERS = [
  ["\u064A\u062D\u064A\u0649 \u0623\u0628\u0648 \u0646\u062F\u0649", "Yahya Abunada", "\u0633\u0627\u0645\u0631 \u062E\u0644\u064A\u0644", "Samer Khalil"],
  ["\u0639\u0647\u062F \u0639\u064A\u062F", "Ahed Eid", "\u0631\u064A\u0645 \u062D\u0633\u0646", "Reem Hassan"],
  ["\u062D\u0627\u0632\u0645 \u0647\u0646\u062F\u0627\u0648\u064A", "Hazem Hendawi", "\u0643\u0631\u064A\u0645 \u064A\u0648\u0633\u0641", "Kareem Yousef"],
  ["\u0645\u062C\u062F \u0623\u0628\u0648 \u0633\u0643\u0631\u0627\u0646", "Majd Abu Sakran", "\u0645\u0627\u0644\u0643 \u0639\u0645\u0631", "Malek Omar"],
  ["\u0644\u064A\u0646\u0627 \u0627\u0644\u0634\u0631\u0641\u0627", "Lina Alshurafa", "\u0633\u0627\u0631\u0629 \u0646\u0628\u064A\u0644", "Sara Nabil"],
  ["\u0631\u0648\u0627\u0621 \u0623\u0628\u0648 \u0627\u0644\u0639\u0648\u0631", "Rewaa Abo Alawar", "\u0644\u064A\u0627\u0646 \u0641\u0627\u0631\u0633", "Layan Fares"],
  ["\u062F\u0627\u0646\u0627 \u0639\u064A\u062F", "Dana Eid", "\u0647\u0628\u0629 \u0645\u0631\u0627\u062F", "Heba Murad"],
  ["\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0623\u0628\u0648 \u0648\u0631\u062F\u0629", "Abedalrahman Abuwarda", "\u0639\u0645\u0631 \u0646\u0627\u0635\u0631", "Omar Nasser"]
];
var COPY_RULES = [
  // hero: who we are and what you get, in plain words; the booking call is free
  { type: "heroSection", page: "home", path: "kicker", ar: [["\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637"], "\u0648\u0643\u0627\u0644\u0629 \u062A\u0633\u0648\u064A\u0642 \u0648\u0646\u0645\u0648"], en: [["For Courageous CEOs Only"], "Marketing & growth agency"] },
  {
    type: "heroSection",
    page: "home",
    path: "lead",
    ar: [["\u0646\u062D\u0648\u0651\u0644 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0625\u0644\u0649 \u0646\u0638\u0627\u0645 \u0646\u0645\u0648 \u0648\u0627\u0636\u062D \u064A\u0645\u0643\u0646 \u0642\u064A\u0627\u0633\u0647\u060C \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u062D\u062A\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645."], "\u0646\u062D\u0648\u0651\u0644 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u062A\u0633\u0648\u064A\u0642\u0643 \u0625\u0644\u0649 \u0646\u0638\u0627\u0645 \u064A\u062C\u0644\u0628 \u0644\u0643 \u0639\u0645\u0644\u0627\u0621\u060C \u0648\u062A\u0639\u0631\u0641 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0645\u0646 \u0623\u064A\u0646 \u062C\u0627\u0621 \u0643\u0644 \u0639\u0645\u064A\u0644."],
    en: [["We turn an SME\u2019s marketing budget into one clear, measurable growth system \u2014 from strategy all the way to the numbers dashboard."], "We turn your marketing budget into a system that brings you customers, and you know by the numbers where every customer came from."]
  },
  { type: "heroSection", page: "home", path: "system", ar: [["The Clear Up System\u2122"], "\u0646\u0638\u0627\u0645 ClearUp \u0644\u0644\u0646\u0645\u0648"] },
  { type: "heroSection", page: "home", path: "note", ar: [["\u0645\u0643\u0627\u0644\u0645\u0629 30 \u062F\u0642\u064A\u0642\u0629 \xB7 \u0628\u062F\u0648\u0646 \u0627\u0644\u062A\u0632\u0627\u0645"], "\u0645\u0643\u0627\u0644\u0645\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 30 \u062F\u0642\u064A\u0642\u0629 \xB7 \u0628\u062F\u0648\u0646 \u0627\u0644\u062A\u0632\u0627\u0645"], en: [["30-minute call \xB7 no commitment"], "Free 30-minute call \xB7 no commitment"] },
  // «الدليل قبل الادعاء» → «آراء العملاء»: what clients said, with their names
  { type: "proofSection", page: "home", path: "eyebrow", ar: [["\u0627\u0644\u0646\u062A\u0627\u0626\u062C"], "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621"], en: [["Results"], "What clients say"] },
  { type: "proofSection", page: "home", path: "title", ar: [["\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u062F\u0639\u0627\u0621."], "\u0646\u062A\u0627\u0626\u062C \u0628\u0623\u0633\u0645\u0627\u0621 \u0623\u0635\u062D\u0627\u0628\u0647\u0627."], en: [["Proof before claims."], "Results, with the names behind them."] },
  {
    type: "proofSection",
    page: "home",
    path: "lead",
    ar: [["\u0643\u0644 \u0631\u0642\u0645 \u0647\u0646\u0627 \u0645\u0631\u0628\u0648\u0637 \u0628\u0627\u0633\u0645 \u0639\u0645\u064A\u0644 \u0648\u0641\u062A\u0631\u0629 \u0632\u0645\u0646\u064A\u0629. \u0645\u0627 \u0644\u0645 \u064A\u062A\u0648\u0641\u0631 \u0628\u0639\u062F\u060C \u062A\u0631\u0643\u0646\u0627\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0628\u0648\u0636\u0648\u062D."], "\u0643\u0644 \u0631\u0642\u0645 \u0647\u0646\u0627 \u0645\u0631\u0628\u0648\u0637 \u0628\u0627\u0633\u0645 \u0639\u0645\u064A\u0644 \u0648\u0641\u062A\u0631\u0629 \u0632\u0645\u0646\u064A\u0629."],
    en: [["Every number here is tied to a client name and a time period. Where we don\u2019t have it yet, we left it visibly blank."], "Every number here is tied to a client name and a time period."]
  },
  // the booking promise next to every «book» button
  { type: "ctaBandSection", page: "*", path: "lead", ar: [OLD_PROMISE.ar, PROMISE.ar], en: [OLD_PROMISE.en, PROMISE.en] },
  { type: "finalCtaSection", page: "*", path: "promise", ar: [OLD_PROMISE.ar, PROMISE.ar], en: [OLD_PROMISE.en, PROMISE.en] },
  // Arabic inside /ar (the brand name ClearUp stays)
  { type: "systemSection", page: "*", path: "eyebrow", ar: [["The Clear Up System\u2122"], "\u0646\u0638\u0627\u0645 ClearUp"] },
  { type: "pageHeadSection", page: "services", path: "title", ar: [["The Clear Up System\u2122"], "\u0646\u0638\u0627\u0645 ClearUp \u0644\u0644\u0646\u0645\u0648"] },
  { type: "caseStudy", page: "*", path: "did.*", ar: [["\u062D\u0633\u0651\u0646\u0651\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0639\u0628\u0631 Sprints"], "\u062D\u0633\u0651\u0646\u0651\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0639\u0628\u0631 \u062F\u0648\u0631\u0627\u062A \u062A\u062D\u0633\u064A\u0646 \u0642\u0635\u064A\u0631\u0629"] },
  { type: "founderSection", page: "*", path: "role", ar: [["\u0627\u0644\u0645\u0624\u0633\u0633 \xB7 Head of Growth"], "\u0627\u0644\u0645\u0624\u0633\u0633 \xB7 \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0646\u0645\u0648"] },
  { type: "founderSection", page: "*", path: "body", ar: [["\u0645\u062F\u0631\u0651\u0628 Growth Marketing\u060C \u0648\u064A\u0639\u0645\u0644 \u0645\u0639"], "\u0645\u062F\u0631\u0651\u0628 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0646\u0645\u0648\u060C \u0648\u064A\u0639\u0645\u0644 \u0645\u0639"], prefix: true },
  // About's opening line had no name before «مدرّب …»: neutral wording, nobody invented
  { type: "pageHeadSection", page: "about", path: "lead", ar: [["\u0645\u062F\u0631\u0651\u0628 Growth Marketing\u060C \u0648\u064A\u0639\u0645\u0644 \u0645\u0639"], "\u0646\u0639\u0645\u0644 \u0645\u0639"], en: [["A growth-marketing coach who works with"], "We work with"], prefix: true },
  { type: "teamSection", page: "*", path: "members.*.role", ar: [["CTO"], "\u0627\u0644\u0645\u062F\u064A\u0631 \u0627\u0644\u062A\u0642\u0646\u064A"] },
  { type: "teamSection", page: "*", path: "members.*.role#2", ar: [["CIO"], "\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A"] },
  // About: no real people's names on the team (Mohamed, Nov 8, 2026: «حط أي أسماء وهمية») — each real name from
  // their old site becomes a made-up placeholder name; the roles stay. A name the admin types himself is kept.
  ...TEAM_PLACEHOLDERS.map(([ar2, en2, toAr, toEn], i) => ({ type: "teamSection", page: "*", path: `members.*.name#${i + 1}`, ar: [[ar2], toAr], en: [[en2], toEn] }))
];
var SETTINGS_RULES = [
  { type: "settings", page: "", path: "metaTitle", ar: [["ClearUp \u2014 \u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637"], "ClearUp \u2014 \u0648\u0643\u0627\u0644\u0629 \u062A\u0633\u0648\u064A\u0642 \u0648\u0646\u0645\u0648"], en: [["ClearUp \u2014 For Courageous CEOs Only"], "ClearUp \u2014 Marketing & growth agency"] },
  { type: "settings", page: "", path: "chatbot.faq.*.q", ar: [["\u0643\u064A\u0641 \u062A\u0639\u0645\u0644\u0648\u0646\u061F \u0645\u0627 \u0647\u0648 The Clear Up System\u061F"], "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644\u0648\u0646\u061F \u0645\u0627 \u0647\u0648 \u0646\u0638\u0627\u0645 ClearUp\u061F"] },
  { type: "settings", page: "", path: "chatbot.faq.*.a", ar: [["\u0627\u0644\u0645\u0624\u0633\u0633 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645 (Head of Growth)\u060C \u0645\u062F\u0631\u0651\u0628 Growth Marketing"], "\u0627\u0644\u0645\u0624\u0633\u0633 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645 (\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0646\u0645\u0648)\u060C \u0645\u062F\u0631\u0651\u0628 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0646\u0645\u0648"], prefix: true }
];
function targets(obj, path) {
  const parts = path.replace(/#\d+$/, "").split(".");
  let cur = [{ node: obj, label: "" }];
  const out = [];
  parts.forEach((p, i) => {
    const last = i === parts.length - 1;
    const next = [];
    for (const c of cur) {
      if (!c.node || typeof c.node !== "object") continue;
      const keys = p === "*" ? Array.isArray(c.node) ? c.node.map((_, k) => k) : [] : [p];
      for (const k of keys) {
        const label = c.label ? `${c.label}.${k}` : String(k);
        if (last) out.push({ parent: c.node, key: k, label });
        else next.push({ node: c.node[k], label });
      }
    }
    cur = next;
  });
  return out;
}
function applyRule(obj, r, where, changes) {
  for (const t2 of targets(obj, r.path)) {
    const v = t2.parent[t2.key];
    if (!v || typeof v !== "object") continue;
    for (const lang of ["ar", "en"]) {
      const rule = r[lang];
      const cur = v[lang];
      if (!rule || typeof cur !== "string") continue;
      const [olds, to] = rule;
      for (const old of olds) {
        const hit = r.prefix ? cur.startsWith(old) : cur.trim() === old;
        if (!hit) continue;
        const next = r.prefix ? to + cur.slice(old.length) : to;
        if (next === cur) break;
        changes.push({ where, field: `${t2.label}.${lang}`, from: cur, to: next });
        v[lang] = next;
        break;
      }
    }
  }
}
var OLD_STATS = ["100+", "28", "$4.7M+"];
function heroStat(sections2, changes) {
  const hero = sections2.find((s2) => s2.type === "heroSection" && (s2.page || "home") === "home");
  const stats = hero?.data?.stats;
  if (!hero || !Array.isArray(stats) || stats.length !== 3) return;
  if (!stats.every((x, i) => x?.v?.ar === OLD_STATS[i] && x?.src === "site")) return;
  const noon = sections2.find((s2) => s2.type === "caseStudy" && s2.data?.slug === "al-noon-digital");
  const m = noon?.data?.metrics ?? [];
  const roi = m.find((x) => x?.v?.ar === "8\xD7");
  const days = m.find((x) => x?.v?.ar === "60");
  if (!roi || !days) return;
  const client = noon.data.client ?? ls2("\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629", "Al Noon Digital");
  const next = [{
    _key: "kstatnoon",
    _type: "stat",
    src: "case",
    v: ls2("8\xD7", "8\xD7"),
    l: ls2(`\u0646\u0645\u0648 \u0627\u0644\u0639\u0627\u0626\u062F \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0644\u0640\xAB${client.ar}\xBB \u062E\u0644\u0627\u0644 60 \u064A\u0648\u0645\u0627\u064B`, `growth in ROI for ${client.en} in 60 days`)
  }];
  changes.push({ where: `home/heroSection ${hero.id}`, field: "stats", from: stats.map((x) => `${x.v?.ar} ${x.l?.ar}`).join(" \xB7 "), to: `8\xD7 ${next[0].l.ar}` });
  hero.data.stats = next;
}
var HOME_FAQ_ID = "kfaqhome";
function homeOrder(sections2, changes) {
  const on = (s2) => (s2.page || "home") === "home";
  let out = sections2.slice();
  const teaser = out.find((s2) => on(s2) && s2.type === "servicesTeaserSection");
  if (teaser && !teaser.hidden) {
    teaser.hidden = true;
    changes.push({ where: `home/servicesTeaserSection ${teaser.id}`, field: "hidden", from: false, to: true });
  }
  const idx = (pred) => out.findIndex(pred);
  const proofI = idx((s2) => on(s2) && s2.type === "proofSection");
  const storiesI = idx((s2) => on(s2) && s2.type === "clientStoriesSection");
  if (proofI >= 0 && storiesI > proofI) {
    const [st] = out.splice(storiesI, 1);
    out.splice(proofI, 0, st);
    changes.push({ where: `home/clientStoriesSection ${st.id}`, field: "position", from: "after the testimonials", to: "just before the testimonials" });
  }
  if (!out.some((s2) => on(s2) && s2.type === "faqSection")) {
    const src = out.find((s2) => s2.page === "services" && s2.type === "faqSection");
    const d = src?.data ?? {};
    if (Array.isArray(d.items) && d.items.length) {
      const faq = { id: HOME_FAQ_ID, page: "home", type: "faqSection", hidden: false, data: { ...clone(d), anchor: "faq" } };
      const proof = idx((s2) => on(s2) && s2.type === "proofSection");
      const band = idx((s2) => on(s2) && s2.type === "ctaBandSection");
      const at = proof >= 0 ? proof + 1 : band >= 0 ? band : out.filter(on).length;
      out = [...out.slice(0, at), faq, ...out.slice(at)];
      changes.push({ where: `home/faqSection ${HOME_FAQ_ID}`, field: "(new section)", from: null, to: `the Services FAQ on Home too (the same ${d.items.length} questions \u2014 one FAQ for the whole site, lib/view.ts sharedSource)` });
    }
  }
  return out;
}
function polishContent(c) {
  const changes = [];
  const settings = clone(c.settings ?? {});
  const sections2 = clone(c.sections ?? []);
  for (const r of SETTINGS_RULES) applyRule(settings, r, "settings", changes);
  for (const s2 of sections2) {
    const page = s2.page || "home";
    for (const r of COPY_RULES) {
      if (r.type !== s2.type || r.page !== "*" && r.page !== page) continue;
      applyRule(s2.data, r, `${page}/${s2.type} ${s2.id}`, changes);
    }
  }
  heroStat(sections2, changes);
  const ordered = homeOrder(sections2, changes);
  return { content: { ...c, settings, sections: ordered }, changes };
}

// src/lib/pages.ts
var PAGE_IDS = ["home", "services", "work", "about", "contact", "sectors", "accelerator", "grant", "assessment", "sector-development", "sector-education", "sector-relief", "sector-health"];
var CASES = "cases";
var CASE_TYPE = "caseStudy";
var PAGE_INFO = {
  home: { title: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", slug: "" },
  services: { title: "\u0627\u0644\u0628\u0631\u0627\u0645\u062C", slug: "programs" },
  // Nov 24, 2026: /programs/ (the old /services/ redirects)
  work: { title: "\u0623\u0639\u0645\u0627\u0644\u0646\u0627", slug: "work" },
  about: { title: "\u0645\u0646 \u0646\u062D\u0646", slug: "about" },
  contact: { title: "\u062A\u0648\u0627\u0635\u0644", slug: "contact" },
  sectors: { title: "\u0627\u0644\u0642\u0637\u0627\u0639\u0627\u062A", slug: "sectors" },
  "sector-development": { title: "\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u062A\u0646\u0645\u0648\u064A\u0629", slug: "sectors/development" },
  "sector-education": { title: "\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0648\u0627\u0644\u0645\u062F\u0627\u0631\u0633", slug: "sectors/education" },
  "sector-relief": { title: "\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u0625\u063A\u0627\u062B\u064A\u0629", slug: "sectors/relief" },
  "sector-health": { title: "\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u0635\u062D\u064A\u0629", slug: "sectors/health" },
  accelerator: { title: "\u0627\u0644\u0645\u0633\u0631\u0651\u0639\u0629 \u0627\u0644\u0630\u0643\u064A\u0629", slug: "accelerator" },
  // Nov 29, 2026: «منحة العقل الذكي» — the accelerator's grant as its own landing page, under the accelerator
  grant: { title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u0639\u0642\u0644 \u0627\u0644\u0630\u0643\u064A", slug: "accelerator/grant" },
  assessment: { title: "\u0627\u0644\u0645\u0634\u062E\u0651\u0635 \u0627\u0644\u0630\u0643\u064A", slug: "assessment" },
  cases: { title: "\u0642\u0635\u0635 \u0627\u0644\u0639\u0645\u0644\u0627\u0621", slug: "work" }
};
var isPageId = (p) => typeof p === "string" && PAGE_IDS.includes(p);
var pageOf = (s2) => s2.page || "home";
function pagePath(lang, page, caseSlug) {
  const seg = isPageId(page) || page === CASES ? PAGE_INFO[page].slug : page;
  return `/${lang}/${seg ? seg + "/" : ""}${caseSlug ? caseSlug + "/" : ""}`;
}
function resolveHref(href, lang, onPage = "home", anchorsHere = []) {
  const h = typeof href === "string" ? href.trim() : "";
  if (!h) return pagePath(lang, "contact");
  if (/^(https?:|mailto:|tel:|\/\/)/i.test(h)) return h;
  if (h.startsWith("#")) {
    if (onPage === "home" || anchorsHere.includes(h.slice(1))) return h;
    return pagePath(lang, "home") + h;
  }
  if (h.startsWith("/")) {
    const clean = h.replace(/^\/(ar|en)(?=\/|$)/, "");
    const seg = clean.split("/").filter(Boolean);
    return `/${lang}/${seg.length ? seg.join("/") + "/" : ""}`;
  }
  return h;
}
function hrefPage(href) {
  const h = typeof href === "string" ? href.trim().replace(/^\/(ar|en)(?=\/|$)/, "") : "";
  if (!h.startsWith("/")) return null;
  const seg = h.split("/").filter(Boolean);
  if (!seg.length) return "home";
  if (seg[0] === "services") return "services";
  const path = seg.join("/");
  const hit = Object.entries(PAGE_INFO).filter(([k, v]) => k !== CASES && v.slug && (path === v.slug || path.startsWith(v.slug + "/"))).sort((a, b) => b[1].slug.length - a[1].slug.length)[0];
  return hit ? hit[0] : null;
}
var isPlaceholder = (v) => {
  if (typeof v !== "string") return false;
  const s2 = v.trim();
  return !s2 || /\[[^\]]*\]/.test(s2);
};
var filled = (v) => typeof v === "string" && !isPlaceholder(v);
function slugify(s2) {
  return String(s2 || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
var validSlug = (s2) => typeof s2 === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s2) && s2.length <= 60;
function uniqueSlugs(rows) {
  const seen = /* @__PURE__ */ new Set();
  return rows.map((r) => {
    if (r.type !== CASE_TYPE) return r;
    const d = r.data;
    const base = validSlug(d.slug) ? d.slug : slugify(d.client?.en || "") || "case";
    let s2 = base, i = 2;
    while (seen.has(s2)) s2 = `${base}-${i++}`;
    seen.add(s2);
    return s2 === d.slug ? r : { ...r, data: { ...d, slug: s2 } };
  });
}
var n = 0;
var key = (p) => `k${p}${(++n).toString(16).padStart(4, "0")}`;
var ls3 = (ar2, en2) => ({ _type: "localeString", ar: ar2, en: en2 });
var lt2 = (ar2, en2) => ({ _type: "localeText", ar: ar2, en: en2 });
var lsk = (ar2, en2) => ({ ...ls3(ar2, en2), _key: key("s") });
var clone2 = (v) => v === void 0 ? v : JSON.parse(JSON.stringify(v));
var row = (page, type, data, id, hidden = false) => ({ id: id ?? key("p"), page, type, hidden, data });
var NEW_COPY = {
  nav: {
    home: ls3("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Home"),
    services: ls3("\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0646\u0638\u0627\u0645", "Services & System"),
    work: ls3("\u0623\u0639\u0645\u0627\u0644\u0646\u0627", "Our work"),
    about: ls3("\u0645\u0646 \u0646\u062D\u0646", "About"),
    contact: ls3("\u062C\u0644\u0633\u0629 \u062A\u0634\u062E\u064A\u0635 \u0645\u062C\u0627\u0646\u064A\u0629", "Free diagnosis session"),
    sectors: ls3("\u0627\u0644\u0642\u0637\u0627\u0639\u0627\u062A", "Sectors"),
    accelerator: ls3("\u0627\u0644\u0645\u0633\u0631\u0651\u0639\u0629 \u0627\u0644\u0630\u0643\u064A\u0629", "AI Accelerator"),
    grant: ls3("\u0645\u0646\u062D\u0629 \u0627\u0644\u0639\u0642\u0644 \u0627\u0644\u0630\u0643\u064A", "Smart Brain Grant"),
    assessment: ls3("\u0627\u0644\u0645\u0634\u062E\u0651\u0635 \u0627\u0644\u0630\u0643\u064A", "Readiness assessment"),
    "sector-development": ls3("\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u062A\u0646\u0645\u0648\u064A\u0629", "Development organizations"),
    "sector-education": ls3("\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0648\u0627\u0644\u0645\u062F\u0627\u0631\u0633", "Schools & education"),
    "sector-relief": ls3("\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u0625\u063A\u0627\u062B\u064A\u0629", "Relief organizations"),
    "sector-health": ls3("\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u0635\u062D\u064A\u0629", "Health organizations")
  },
  crumbsHome: ls3("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Home"),
  /** each inner page's opening summary (pageHeadSection.summary): one or two plain sentences that name ClearUp,
   *  built from wording already on the site, for readers, Google and AI answers. Editable per page. */
  summary: {
    services: lt2("ClearUp \u062A\u0628\u0646\u064A \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0646\u0638\u0627\u0645 \u0646\u0645\u0648 \u0648\u0627\u062D\u062F\u0627\u064B\u060C \u0628\u0633\u062A \u0645\u0631\u0627\u062D\u0644 \u0648\u0623\u0631\u0628\u0639 \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u062E\u062F\u0645\u0627\u062A.", "ClearUp builds one growth system for SMEs, in six stages and four service groups."),
    work: lt2("\u0642\u0635\u0635 \u0639\u0645\u0644\u0627\u0621 ClearUp: \u0644\u0643\u0644 \u0639\u0645\u064A\u0644 \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0648\u0645\u0627\u0630\u0627 \u0641\u0639\u0644\u0646\u0627\u060C \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629.", "ClearUp\u2019s client stories: for each client, the problem, what we did and the result."),
    about: lt2("ClearUp \u0648\u0643\u0627\u0644\u0629 \u0646\u0645\u0648 \u0648\u0627\u0628\u062A\u0643\u0627\u0631 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629. \u0644\u0627 \u0646\u0628\u064A\u0639 \u062A\u0635\u0627\u0645\u064A\u0645\u060C \u0646\u0628\u0646\u064A \u0623\u0646\u0638\u0645\u0629 \u0623\u0631\u0628\u0627\u062D.", "ClearUp is an innovation & growth agency for SMEs. We don\u2019t sell designs. We build profit systems."),
    contact: lt2("\u0627\u062D\u062C\u0632 \u0645\u0639 ClearUp \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D: 30 \u062F\u0642\u064A\u0642\u0629 \u0628\u062F\u0648\u0646 \u0627\u0644\u062A\u0632\u0627\u0645\u060C \u0623\u0648 \u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.", "Book a clarity call with ClearUp: 30 minutes, no commitment. Or reach us straight on WhatsApp.")
  },
  /** the case-study page's own headings (editable in «إعدادات الموقع» → «الصفحات») */
  caseLabels: {
    kicker: ls3("\u0642\u0635\u0629 \u0639\u0645\u064A\u0644", "Client story"),
    problem: ls3("\u0627\u0644\u062A\u062D\u062F\u064A", "The challenge"),
    did: ls3("\u0627\u0644\u062D\u0644: \u0645\u0627\u0630\u0627 \u0641\u0639\u0644\u0646\u0627", "What we did"),
    result: ls3("\u0627\u0644\u0646\u062A\u064A\u062C\u0629", "The result"),
    numbers: ls3("\u0627\u0644\u0646\u062A\u0627\u0626\u062C", "Results"),
    watch: ls3("\u0634\u0627\u0647\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648", "Watch the video"),
    videos: ls3("\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0623\u062E\u0631\u0649", "More videos"),
    more: ls3("\u0642\u0635\u0635 \u0623\u062E\u0631\u0649", "More stories"),
    read: ls3("\u0627\u0642\u0631\u0623 \u0627\u0644\u0642\u0635\u0629", "Read the story"),
    all: ls3("\u0643\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644", "All our work"),
    works: ls3("\u0627\u0644\u0623\u0639\u0645\u0627\u0644", "The work"),
    testimonial: ls3("\u0631\u0623\u064A \u0627\u0644\u0639\u0645\u064A\u0644", "In their words")
  }
};
function fromLegacy(legacy) {
  n = 0;
  const src = (legacy.sections ?? []).filter((s2) => pageOf(s2) === "home");
  const by = (type) => src.find((s2) => s2.type === type);
  const data = (type) => clone2(by(type)?.data ?? {});
  const keep = (page, type, patch = {}) => {
    const s2 = by(type);
    if (!s2) return [];
    return [{ id: s2.id, page, type, hidden: !!s2.hidden, data: { ...clone2(s2.data), ...patch } }];
  };
  const settings = clone2(legacy.settings ?? {});
  const hero = data("heroSection");
  const results = data("resultsSection");
  const stories = data("testimonialsSection");
  const founder = data("founderSection");
  const final = data("finalCtaSection");
  const services = data("servicesSection");
  settings.navLinks = [
    { _key: key("n"), _type: "navLink", href: "/services/", label: NEW_COPY.nav.services },
    { _key: key("n"), _type: "navLink", href: "/work/", label: NEW_COPY.nav.work },
    { _key: key("n"), _type: "navLink", href: "/about/", label: NEW_COPY.nav.about },
    { _key: key("n"), _type: "navLink", href: "/contact/", label: NEW_COPY.nav.contact }
  ];
  settings.ctaHref = "/contact/";
  settings.pageMeta = Object.fromEntries(PAGE_IDS.map((p) => [p, { title: ls3("", ""), description: lt2("", "") }]));
  const band = (page) => row(page, "ctaBandSection", {
    title: clone2(final.title) ?? [lsk("\u062C\u0627\u0647\u0632 \u062A\u063A\u064A\u0651\u0631", "Ready to change"), lsk("\u0637\u0631\u064A\u0642\u0629 \u0634\u063A\u0644\u0643\u061F", "the way you work?")],
    lead: clone2(final.promise) ?? lt2("", ""),
    cta: clone2(hero.cta) ?? ls3("\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D", "Book a clarity call"),
    whatsapp: clone2(final.whatsapp) ?? ls3("\u0623\u0648 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628", "Or straight on WhatsApp")
  });
  const head = (page, eyebrow, title, lead) => row(page, "pageHeadSection", { eyebrow, title, summary: clone2(NEW_COPY.summary[page]) ?? lt2("", ""), lead });
  const sections2 = [];
  sections2.push(...keep("home", "heroSection"));
  sections2.push(...keep("home", "clientsSection"));
  sections2.push(...keep("home", "problemSection"));
  sections2.push(...keep("home", "systemSection", { compact: true, more: ls3("\u0627\u0644\u0646\u0638\u0627\u0645 \u0643\u0627\u0645\u0644\u0627\u064B \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A", "The full system & services") }));
  sections2.push(row("home", "proofSection", {
    eyebrow: clone2(results.eyebrow) ?? ls3("\u0627\u0644\u0646\u062A\u0627\u0626\u062C", "Results"),
    title: clone2(results.title) ?? ls3("\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u062F\u0639\u0627\u0621.", "Proof before promises."),
    lead: clone2(results.lead) ?? lt2("", ""),
    read: clone2(results.more) ?? ls3("\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629", "See the full story"),
    all: ls3("\u0643\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644", "All our work"),
    limit: 3
  }));
  sections2.push(row("home", "clientStoriesSection", sampleClientStories(), "kstorieshome"));
  sections2.push(row("home", "servicesTeaserSection", {
    eyebrow: clone2(services.eyebrow) ?? ls3("\u0627\u0644\u062E\u062F\u0645\u0627\u062A", "Services"),
    title: clone2(services.title) ?? ls3("", ""),
    more: ls3("\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0646\u0638\u0627\u0645", "All services & the system")
  }));
  sections2.push(band("home"));
  sections2.push(head("services", ls3("\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0646\u0638\u0627\u0645", "Services & System"), clone2(hero.system) ?? ls3("The Clear Up System\u2122", "The Clear Up System\u2122"), clone2(hero.lead) ?? lt2("", "")));
  sections2.push(...keep("services", "systemSection").map((s2) => ({ ...s2, id: key("p") })));
  sections2.push(...keep("services", "servicesSection"));
  sections2.push(...keep("services", "ninetySection"));
  sections2.push(...keep("services", "auditSection"));
  sections2.push(...keep("services", "faqSection"));
  sections2.push(band("services"));
  sections2.push(head("work", ls3("\u0623\u0639\u0645\u0627\u0644\u0646\u0627", "Our work"), clone2(stories.title) ?? ls3("", ""), clone2(results.lead) ?? lt2("", "")));
  sections2.push(row("work", "clientStoriesSection", { ...sampleClientStories(), clients: [], mirror: true, hint: ls3("", "") }, "kstorieswork"));
  sections2.push(row("work", "workIndexSection", { read: clone2(results.more) ?? ls3("\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629", "See the full story"), empty: ls3("\u0642\u0635\u0635 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0642\u0631\u064A\u0628\u0627\u064B.", "Client stories coming soon.") }));
  sections2.push(...keep("work", "clientsSection").map((s2) => ({ ...s2, id: key("p") })));
  sections2.push(band("work"));
  const members = Array.isArray(founder.members) ? founder.members : [];
  sections2.push(head("about", clone2(founder.eyebrow) ?? ls3("\u0645\u0646 \u0646\u062D\u0646", "About"), clone2(hero.kicker) ?? ls3("\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637", "For Courageous CEOs Only"), clone2(founder.body) ?? lt2("", "")));
  sections2[sections2.length - 1].data.facts = [{ ...ls3("\u0633\u062C\u0644 \u062A\u062C\u0627\u0631\u064A \u0631\u0642\u0645 60784", "Commercial Registration No. 60784"), _key: "kf0001" }, { ...ls3("\u062A\u0623\u0633\u0633\u062A 2023", "Founded 2023"), _key: "kf0002" }];
  sections2.push(...keep("about", "founderSection", { members: [], team: ls3("", ""), teamNote: ls3("", "") }));
  sections2.push(row("about", "teamSection", {
    eyebrow: clone2(founder.team) ?? ls3("\u0627\u0644\u0641\u0631\u064A\u0642", "Team"),
    title: ls3("\u0627\u0644\u0641\u0631\u064A\u0642", "The team"),
    note: clone2(founder.teamNote) ?? ls3("", ""),
    members: members.map((m) => {
      const [name, role] = String(m?.ar ?? m ?? "").split(/\s*·\s*/);
      const [nameEn, roleEn] = String(m?.en ?? "").split(/\s*·\s*/);
      return { _key: key("m"), _type: "member", name: ls3(name ?? "", nameEn ?? ""), role: ls3(role ?? "", roleEn ?? ""), photo: null };
    })
  }));
  sections2.push(row("about", "manifestoSection", {
    kicker: clone2(hero.kicker) ?? ls3("\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637", "For Courageous CEOs Only"),
    lines: [
      ...Array.isArray(hero.title) ? hero.title.map((t2) => ({ ...clone2(t2), _key: key("l") })) : [],
      ...settings.footerLine ? [{ ...clone2(settings.footerLine), _key: key("l") }] : []
    ]
  }));
  sections2.push(band("about"));
  const ft = Array.isArray(final.title) ? final.title : [];
  sections2.push(head("contact", ls3("\u062A\u0648\u0627\u0635\u0644", "Contact"), ls3(ft.map((t2) => t2?.ar ?? "").join(" "), ft.map((t2) => t2?.en ?? "").join(" ")), clone2(hero.note) ?? lt2("", "")));
  sections2.push(...keep("contact", "finalCtaSection"));
  sections2.push(row("contact", "contactInfoSection", {
    title: ls3("\u0623\u0648 \u062A\u0648\u0627\u0635\u0644 \u0645\u0628\u0627\u0634\u0631\u0629", "Or reach us directly"),
    whatsapp: ls3("\u0648\u0627\u062A\u0633\u0627\u0628", "WhatsApp"),
    email: ls3("\u0627\u0644\u0628\u0631\u064A\u062F", "Email"),
    city: ls3("\u0627\u0644\u0645\u0643\u0627\u0646", "Location"),
    social: ls3("\u062A\u0627\u0628\u0639\u0646\u0627", "Follow us")
  }));
  const resultCases = Array.isArray(results.cases) ? results.cases : [];
  const items = Array.isArray(stories.items) ? stories.items : [];
  const findCase = (client) => resultCases.find((c) => {
    const a = String(c?.client?.ar ?? ""), b = String(client?.ar ?? "");
    return a && b && (a.includes(b) || b.includes(a));
  });
  for (const it of items) {
    const roleAr = String(it?.role?.ar ?? ""), roleEn = String(it?.role?.en ?? "");
    const [rAr, cAr] = roleAr.includes("\xB7") ? roleAr.split(/\s*·\s*/) : ["", ""];
    const [rEn, cEn] = roleEn.includes("\xB7") ? roleEn.split(/\s*·\s*/) : ["", ""];
    const companyIsName = !cAr || /قصة نجاح|Success story/.test(roleAr + roleEn);
    const client = companyIsName ? clone2(it.name) : ls3(cAr, cEn);
    const rc = findCase(client);
    const person = companyIsName ? null : clone2(it.name);
    const metrics = (Array.isArray(rc?.metrics) ? rc.metrics : []).map((m) => ({ _key: key("x"), _type: "metric", v: clone2(m.v), l: clone2(m.l) }));
    sections2.push(row(CASES, CASE_TYPE, {
      slug: slugify(String(client?.en ?? "")),
      client,
      logo: null,
      industry: clone2(rc?.sector) ?? ls3("[\u0627\u0644\u0645\u062C\u0627\u0644]", "[Industry]"),
      period: clone2(rc?.period) ?? ls3("[\u0627\u0644\u0641\u062A\u0631\u0629]", "[Period]"),
      summary: companyIsName && /·/.test(roleAr) ? ls3(rAr ? roleAr.split(/\s*·\s*/)[1] : "", rEn ? roleEn.split(/\s*·\s*/)[1] : "") : !cAr ? clone2(it.role) : ls3("", ""),
      cover: clone2(it.poster) ?? null,
      problem: clone2(rc?.problem) ?? lt2("[\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0628\u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]", "[The problem, in one sentence from the client]"),
      did: Array.isArray(rc?.built) && rc.built.length ? rc.built.map((b) => ({ ...clone2(b), _key: key("d") })) : [lsk("[\u0645\u0627 \u0631\u0643\u0651\u0628\u0646\u0627\u0647]", "[What we built]")],
      result: lt2("[\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629]", "[The result, in one sentence]"),
      metrics: metrics.length ? metrics : [{ _key: key("x"), _type: "metric", v: ls3("[\u061F]", "[?]"), l: ls3("[\u0627\u0644\u0645\u0642\u064A\u0627\u0633]", "[Metric]") }],
      // the video file the one-page site already serves (/media/…mp4) rides with its Instagram link, so the story
      // viewer plays the file itself (sound, its own length) instead of Instagram's embed
      videos: it.videoUrl ? [{ _key: key("v"), _type: "video", url: it.videoUrl, title: ls3(String(it?.name?.ar ?? ""), String(it?.name?.en ?? "")), poster: clone2(it.poster) ?? null, ...it.video?.url ? { file: clone2(it.video) } : {} }] : [],
      testimonial: {
        quote: clone2(stories.quote) ?? lt2("[\u0627\u0642\u062A\u0628\u0627\u0633 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648]", "[A real quote from the video]"),
        name: person ?? ls3("", ""),
        role: person ? ls3(rAr, rEn) : ls3("", "")
      },
      featured: true,
      seo: { title: ls3("", ""), description: lt2("", "") }
    }));
  }
  return polishContent({ settings, sections: uniqueSlugs(sections2) }).content;
}
var isMultiPage = (c) => !!c?.sections?.some((s2) => pageOf(s2) !== "home" || s2.type === CASE_TYPE);

// src/lib/links.ts
function youtubeId(u) {
  if (typeof u !== "string") return null;
  const m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\/?\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/|v\/|e\/)|youtu\.be\/)([\w-]{11})(?![\w-])/i) || u.match(/youtube\.com\/attribution_link\?[^#]*v%3D([\w-]{11})/i);
  return m ? m[1] : null;
}
function instagramPost(u) {
  if (typeof u !== "string") return null;
  const m = u.match(/(?:instagram\.com|instagr\.am)\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]{5,})/i);
  if (!m) return null;
  const t2 = m[1].toLowerCase();
  return { type: t2 === "reels" || t2 === "reel" ? "reel" : t2, code: m[2] };
}

// src/lib/cdn.ts
function storyEmbed(url) {
  if (typeof url !== "string") return null;
  const yt = youtubeId(url);
  if (yt) return { kind: "youtube", id: yt, src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1` };
  const ig = instagramPost(url);
  if (ig) return { kind: "instagram", id: ig.code, src: `https://www.instagram.com/${ig.type}/${ig.code}/embed/` };
  return null;
}

// src/lib/clients.ts
var has = (v) => !!v && typeof v === "object" ? filled(v.ar) || filled(v.en) : filled(v);
var pick = (a, b) => has(a) ? a : b;
var norm = (v) => String(v ?? "").trim().toLowerCase().replace(/\s+/g, " ");
var itemHasMedia = (it) => !!it && !!(it.video && (it.video.url || typeof it.video === "string") || it.image?.url || it.image?.src || storyEmbed(it.link));
function storyClientsOf(all) {
  const own = all.filter((y) => y && y._type === "clientStoriesSection" && !y.mirror);
  const primary = own.find((y) => !y.hidden) ?? own[0] ?? null;
  const ordered = primary ? [primary, ...own.filter((y) => y !== primary)] : [];
  const seen = /* @__PURE__ */ new Set();
  const clients = [];
  for (const s2 of ordered) for (const c of s2.clients ?? []) {
    if (!c || typeof c !== "object") continue;
    const k = String(c._key ?? "");
    if (k && seen.has(k)) continue;
    if (k) seen.add(k);
    clients.push(c);
  }
  return { primary, clients };
}
function clientSlugBase(c) {
  if (validSlug(c.slug)) return c.slug;
  return slugify(c.name?.en || "") || slugify(c.client?.en || "") || ("client-" + slugify(String(c._key || "")).slice(-8) || "client");
}
function caseVideoItem(v) {
  if (!v || typeof v.url !== "string" || !v.url) return null;
  const file = typeof v.file === "string" ? v.file : typeof v.file?.url === "string" && v.file.url ? v.file.url : null;
  return { _type: "storyItem", _key: "tv-" + (v._key || "v"), link: v.url, ...file ? { video: file } : {}, ...v.poster ? { image: v.poster } : {} };
}
function clientRecords(all, opts = {}) {
  const { primary, clients } = storyClientsOf(all);
  const removed = new Set(Array.isArray(primary?.removedCases) ? primary.removedCases.filter((x) => typeof x === "string") : []);
  const caseRows = all.filter((x) => x && x._type === CASE_TYPE && (!x.hidden || x._key === opts.showHidden));
  const used = /* @__PURE__ */ new Set();
  const findCase = (c) => {
    const free = caseRows.filter((r) => !used.has(r._key));
    if (c.caseKey) {
      const r = caseRows.find((x) => x._key === c.caseKey);
      if (r) return r;
    }
    if (validSlug(c.slug)) {
      const r = free.find((x) => x.slug === c.slug && !removed.has(x._key));
      if (r) return r;
    }
    const names = [norm(c.name?.ar), norm(c.name?.en)].filter(Boolean);
    return free.find((x) => !removed.has(x._key) && names.some((n2) => n2 === norm(x.client?.ar) || n2 === norm(x.client?.en))) ?? null;
  };
  const hiddenCase = new Set(all.filter((x) => x && x._type === CASE_TYPE && x.hidden && x._key !== opts.showHidden).map((x) => String(x._key)));
  const out = [];
  for (const c of clients) {
    if (c.caseKey && hiddenCase.has(String(c.caseKey)) && c._key !== opts.showHidden) continue;
    const cr = findCase(c);
    if (cr) used.add(cr._key);
    out.push(merge(c, cr));
  }
  for (const r of caseRows) if (!used.has(r._key) && !removed.has(r._key)) out.push(merge(null, r));
  const taken = /* @__PURE__ */ new Set();
  const order = [...out.filter((x) => x.caseKey && validSlug(x.slug)), ...out.filter((x) => !(x.caseKey && validSlug(x.slug)))];
  for (const x of order) {
    const base = x.slug || "client";
    let s2 = base, i = 2;
    while (taken.has(s2)) s2 = `${base}-${i++}`;
    taken.add(s2);
    x.slug = s2;
  }
  return out;
}
function merge(c, cr) {
  const t2 = c?.testimonial ?? {};
  const st = c?.story ?? {};
  const ct = cr?.testimonial ?? {};
  const caseVideos = Array.isArray(cr?.videos) ? cr.videos.filter((v) => typeof v?.url === "string" && v.url) : [];
  const ownVideo = itemHasMedia(t2.item) ? t2.item : null;
  const tvideo = ownVideo ?? caseVideoItem(caseVideos[0]);
  const results = Array.isArray(st.results) ? st.results.filter((m) => has(m?.v) || has(m?.l)) : [];
  const works = Array.isArray(c?.items) ? c.items.filter(itemHasMedia) : [];
  const testimonial = { quote: pick(t2.quote, ct.quote), name: pick(t2.name, ct.name), role: pick(t2.role, ct.role) };
  const data = {
    ...cr ?? {},
    _type: "clientRecord",
    _key: c?._key || cr?._key,
    client: c && has(c.name) ? c.name : cr?.client ?? c?.name,
    logo: c?.logo ?? cr?.logo ?? null,
    problem: pick(st.challenge, cr?.problem),
    solution: has(st.solution) ? st.solution : null,
    did: has(st.solution) ? [] : cr?.did ?? [],
    metrics: results.length ? results : cr?.metrics ?? [],
    cover: st.cover?.url ? st.cover : cr?.cover ?? null,
    testimonial,
    tvideo,
    // the case row's other videos stay on the client page («فيديوهات أخرى»)
    videos: ownVideo ? caseVideos : caseVideos.slice(1),
    works,
    featured: cr ? cr.featured !== false : true
  };
  delete data.seo;
  if (cr?.seo) data.seo = cr.seo;
  const hasTestimonial = has(testimonial.quote) || !!tvideo;
  const isCase = !!cr || hasTestimonial || has(data.problem) || has(data.solution) || has(data.result) || data.did.some((x) => has(x)) || data.metrics.some((m) => has(m?.v) && has(m?.l));
  const slug = c ? validSlug(c.slug) ? c.slug : cr && validSlug(cr.slug) ? cr.slug : clientSlugBase(c) : validSlug(cr?.slug) ? cr.slug : clientSlugBase(cr ?? {});
  return Object.assign(data, {
    slug,
    isCase,
    hasTestimonial,
    hasPage: isCase || works.length > 0,
    ...cr ? { caseKey: cr._key } : {},
    ...c ? { storyKey: c._key } : {},
    ...cr?.hidden && !c ? { hidden: true } : {}
  });
}
var rawSections = (rows) => rows.map((s2) => ({ ...s2.data, _type: s2.type, _key: s2.id, _page: s2.page || "home", hidden: s2.hidden }));

// src/lib/cms.ts
import { asc } from "drizzle-orm";

// src/db/client.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  adminUsers: () => adminUsers,
  drafts: () => drafts,
  legacySections: () => legacySections,
  legacySiteSettings: () => legacySiteSettings,
  loginAttempts: () => loginAttempts,
  media: () => media,
  sections: () => sections,
  siteSettings: () => siteSettings,
  versions: () => versions
});
import { boolean, integer, jsonb, pgTable, serial, text, timestamp, customType } from "drizzle-orm/pg-core";
var bytea = customType({ dataType: () => "bytea" });
var siteSettings = pgTable("site_v2_settings", {
  id: integer("id").primaryKey().default(1),
  data: jsonb("data").$type().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});
var sections = pgTable("site_v2_sections", {
  id: text("id").primaryKey(),
  page: text("page").notNull().default("home"),
  type: text("type").notNull(),
  position: integer("position").notNull(),
  hidden: boolean("hidden").notNull().default(false),
  data: jsonb("data").$type().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});
var media = pgTable("media", {
  id: text("id").primaryKey(),
  provider: text("provider").notNull(),
  url: text("url").notNull(),
  filename: text("filename").notNull(),
  mime: text("mime").notNull(),
  size: integer("size").notNull(),
  width: integer("width"),
  height: integer("height"),
  bytes: bytea("bytes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
var adminUsers = pgTable("admin_user", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name"),
  sessionVersion: integer("session_version").notNull().default(1),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
var loginAttempts = pgTable("login_attempts", {
  key: text("key").primaryKey(),
  fails: integer("fails").notNull().default(0),
  firstFailAt: timestamp("first_fail_at", { withTimezone: true }).notNull().defaultNow(),
  lockedUntil: timestamp("locked_until", { withTimezone: true })
});
var versions = pgTable("site_v2_versions", {
  id: serial("id").primaryKey(),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
  userEmail: text("user_email"),
  action: text("action").notNull(),
  detail: text("detail"),
  snapshot: jsonb("snapshot").$type().notNull()
});
var drafts = pgTable("site_v2_drafts", {
  id: integer("id").primaryKey().default(1),
  data: jsonb("data").$type().notNull(),
  userEmail: text("user_email"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});
var legacySiteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  data: jsonb("data").$type().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});
var legacySections = pgTable("sections", {
  id: text("id").primaryKey(),
  page: text("page").notNull().default("home"),
  type: text("type").notNull(),
  position: integer("position").notNull(),
  hidden: boolean("hidden").notNull().default(false),
  data: jsonb("data").$type().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

// src/db/client.ts
var isDbConfigured = () => Boolean(process.env.DATABASE_URL);
var g = globalThis;
function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  if (!g.__clearupDb) {
    const url = process.env.DATABASE_URL;
    const local = /@(localhost|127\.0\.0\.1)|host=\/|\?host=/.test(url);
    g.__clearupPool = new Pool({
      connectionString: url,
      max: 5,
      idleTimeoutMillis: 1e4,
      connectionTimeoutMillis: 15e3,
      // Neon free tier wakes from sleep in ~1 s
      ssl: local || /sslmode=disable/.test(url) ? void 0 : { rejectUnauthorized: true }
    });
    g.__clearupDb = drizzle(g.__clearupPool, { schema: schema_exports });
  }
  return g.__clearupDb;
}

// seed/content.json
var content_default = {
  format: "clearup-content",
  version: 1,
  source: "sanity:ydwdl7ec/production",
  exportedAt: "2026-11-01T06:52:39.413Z",
  settings: {
    brandName: "CLEAR UP",
    city: {
      _type: "localeString",
      ar: "\u063A\u0632\u0629\u060C \u0641\u0644\u0633\u0637\u064A\u0646",
      en: "Gaza, Palestine"
    },
    colors: {
      deep: {
        _type: "color",
        hex: "#4B1086"
      },
      ink: {
        _type: "color",
        hex: "#0B0B0F"
      },
      lav: {
        _type: "color",
        hex: "#C19DE6"
      },
      lilac: {
        _type: "color",
        hex: "#D1ADF6"
      },
      muted: {
        _type: "color",
        hex: "#5D5B66"
      },
      paper: {
        _type: "color",
        hex: "#F5F7FA"
      },
      purple: {
        _type: "color",
        hex: "#5B2096"
      },
      second: {
        _type: "color",
        hex: "#8750A5"
      },
      violet: {
        _type: "color",
        hex: "#6B2FA6"
      }
    },
    concept: {
      _type: "localeString",
      ar: "\u0646\u0645\u0648\u0630\u062C \u062A\u0635\u0645\u064A\u0645 (Concept) \u2014 \u0644\u064A\u0633 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0646\u0647\u0627\u0626\u064A",
      en: "Design concept \u2014 not the final site"
    },
    cta: {
      _type: "localeString",
      ar: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
      en: "Book a clarity call"
    },
    ctaHref: "#book",
    ctaShort: {
      _type: "localeString",
      ar: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629",
      en: "Book a call"
    },
    email: "info@clearupagency.com",
    font: "thmanyah",
    footerLine: {
      _type: "localeString",
      ar: "\u0644\u0627 \u0646\u0634\u063A\u0651\u0644 \u062D\u0645\u0644\u0627\u062A \u0641\u0642\u0637. \u0646\u0628\u0646\u064A \u0625\u064A\u0631\u0627\u062F\u0627\u062A \u064A\u0645\u0643\u0646 \u062A\u0648\u0642\u0651\u0639\u0647\u0627.",
      en: "We don\u2019t just run campaigns. We engineer predictable revenue."
    },
    footerNote: {
      _type: "localeString",
      ar: "\u0646\u0645\u0648\u0630\u062C \u062A\u0635\u0645\u064A\u0645 \u0623\u0639\u062F\u0651\u0647 \u0645\u062D\u0645\u062F \u0644\u0640 ClearUp",
      en: "Design concept prepared by Mohamed for ClearUp"
    },
    instagram: "https://instagram.com/clearup.agency",
    metaDescription: {
      _type: "localeText",
      ar: "\u0648\u0643\u0627\u0644\u0629 \u0646\u0645\u0648 \u0648\u0627\u0628\u062A\u0643\u0627\u0631 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629. \u0644\u0627 \u0646\u0628\u064A\u0639 \u062A\u0635\u0627\u0645\u064A\u0645\u060C \u0646\u0628\u0646\u064A \u0623\u0646\u0638\u0645\u0629 \u0623\u0631\u0628\u0627\u062D.",
      en: "Innovation & growth for SMEs. We don\u2019t sell designs. We build profit systems."
    },
    metaTitle: {
      _type: "localeString",
      ar: "ClearUp \u2014 \u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637",
      en: "ClearUp \u2014 For Courageous CEOs Only"
    },
    navLinks: [
      {
        _key: "ke1a864f0b7",
        _type: "navLink",
        href: "#system",
        label: {
          _type: "localeString",
          ar: "\u0627\u0644\u0646\u0638\u0627\u0645",
          en: "System"
        }
      },
      {
        _key: "k56ad4d4dea",
        _type: "navLink",
        href: "#results",
        label: {
          _type: "localeString",
          ar: "\u0627\u0644\u0646\u062A\u0627\u0626\u062C",
          en: "Results"
        }
      },
      {
        _key: "kfa755791d0",
        _type: "navLink",
        href: "#services",
        label: {
          _type: "localeString",
          ar: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
          en: "Services"
        }
      },
      {
        _key: "kc28aca23f1",
        _type: "navLink",
        href: "#founder",
        label: {
          _type: "localeString",
          ar: "\u0645\u0646 \u0646\u062D\u0646",
          en: "About"
        }
      },
      {
        _key: "kc9ca442765",
        _type: "navLink",
        href: "#faq",
        label: {
          _type: "localeString",
          ar: "\u0623\u0633\u0626\u0644\u0629",
          en: "FAQ"
        }
      }
    ],
    ph: {
      _type: "localeString",
      ar: "\u0645\u0643\u0627\u0646 \u0641\u0627\u0631\u063A \u2014 \u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644",
      en: "Placeholder \u2014 real client number"
    },
    rights: {
      _type: "localeString",
      ar: "\xA9 2026 ClearUp",
      en: "\xA9 2026 ClearUp"
    },
    showConcept: true,
    socials: [
      {
        _key: "k40f7c01f41",
        _type: "social",
        label: "Instagram",
        url: "https://instagram.com/clearup.agency"
      },
      {
        _key: "k9e071a3a59",
        _type: "social",
        label: "LinkedIn",
        url: "https://linkedin.com/company/clearupagenecy"
      }
    ],
    srcIg: {
      _type: "localeString",
      ar: "\u0645\u0646 \u0645\u0646\u0634\u0648\u0631 ClearUp \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
      en: "From a ClearUp Instagram post"
    },
    srcSite: {
      _type: "localeString",
      ar: "\u0631\u0642\u0645 \u0645\u0646 \u0645\u0648\u0642\u0639 ClearUp \u0627\u0644\u062D\u0627\u0644\u064A \u2014 \u064A\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F\u0627\u064B",
      en: "From ClearUp\u2019s current site \u2014 needs confirming"
    },
    whatsapp: "972597101439"
  },
  sections: [
    {
      id: "kac3478d69a",
      type: "heroSection",
      hidden: false,
      data: {
        anchor: "top",
        clip: {
          name: {
            _type: "localeString",
            ar: "\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u062C\u0645\u0627\u0644\u064A",
            en: "Islam Al-Jamali"
          },
          play: {
            _type: "localeString",
            ar: "\u0634\u0627\u0647\u062F \u0631\u0623\u064A\u0647",
            en: "Watch his take"
          },
          poster: {
            _type: "image",
            url: "/media/story-masahat.webp",
            width: 432,
            height: 768
          },
          role: {
            _type: "localeString",
            ar: "\u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A \xB7 \u0645\u0633\u0627\u062D\u0627\u062A",
            en: "CEO \xB7 Masahat"
          },
          video: {
            _type: "file",
            url: "/media/story-masahat.mp4"
          },
          videoUrl: "https://www.instagram.com/reel/Del5aadglDH/"
        },
        cta: {
          _type: "localeString",
          ar: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
          en: "Book a clarity call"
        },
        kicker: {
          _type: "localeString",
          ar: "\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637",
          en: "For Courageous CEOs Only"
        },
        lead: {
          _type: "localeText",
          ar: "\u0646\u062D\u0648\u0651\u0644 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0625\u0644\u0649 \u0646\u0638\u0627\u0645 \u0646\u0645\u0648 \u0648\u0627\u0636\u062D \u064A\u0645\u0643\u0646 \u0642\u064A\u0627\u0633\u0647\u060C \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u062D\u062A\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.",
          en: "We turn an SME\u2019s marketing budget into one clear, measurable growth system \u2014 from strategy all the way to the numbers dashboard."
        },
        note: {
          _type: "localeString",
          ar: "\u0645\u0643\u0627\u0644\u0645\u0629 30 \u062F\u0642\u064A\u0642\u0629 \xB7 \u0628\u062F\u0648\u0646 \u0627\u0644\u062A\u0632\u0627\u0645",
          en: "30-minute call \xB7 no commitment"
        },
        stats: [
          {
            _key: "kda4b9237ba",
            _type: "stat",
            l: {
              _type: "localeString",
              ar: "\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",
              en: "brands"
            },
            src: "site",
            v: {
              _type: "localeString",
              ar: "100+",
              en: "100+"
            }
          },
          {
            _key: "k77de68daec",
            _type: "stat",
            l: {
              _type: "localeString",
              ar: "\u062F\u0648\u0644\u0629",
              en: "countries"
            },
            src: "site",
            v: {
              _type: "localeString",
              ar: "28",
              en: "28"
            }
          },
          {
            _key: "k1b64538924",
            _type: "stat",
            l: {
              _type: "localeString",
              ar: "\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0644\u0644\u0639\u0645\u0644\u0627\u0621",
              en: "client revenue"
            },
            src: "site",
            v: {
              _type: "localeString",
              ar: "$4.7M+",
              en: "$4.7M+"
            }
          }
        ],
        strike: {
          _type: "localeString",
          ar: "\u062A\u0635\u0627\u0645\u064A\u0645",
          en: "designs"
        },
        system: {
          _type: "localeString",
          ar: "The Clear Up System\u2122",
          en: "The Clear Up System\u2122"
        },
        title: [
          {
            _key: "kb6589fc6ab",
            _type: "localeString",
            ar: "\u0644\u0627 \u0646\u0628\u064A\u0639 \u062A\u0635\u0627\u0645\u064A\u0645.",
            en: "We don\u2019t sell designs."
          },
          {
            _key: "k356a192b79",
            _type: "localeString",
            ar: "\u0646\u0628\u0646\u064A \u0623\u0646\u0638\u0645\u0629 \u0623\u0631\u0628\u0627\u062D.",
            en: "We build profit systems."
          }
        ],
        whatsapp: {
          _type: "localeString",
          ar: "\u062A\u062D\u062F\u062B \u0645\u0639\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
          en: "Chat on WhatsApp"
        }
      }
    },
    {
      id: "k7b52009b64",
      type: "clientsSection",
      hidden: false,
      data: {
        anchor: "clients",
        label: {
          _type: "localeString",
          ar: "\u0634\u0631\u0643\u0627\u062A \u0648\u062B\u0642\u062A \u0628\u0646\u0627",
          en: "Companies that trusted us"
        },
        names: [
          {
            _key: "kc1dfd96eea",
            _type: "localeString",
            ar: "\u0645\u0633\u0627\u062D\u0627\u062A",
            en: "Masahat"
          },
          {
            _key: "k902ba3cda1",
            _type: "localeString",
            ar: "\u062B\u0648\u0628 \u0648\u0637\u0631\u062D\u0629",
            en: "Tob & Tarha"
          },
          {
            _key: "kfe5dbbcea5",
            _type: "localeString",
            ar: "\u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646",
            en: "Emmar Clean"
          },
          {
            _key: "k0ade7c2cf9",
            _type: "localeString",
            ar: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629",
            en: "Al Noon Digital"
          },
          {
            _key: "kb1d5781111",
            _type: "localeString",
            ar: "\u0623\u0641\u0631\u0648\u062F\u064A\u062A\u0627",
            en: "Afrodita"
          },
          {
            _key: "k17ba079149",
            _type: "localeString",
            ar: "Twety",
            en: "Twety"
          }
        ],
        note: {
          _type: "localeString",
          ar: "[\u0627\u0644\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u0628\u0625\u0630\u0646 \u0627\u0644\u0639\u0645\u0644\u0627\u0621]",
          en: "[Original logos, with client permission]"
        }
      }
    },
    {
      id: "k1574bddb75",
      type: "problemSection",
      hidden: false,
      data: {
        anchor: "pain",
        eyebrow: {
          _type: "localeString",
          ar: "\u0627\u0644\u0645\u0634\u0643\u0644\u0629",
          en: "The problem"
        },
        index: "01",
        items: [
          {
            _key: "kbd307a3ec3",
            _type: "painItem",
            k: {
              _type: "localeString",
              ar: "\u0646\u0634\u0627\u0637 \u0628\u0644\u0627 \u0627\u062A\u062C\u0627\u0647",
              en: "Activity, no direction"
            },
            t: {
              _type: "localeText",
              ar: "\u062A\u0646\u0634\u0631 \u0643\u0644 \u064A\u0648\u0645\u060C \u0648\u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u062A\u0623\u062A\u064A \u0648\u062A\u062E\u062A\u0641\u064A. \u0644\u0627 \u0623\u062D\u062F \u064A\u0639\u0631\u0641 \u0623\u064A \u0645\u0646\u0634\u0648\u0631 \u062C\u0644\u0628 \u0623\u064A \u0639\u0645\u064A\u0644.",
              en: "You post every day and messages come and go. Nobody knows which post brought which customer."
            }
          },
          {
            _key: "kfa35e19212",
            _type: "painItem",
            k: {
              _type: "localeString",
              ar: "\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0628\u0644\u0627 \u0630\u0627\u0643\u0631\u0629",
              en: "A budget with no memory"
            },
            t: {
              _type: "localeText",
              ar: "\u0643\u0644 \u062D\u0645\u0644\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631\u060C \u0648\u0643\u0644 \u0634\u0647\u0631 \u062A\u062C\u0631\u0628\u0629 \u062C\u062F\u064A\u062F\u0629. \u0644\u0627 \u0634\u064A\u0621 \u064A\u062A\u0631\u0627\u0643\u0645.",
              en: "Every campaign starts from zero, every month is a new experiment. Nothing compounds."
            }
          },
          {
            _key: "kf1abd67035",
            _type: "painItem",
            k: {
              _type: "localeString",
              ar: "\u0642\u0631\u0627\u0631\u0627\u062A \u0628\u0644\u0627 \u0623\u0631\u0642\u0627\u0645",
              en: "Decisions, no numbers"
            },
            t: {
              _type: "localeText",
              ar: "\u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0634\u0647\u0631\u064A \u0645\u0644\u064A\u0621 \u0628\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0648\u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A\u060C \u0648\u062E\u0627\u0644\u064D \u0645\u0646 \u0627\u0644\u0634\u064A\u0621 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0645\u0647\u0645: \u0627\u0644\u0631\u0628\u062D.",
              en: "The monthly report is full of views and likes, and empty of the one thing that matters: profit."
            }
          }
        ],
        title: {
          _type: "localeString",
          ar: "\u062A\u0635\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A\u060C \u0648\u0644\u0627 \u062A\u0631\u0649 \u0623\u0631\u0628\u0627\u062D\u0627\u064B\u061F",
          en: "Spending on ads, not seeing profit?"
        },
        turn: {
          _type: "localeString",
          ar: "\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u062A\u0635\u0645\u064A\u0645. \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0623\u0646\u0647 \u0644\u0627 \u064A\u0648\u062C\u062F \u0646\u0638\u0627\u0645.",
          en: "The problem isn\u2019t the design. The problem is there\u2019s no system."
        }
      }
    },
    {
      id: "k761f22b2c1",
      type: "systemSection",
      hidden: false,
      data: {
        anchor: "system",
        deliverLabel: {
          _type: "localeString",
          ar: "\u0645\u0627 \u062A\u0633\u062A\u0644\u0645\u0647",
          en: "You get"
        },
        eyebrow: {
          _type: "localeString",
          ar: "The Clear Up System\u2122",
          en: "The Clear Up System\u2122"
        },
        hint: {
          _type: "localeString",
          ar: "\u0645\u0631\u0651\u0631 \u0644\u0644\u0623\u0633\u0641\u0644 \u0623\u0648 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0645\u0631\u062D\u0644\u0629",
          en: "Scroll, or tap any stage"
        },
        index: "02",
        lead: {
          _type: "localeText",
          ar: "\u0644\u0627 \u0646\u0642\u062F\u0651\u0645 \u062E\u062F\u0645\u0627\u062A \u0645\u062A\u0641\u0631\u0642\u0629. \u0646\u0631\u0643\u0651\u0628 \u0644\u0634\u0631\u0643\u062A\u0643 \u0645\u0627\u0643\u064A\u0646\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0625\u0644\u0649 \u0645\u0634\u062A\u0631\u064A\u0646\u060C \u062B\u0645 \u062A\u062D\u0641\u0638 \u0643\u0644 \u0631\u0642\u0645 \u0644\u062A\u062A\u062D\u0633\u0646 \u0641\u064A \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u062A\u0627\u0644\u064A.",
          en: "We don\u2019t sell disconnected services. We install one connected machine that turns traffic into buyers \u2014 and keeps every number so next month is better."
        },
        resultLabel: {
          _type: "localeString",
          ar: "\u0627\u0644\u062F\u0644\u064A\u0644",
          en: "Proof"
        },
        stages: [
          {
            _key: "k0716d9708d",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Clarity",
              en: "Clarity"
            },
            n: "01",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0648\u0636\u0648\u062D",
              en: "Clarity"
            },
            out: [
              {
                _key: "k9e6a55b6b4",
                _type: "localeString",
                ar: "\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0642\u0645\u0639",
                en: "Funnel audit"
              },
              {
                _key: "kb3f0c7f6bb",
                _type: "localeString",
                ar: "\u062E\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0644\u0644\u0623\u0631\u0642\u0627\u0645",
                en: "Baseline numbers"
              },
              {
                _key: "k91032ad7bb",
                _type: "localeString",
                ar: "\u0623\u0643\u0628\u0631 3 \u062A\u0633\u0631\u064A\u0628\u0627\u062A",
                en: "Top 3 leaks"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "\u0643\u0644 \u0634\u0631\u0627\u0643\u0629 \u062A\u0628\u062F\u0623 \u0628\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629",
              en: "Every partnership starts with a baseline audit"
            },
            proofSrc: "site",
            what: {
              _type: "localeText",
              ar: "\u0646\u062C\u0644\u0633 \u0645\u0639 \u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u060C \u0648\u0646\u0641\u062D\u0635 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0648\u0627\u0644\u0642\u0645\u0639 \u0648\u0627\u0644\u0639\u0631\u0648\u0636. \u0646\u062E\u0631\u062C \u0628\u062A\u0634\u062E\u064A\u0635 \u0648\u0627\u062D\u062F \u0648\u0627\u0636\u062D: \u0623\u064A\u0646 \u064A\u062A\u0633\u0631\u0651\u0628 \u0627\u0644\u0645\u0627\u0644.",
              en: "We sit with the CEO and audit the current numbers, funnel and offers. One clear diagnosis comes out: where the money leaks."
            }
          },
          {
            _key: "k472b07b9fc",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Strategy",
              en: "Strategy"
            },
            n: "02",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629",
              en: "Strategy"
            },
            out: [
              {
                _key: "k12c6fc06c9",
                _type: "localeString",
                ar: "\u0639\u0631\u0636 \u0642\u064A\u0645\u0629 \u0641\u0631\u064A\u062F",
                en: "Unique value proposition"
              },
              {
                _key: "kd435a6cdd7",
                _type: "localeString",
                ar: "\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A",
                en: "Channel selection"
              },
              {
                _key: "k4d134bc072",
                _type: "localeString",
                ar: "\u062E\u0637\u0629 90 \u064A\u0648\u0645\u0627\u064B",
                en: "90-day plan"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "[\u0646\u062A\u064A\u062C\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0639\u0645\u064A\u0644]",
              en: "[A real client result]"
            },
            proofSrc: "ph",
            what: {
              _type: "localeText",
              ar: "\u0646\u062D\u062F\u062F \u0627\u0644\u0633\u0648\u0642 \u0648\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0641\u0631\u064A\u062F \u0648\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u062D\u0642 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u0646\u0643\u062A\u0628 \u062E\u0637\u0629 90 \u064A\u0648\u0645\u0627\u064B \u0628\u0623\u0647\u062F\u0627\u0641 \u0631\u0642\u0645\u064A\u0629.",
              en: "We define the market, the unique offer and the channels that deserve budget, and write a 90-day plan with numeric goals."
            }
          },
          {
            _key: "kf6e1126ced",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Content",
              en: "Content"
            },
            n: "03",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649",
              en: "Content"
            },
            out: [
              {
                _key: "k887309d048",
                _type: "localeString",
                ar: "\u0646\u0638\u0627\u0645 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A",
                en: "Monthly content system"
              },
              {
                _key: "kbc33ea4e26",
                _type: "localeString",
                ar: "\u0631\u064A\u0644\u0632",
                en: "Reels"
              },
              {
                _key: "k0a57cb53ba",
                _type: "localeString",
                ar: "\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629",
                en: "Visual identity"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "[\u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]",
              en: "[A real client number]"
            },
            proofSrc: "ph",
            what: {
              _type: "localeText",
              ar: "\u0645\u062D\u062A\u0648\u0649 \u0648\u0631\u064A\u0644\u0632 \u0628\u0635\u0648\u062A \u0639\u0644\u0627\u0645\u062A\u0643\u060C \u0645\u0635\u0645\u064E\u0651\u0645 \u0644\u064A\u062C\u064A\u0628 \u0639\u0646 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0634\u062A\u0631\u064A\u060C \u0644\u0627 \u0644\u064A\u062C\u0645\u0639 \u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A \u0641\u0642\u0637.",
              en: "Content and reels in your brand\u2019s voice, built to answer the buyer\u2019s questions \u2014 not just to collect likes."
            }
          },
          {
            _key: "k7719a1c782",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Paid",
              en: "Paid"
            },
            n: "04",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A",
              en: "Paid"
            },
            out: [
              {
                _key: "k22d200f867",
                _type: "localeString",
                ar: "\u062D\u0645\u0644\u0627\u062A \u0645\u0645\u0648\u0644\u0629",
                en: "Paid campaigns"
              },
              {
                _key: "k632667547e",
                _type: "localeString",
                ar: "\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637",
                en: "Landing pages"
              },
              {
                _key: "kcb4e5208b4",
                _type: "localeString",
                ar: "\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A A/B",
                en: "A/B tests"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629: \u0627\u0644\u0639\u0627\u0626\u062F \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 8 \u0623\u0636\u0639\u0627\u0641 \u062E\u0644\u0627\u0644 60 \u064A\u0648\u0645\u0627\u064B",
              en: "Al Noon Digital: 8\xD7 ROI in 60 days"
            },
            proofSrc: "ig",
            what: {
              _type: "localeText",
              ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649\u060C \u0645\u0631\u0628\u0648\u0637\u0629 \u0628\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637 \u062A\u062D\u0648\u0651\u0644\u060C \u0648\u062A\u064F\u062D\u0633\u064E\u0651\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0627\u064B \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644.",
              en: "Paid ads on the major platforms, wired to landing pages that convert, optimised weekly on cost per customer."
            }
          },
          {
            _key: "kb6692ea5df",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Community",
              en: "Community"
            },
            n: "05",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0645\u062C\u062A\u0645\u0639",
              en: "Community"
            },
            out: [
              {
                _key: "kf1f836cb4e",
                _type: "localeString",
                ar: "\u0645\u062C\u062A\u0645\u0639 \u0648\u0627\u062A\u0633\u0627\u0628",
                en: "WhatsApp community"
              },
              {
                _key: "k972a67c481",
                _type: "localeString",
                ar: "\u0631\u0633\u0627\u0626\u0644 \u0645\u062A\u0627\u0628\u0639\u0629 \u0622\u0644\u064A\u0629",
                en: "Automated follow-ups"
              },
              {
                _key: "kfc074d5013",
                _type: "localeString",
                ar: "\u0628\u0631\u0627\u0645\u062C \u0648\u0644\u0627\u0621",
                en: "Loyalty programs"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "[\u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]",
              en: "[A real client number]"
            },
            proofSrc: "ph",
            what: {
              _type: "localeText",
              ar: "\u0648\u0627\u062A\u0633\u0627\u0628 \u0648SMS \u0648\u0625\u064A\u0645\u064A\u0644 \u0648\u0623\u062A\u0645\u062A\u0629 \u0645\u062A\u0627\u0628\u0639\u0629: \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0630\u064A \u0633\u0623\u0644 \u0645\u0631\u0629 \u0644\u0627 \u064A\u0636\u064A\u0639\u060C \u0648\u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0630\u064A \u0627\u0634\u062A\u0631\u0649 \u064A\u0639\u0648\u062F.",
              en: "WhatsApp, SMS, email and automated follow-up: whoever asked once isn\u2019t lost, and whoever bought comes back."
            }
          },
          {
            _key: "kcb7a1d775e",
            _type: "stage",
            en: {
              _type: "localeString",
              ar: "Data",
              en: "Data"
            },
            n: "06",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",
              en: "Data"
            },
            out: [
              {
                _key: "k5b384ce32d",
                _type: "localeString",
                ar: "\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u0645\u062E\u0635\u0635\u0629",
                en: "Custom dashboard"
              },
              {
                _key: "kca3512f4df",
                _type: "localeString",
                ar: "\u062A\u0642\u0631\u064A\u0631 \u0623\u0633\u0628\u0648\u0639\u064A",
                en: "Weekly report"
              },
              {
                _key: "kaf3e133428",
                _type: "localeString",
                ar: "\u0645\u0631\u0627\u062C\u0639\u0629 \u0634\u0647\u0631\u064A\u0629 \u0645\u0639 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
                en: "Monthly review with leadership"
              }
            ],
            proof: {
              _type: "localeString",
              ar: "[\u0644\u0642\u0637\u0629 \u0644\u0648\u062D\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0625\u0630\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]",
              en: "[A real dashboard, with permission]"
            },
            proofSrc: "ph",
            what: {
              _type: "localeText",
              ar: "\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u062D\u064A\u0651\u0629 \u062A\u0631\u0628\u0637 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0628\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A. \u0643\u0644 \u062F\u064A\u0646\u0627\u0631 \u0644\u0647 \u0645\u0635\u062F\u0631\u060C \u0648\u0643\u0644 \u0642\u0631\u0627\u0631 \u0644\u0647 \u0631\u0642\u0645.",
              en: "A live dashboard that ties marketing to sales. Every dollar has a source, every decision has a number."
            }
          }
        ],
        title: {
          _type: "localeString",
          ar: "\u0646\u0638\u0627\u0645 \u0648\u0627\u062D\u062F\u060C \u0633\u062A \u0645\u0631\u0627\u062D\u0644\u060C \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F: \u0644\u0644\u0623\u0639\u0644\u0649.",
          en: "One system, six stages, one direction: up."
        }
      }
    },
    {
      id: "k6c1e671f9a",
      type: "resultsSection",
      hidden: false,
      data: {
        anchor: "results",
        cases: [
          {
            _key: "k92cfceb39d",
            _type: "case",
            built: [
              {
                _key: "k0286dd552c",
                _type: "localeString",
                ar: "\u0637\u0648\u0651\u0631\u0646\u0627 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062A\u0633\u0648\u064A\u0642\u064A \u0648\u0648\u062C\u0651\u0647\u0646\u0627\u0647",
                en: "Developed and mentored the marketing team"
              },
              {
                _key: "k98fbc42fae",
                _type: "localeString",
                ar: "\u0628\u0646\u064A\u0646\u0627 \u0646\u0638\u0627\u0645 \u0627\u0644\u062A\u0633\u0648\u064A\u0642",
                en: "Built the marketing system"
              },
              {
                _key: "kfb64435156",
                _type: "localeString",
                ar: "\u062D\u0633\u0651\u0646\u0651\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0639\u0628\u0631 Sprints",
                en: "Optimised ads through sprints"
              }
            ],
            client: {
              _type: "localeString",
              ar: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629",
              en: "Al Noon Digital Solutions"
            },
            metrics: [
              {
                _key: "kfe2ef495a1",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0646\u0645\u0648 \u0627\u0644\u0639\u0627\u0626\u062F \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631",
                  en: "growth in ROI"
                },
                src: "ig",
                v: {
                  _type: "localeString",
                  ar: "8\xD7",
                  en: "8\xD7"
                }
              },
              {
                _key: "k827bfc4587",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u064A\u0648\u0645\u0627\u064B \u0641\u0642\u0637",
                  en: "days"
                },
                src: "ig",
                v: {
                  _type: "localeString",
                  ar: "60",
                  en: "60"
                }
              },
              {
                _key: "k64e095fe76",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 \u0642\u0628\u0644/\u0628\u0639\u062F",
                  en: "Cost per customer before/after"
                },
                src: "ph",
                v: {
                  _type: "localeString",
                  ar: "[\u061F]",
                  en: "[?]"
                }
              }
            ],
            period: {
              _type: "localeString",
              ar: "60 \u064A\u0648\u0645\u0627\u064B",
              en: "60 days"
            },
            problem: {
              _type: "localeText",
              ar: "\u0641\u0631\u064A\u0642 \u062A\u0633\u0648\u064A\u0642 \u0628\u0644\u0627 \u0646\u0638\u0627\u0645\u060C \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629 \u0644\u0627 \u062A\u0639\u0648\u062F \u0628\u0645\u0627 \u064A\u0643\u0641\u064A.",
              en: "A marketing team without a system, and paid ads not paying back."
            },
            sector: {
              _type: "localeString",
              ar: "\u062D\u0644\u0648\u0644 \u0631\u0642\u0645\u064A\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629",
              en: "Integrated digital solutions"
            },
            style: "dashboard"
          },
          {
            _key: "k2e01e17467",
            _type: "case",
            built: [
              {
                _key: "ke1822db470",
                _type: "localeString",
                ar: "\u0645\u062D\u062A\u0648\u0649 \u0648\u0631\u064A\u0644\u0632",
                en: "Content & reels"
              },
              {
                _key: "kb7eb6c689c",
                _type: "localeString",
                ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629",
                en: "Paid ads"
              },
              {
                _key: "ka9334987ec",
                _type: "localeString",
                ar: "\u0646\u0638\u0627\u0645 \u0631\u0633\u0627\u0626\u0644",
                en: "Messaging system"
              }
            ],
            client: {
              _type: "localeString",
              ar: "[\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644]",
              en: "[Client name]"
            },
            metrics: [
              {
                _key: "kc5b76da3e6",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0645\u0646 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
                  en: "revenue from Instagram"
                },
                src: "site",
                v: {
                  _type: "localeString",
                  ar: "$360K",
                  en: "$360K"
                }
              },
              {
                _key: "k80e28a51cb",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0634\u0647\u0631\u064A\u0627\u064B",
                  en: "inquiries / month"
                },
                src: "site",
                v: {
                  _type: "localeString",
                  ar: "2000+",
                  en: "2000+"
                }
              },
              {
                _key: "k8effee409c",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0648\u0635\u0648\u0644 \u0634\u0647\u0631\u064A",
                  en: "monthly reach"
                },
                src: "site",
                v: {
                  _type: "localeString",
                  ar: "2M+",
                  en: "2M+"
                }
              }
            ],
            note: {
              _type: "localeText",
              ar: "* \u0623\u0631\u0642\u0627\u0645 \u0645\u0646 \u0645\u0648\u0642\u0639\u0647\u0645 \u0627\u0644\u062D\u0627\u0644\u064A \u0628\u062F\u0648\u0646 \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644\u060C \u0648\u0627\u0644\u0645\u0648\u0642\u0639 \u064A\u0630\u0643\u0631 \u2066$360K\u2069 \u0641\u064A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u2066$380K\u2069 \u062A\u062D\u062A\u0647 \u2014 \u064A\u062C\u0628 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0631\u0642\u0645 \u0648\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644.",
              en: "* Figures from their current site, with no client name; the site says $360K in the heading and $380K below it \u2014 confirm the number and the client."
            },
            period: {
              _type: "localeString",
              ar: "6 \u0623\u0634\u0647\u0631",
              en: "6 months"
            },
            problem: {
              _type: "localeText",
              ar: "\u0645\u0646 \u0635\u0641\u0631 \u0645\u0628\u064A\u0639\u0627\u062A \u0639\u0628\u0631 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \u0625\u0644\u0649 \u0642\u0646\u0627\u0629 \u0628\u064A\u0639 \u0631\u0626\u064A\u0633\u064A\u0629.",
              en: "From zero Instagram sales to a main sales channel."
            },
            sector: {
              _type: "localeString",
              ar: "\u0645\u062A\u062C\u0631 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
              en: "Instagram store"
            },
            style: "numbers"
          },
          {
            _key: "k54ceb91256",
            _type: "case",
            built: [
              {
                _key: "k9109c85a45",
                _type: "localeString",
                ar: "[\u0645\u0627 \u0631\u0643\u0651\u0628\u0646\u0627\u0647]",
                en: "[What we built]"
              },
              {
                _key: "k667be543b0",
                _type: "localeString",
                ar: "[\u0645\u0627 \u0631\u0643\u0651\u0628\u0646\u0627\u0647]",
                en: "[What we built]"
              }
            ],
            client: {
              _type: "localeString",
              ar: "\u0645\u0633\u0627\u062D\u0627\u062A",
              en: "Masahat"
            },
            image: {
              _type: "image",
              url: "/media/story-masahat.webp",
              width: 432,
              height: 768
            },
            metrics: [
              {
                _key: "k5a5b0f9b7d",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0642\u0628\u0644",
                  en: "Before"
                },
                src: "ph",
                v: {
                  _type: "localeString",
                  ar: "[\u061F]",
                  en: "[?]"
                }
              },
              {
                _key: "ke6c3dd6304",
                _type: "metric",
                l: {
                  _type: "localeString",
                  ar: "\u0628\u0639\u062F",
                  en: "After"
                },
                src: "ph",
                v: {
                  _type: "localeString",
                  ar: "[\u061F]",
                  en: "[?]"
                }
              }
            ],
            period: {
              _type: "localeString",
              ar: "[\u0627\u0644\u0641\u062A\u0631\u0629]",
              en: "[Period]"
            },
            problem: {
              _type: "localeText",
              ar: "[\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0628\u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]",
              en: "[The problem in one sentence, from the client]"
            },
            sector: {
              _type: "localeString",
              ar: "\u062A\u062F\u0631\u064A\u0628 \u0648\u0631\u064A\u0627\u062F\u0629 \u0623\u0639\u0645\u0627\u0644",
              en: "Training & entrepreneurship"
            },
            style: "video"
          }
        ],
        dash: {
          curve: {
            _type: "localeString",
            ar: "\u0634\u0643\u0644 \u062A\u0648\u0636\u064A\u062D\u064A \u2014 \u0644\u064A\u0633 \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629",
            en: "Illustrative shape \u2014 not real data"
          },
          from: {
            _type: "localeString",
            ar: "\u0627\u0644\u064A\u0648\u0645 0",
            en: "Day 0"
          },
          title: {
            _type: "localeString",
            ar: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0646\u062A\u0627\u0626\u062C",
            en: "Results dashboard"
          },
          to: {
            _type: "localeString",
            ar: "\u0627\u0644\u064A\u0648\u0645 60",
            en: "Day 60"
          }
        },
        eyebrow: {
          _type: "localeString",
          ar: "\u0627\u0644\u0646\u062A\u0627\u0626\u062C",
          en: "Results"
        },
        index: "03",
        lead: {
          _type: "localeText",
          ar: "\u0643\u0644 \u0631\u0642\u0645 \u0647\u0646\u0627 \u0645\u0631\u0628\u0648\u0637 \u0628\u0627\u0633\u0645 \u0639\u0645\u064A\u0644 \u0648\u0641\u062A\u0631\u0629 \u0632\u0645\u0646\u064A\u0629. \u0645\u0627 \u0644\u0645 \u064A\u062A\u0648\u0641\u0631 \u0628\u0639\u062F\u060C \u062A\u0631\u0643\u0646\u0627\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0628\u0648\u0636\u0648\u062D.",
          en: "Every number here is tied to a client name and a time period. Where we don\u2019t have it yet, we left it visibly blank."
        },
        more: {
          _type: "localeString",
          ar: "\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629",
          en: "See the full story"
        },
        title: {
          _type: "localeString",
          ar: "\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u062F\u0639\u0627\u0621.",
          en: "Proof before claims."
        },
        want: {
          _type: "localeString",
          ar: "\u062A\u0631\u064A\u062F \u0646\u062A\u064A\u062C\u0629 \u0645\u062B\u0644\u0647\u0627\u061F",
          en: "Want a result like this?"
        }
      }
    },
    {
      id: "k76546f9a64",
      type: "servicesSection",
      hidden: false,
      data: {
        anchor: "services",
        eyebrow: {
          _type: "localeString",
          ar: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
          en: "Services"
        },
        groups: [
          {
            _key: "k511a418e72",
            _type: "serviceGroup",
            en: {
              _type: "localeString",
              ar: "Strategy & Data",
              en: "Strategy & Data"
            },
            items: [
              {
                _key: "ka17554a0d2",
                _type: "localeString",
                ar: "\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u062A\u0633\u0648\u064A\u0642 \u0643\u0627\u0645\u0644\u0629",
                en: "Full marketing strategy"
              },
              {
                _key: "kc66c65175f",
                _type: "localeString",
                ar: "\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0633\u0648\u0642 \u0648\u0627\u0644\u0645\u0646\u0627\u0641\u0633\u064A\u0646",
                en: "Market & competitor analysis"
              },
              {
                _key: "k2a45938070",
                _type: "localeString",
                ar: "\u0644\u0648\u062D\u0627\u062A \u0623\u0631\u0642\u0627\u0645 \u0645\u062E\u0635\u0635\u0629",
                en: "Custom dashboards"
              },
              {
                _key: "k59129aacfb",
                _type: "localeString",
                ar: "\u062A\u0642\u0627\u0631\u064A\u0631 \u0623\u0633\u0628\u0648\u0639\u064A\u0629",
                en: "Weekly reports"
              }
            ],
            k: {
              _type: "localeString",
              ar: "\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",
              en: "Strategy & Data"
            },
            proof: {
              _type: "localeString",
              ar: "\u062F\u0644\u064A\u0644: \u0627\u0644\u0646\u0648\u0646\u060C 8 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0639\u0627\u0626\u062F",
              en: "Proof: Al Noon 8\xD7"
            }
          },
          {
            _key: "k4d89d294cd",
            _type: "serviceGroup",
            en: {
              _type: "localeString",
              ar: "Content & Brand",
              en: "Content & Brand"
            },
            items: [
              {
                _key: "kb4c96d8085",
                _type: "localeString",
                ar: "\u0646\u0638\u0627\u0645 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A",
                en: "Monthly content system"
              },
              {
                _key: "ka72b20062e",
                _type: "localeString",
                ar: "\u0631\u064A\u0644\u0632 \u0648\u0641\u064A\u062F\u064A\u0648",
                en: "Reels & video"
              },
              {
                _key: "kb7103ca278",
                _type: "localeString",
                ar: "\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u0648\u0628\u0631\u0627\u0646\u062F\u0646\u062C",
                en: "Visual identity & branding"
              },
              {
                _key: "kd02560dd9d",
                _type: "localeString",
                ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0625\u0628\u062F\u0627\u0639\u064A\u0629",
                en: "Creative ads"
              }
            ],
            k: {
              _type: "localeString",
              ar: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u0647\u0648\u064A\u0629",
              en: "Content & Brand"
            },
            proof: {
              _type: "localeString",
              ar: "\u062F\u0644\u064A\u0644: \u0625\u0639\u0644\u0627\u0646 \u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646",
              en: "Proof: Emmar Clean ad"
            }
          },
          {
            _key: "kc097638f92",
            _type: "serviceGroup",
            en: {
              _type: "localeString",
              ar: "Paid & Conversion",
              en: "Paid & Conversion"
            },
            items: [
              {
                _key: "k35e995c107",
                _type: "localeString",
                ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629",
                en: "Paid media"
              },
              {
                _key: "k1f1362ea41",
                _type: "localeString",
                ar: "\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637",
                en: "Landing pages"
              },
              {
                _key: "k450ddec8dd",
                _type: "localeString",
                ar: "SEO",
                en: "SEO"
              },
              {
                _key: "kd54ad009d1",
                _type: "localeString",
                ar: "\u0642\u0645\u0639 \u0645\u0628\u064A\u0639\u0627\u062A",
                en: "Sales funnel"
              }
            ],
            k: {
              _type: "localeString",
              ar: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u062D\u0648\u064A\u0644",
              en: "Paid & Conversion"
            },
            proof: {
              _type: "localeString",
              ar: "\u062F\u0644\u064A\u0644: [\u0642\u0635\u0629 \u0646\u062C\u0627\u062D]",
              en: "Proof: [case study]"
            }
          },
          {
            _key: "kd321d6f7cc",
            _type: "serviceGroup",
            en: {
              _type: "localeString",
              ar: "Retention & Automation",
              en: "Retention & Automation"
            },
            items: [
              {
                _key: "keb4ac3033e",
                _type: "localeString",
                ar: "\u0645\u062C\u062A\u0645\u0639 \u0648\u0627\u062A\u0633\u0627\u0628",
                en: "WhatsApp community"
              },
              {
                _key: "kb74f5ee946",
                _type: "localeString",
                ar: "SMS \u0648\u0625\u064A\u0645\u064A\u0644",
                en: "SMS & email"
              },
              {
                _key: "kb888b29826",
                _type: "localeString",
                ar: "\u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629",
                en: "Follow-up automation"
              },
              {
                _key: "k1d513c0bcb",
                _type: "localeString",
                ar: "\u0631\u0641\u0639 \u0642\u064A\u0645\u0629 \u0627\u0644\u0639\u0645\u064A\u0644",
                en: "Customer lifetime value"
              }
            ],
            k: {
              _type: "localeString",
              ar: "\u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0648\u0627\u0644\u0623\u062A\u0645\u062A\u0629",
              en: "Retention & Automation"
            },
            proof: {
              _type: "localeString",
              ar: "\u062F\u0644\u064A\u0644: [\u0642\u0635\u0629 \u0646\u062C\u0627\u062D]",
              en: "Proof: [case study]"
            }
          }
        ],
        index: "04",
        title: {
          _type: "localeString",
          ar: "\u0623\u0631\u0628\u0639 \u0645\u062C\u0645\u0648\u0639\u0627\u062A. \u0643\u0644 \u0648\u0627\u062D\u062F\u0629 \u0628\u062C\u0627\u0646\u0628\u0647\u0627 \u062F\u0644\u064A\u0644\u0647\u0627.",
          en: "Four groups. Each one next to its proof."
        }
      }
    },
    {
      id: "k7224f997fc",
      type: "auditSection",
      hidden: false,
      data: {
        anchor: "audit",
        book: {
          _type: "localeString",
          ar: "\u0627\u062D\u062C\u0632 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0645\u0639 \u0625\u062C\u0627\u0628\u0627\u062A\u0643",
          en: "Book the call with your answers"
        },
        eyebrow: {
          _type: "localeString",
          ar: "\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0648\u0636\u0648\u062D \xB7 \u062F\u0642\u064A\u0642\u062A\u0627\u0646",
          en: "Clarity audit \xB7 2 minutes"
        },
        index: "05",
        lead: {
          _type: "localeText",
          ar: "\u062E\u0645\u0633\u0629 \u0623\u0633\u0626\u0644\u0629 \u0633\u0631\u064A\u0639\u0629\u060C \u0648\u062A\u062D\u0635\u0644 \u0639\u0644\u0649 \u0623\u0643\u0628\u0631 \u0646\u0642\u0637\u0629 \u0636\u0639\u0641 \u0639\u0646\u062F\u0643\u060C \u0648\u062A\u0635\u0644 \u0625\u062C\u0627\u0628\u0627\u062A\u0643 \u0645\u0639\u0643 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629.",
          en: "Five quick questions. You get your biggest weak spot, and your answers come with you to the call."
        },
        leaks: {
          channel: {
            _type: "localeText",
            ar: "\u0627\u0644\u0627\u0639\u062A\u0645\u0627\u062F \u0639\u0644\u0649 \u0642\u0646\u0627\u0629 \u0648\u0627\u062D\u062F\u0629. \u0646\u062D\u062A\u0627\u062C \u0642\u0646\u0627\u0629 \u062B\u0627\u0646\u064A\u0629 \u0645\u062F\u0631\u0648\u0633\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064A\u062A\u0648\u0642\u0641 \u0627\u0644\u0646\u0645\u0648.",
            en: "You rely on one channel. You need a second, deliberate one before growth stalls."
          },
          data: {
            _type: "localeText",
            ar: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u0648\u062F \u0627\u0644\u0642\u0631\u0627\u0631. \u0627\u0628\u062F\u0623 \u0628\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0648\u0636\u0648\u062D \u0648\u0644\u0648\u062D\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629.",
            en: "No numbers are driving decisions. Start with Clarity and a dashboard before raising the budget."
          },
          follow: {
            _type: "localeText",
            ar: "\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u0647\u062A\u0645\u0648\u0646 \u064A\u0636\u064A\u0639\u0648\u0646 \u0628\u0639\u062F \u0623\u0648\u0644 \u0631\u0633\u0627\u0644\u0629. \u0646\u0638\u0627\u0645 \u0645\u062A\u0627\u0628\u0639\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0633\u064A\u0639\u064A\u062F \u062C\u0632\u0621\u0627\u064B \u0643\u0628\u064A\u0631\u0627\u064B \u0645\u0646\u0647\u0645.",
            en: "Interested buyers are lost after the first message. A WhatsApp follow-up system would bring many of them back."
          }
        },
        next: {
          _type: "localeString",
          ar: "\u0627\u0644\u062A\u0627\u0644\u064A",
          en: "Next"
        },
        qs: [
          {
            _key: "k7d7116e23e",
            _type: "question",
            a: [
              {
                _key: "kbe461a0cd1",
                _type: "localeString",
                ar: "\u0645\u062A\u062C\u0631 / \u062A\u062C\u0627\u0631\u0629",
                en: "Store / retail"
              },
              {
                _key: "k1352246e33",
                _type: "localeString",
                ar: "\u062E\u062F\u0645\u0627\u062A",
                en: "Services"
              },
              {
                _key: "k3c26dffc8a",
                _type: "localeString",
                ar: "\u062A\u0639\u0644\u064A\u0645 \u0648\u062A\u062F\u0631\u064A\u0628",
                en: "Education & training"
              },
              {
                _key: "ke62d7f1eb4",
                _type: "localeString",
                ar: "\u0634\u064A\u0621 \u0622\u062E\u0631",
                en: "Something else"
              }
            ],
            q: {
              _type: "localeString",
              ar: "\u0645\u0627 \u0645\u062C\u0627\u0644 \u0634\u0631\u0643\u062A\u0643\u061F",
              en: "What does your company do?"
            }
          },
          {
            _key: "kb37f6ddcef",
            _type: "question",
            a: [
              {
                _key: "k16b06bd9b7",
                _type: "localeString",
                ar: "\u0623\u0642\u0644 \u0645\u0646 \u2066$500\u2069",
                en: "Under $500"
              },
              {
                _key: "k2d0c8af807",
                _type: "localeString",
                ar: "\u2066$500\u20132,000\u2069",
                en: "$500\u20132,000"
              },
              {
                _key: "k4cd66dfabb",
                _type: "localeString",
                ar: "\u2066$2,000\u201310,000\u2069",
                en: "$2,000\u201310,000"
              },
              {
                _key: "k8ee51caaa2",
                _type: "localeString",
                ar: "\u0623\u0643\u062B\u0631",
                en: "More"
              }
            ],
            q: {
              _type: "localeString",
              ar: "\u0643\u0645 \u062A\u0635\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0634\u0647\u0631\u064A\u0627\u064B\u061F",
              en: "Monthly marketing spend?"
            }
          },
          {
            _key: "k08a35293e0",
            _type: "question",
            a: [
              {
                _key: "k215bb47da8",
                _type: "localeString",
                ar: "\u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
                en: "Instagram"
              },
              {
                _key: "k8e63fd3e77",
                _type: "localeString",
                ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629",
                en: "Paid ads"
              },
              {
                _key: "k6fb84aed32",
                _type: "localeString",
                ar: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A",
                en: "Referrals"
              },
              {
                _key: "k812ed4562d",
                _type: "localeString",
                ar: "\u0644\u0627 \u0623\u0639\u0631\u0641 \u0628\u0627\u0644\u0636\u0628\u0637",
                en: "Not sure"
              }
            ],
            q: {
              _type: "localeString",
              ar: "\u0645\u0646 \u0623\u064A\u0646 \u064A\u0623\u062A\u064A \u0623\u063A\u0644\u0628 \u0639\u0645\u0644\u0627\u0626\u0643\u061F",
              en: "Where do most customers come from?"
            }
          },
          {
            _key: "k31bd9b9f5f",
            _type: "question",
            a: [
              {
                _key: "k9a79be611e",
                _type: "localeString",
                ar: "\u0646\u0639\u0645\u060C \u0628\u062F\u0642\u0629",
                en: "Yes, exactly"
              },
              {
                _key: "k310b86e0b6",
                _type: "localeString",
                ar: "\u062A\u0642\u0631\u064A\u0628\u0627\u064B",
                en: "Roughly"
              },
              {
                _key: "kdbc0f00485",
                _type: "localeString",
                ar: "\u0644\u0627",
                en: "No"
              }
            ],
            q: {
              _type: "localeString",
              ar: "\u0647\u0644 \u062A\u0639\u0631\u0641 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0648\u0627\u062D\u062F\u061F",
              en: "Do you know your cost per customer?"
            }
          },
          {
            _key: "kc8306ae139",
            _type: "question",
            a: [
              {
                _key: "k934385f53d",
                _type: "localeString",
                ar: "\u0646\u062A\u0627\u0628\u0639\u0647 \u0628\u0646\u0638\u0627\u0645",
                en: "We follow up systematically"
              },
              {
                _key: "k78a8efcbaa",
                _type: "localeString",
                ar: "\u0623\u062D\u064A\u0627\u0646\u0627\u064B \u0646\u062A\u0627\u0628\u0639\u0647",
                en: "Sometimes"
              },
              {
                _key: "ke114c448f4",
                _type: "localeString",
                ar: "\u064A\u0636\u064A\u0639",
                en: "They\u2019re lost"
              }
            ],
            q: {
              _type: "localeString",
              ar: "\u0645\u0627\u0630\u0627 \u064A\u062D\u062F\u062B \u0644\u0645\u0646 \u064A\u0633\u0623\u0644 \u0648\u0644\u0627 \u064A\u0634\u062A\u0631\u064A\u061F",
              en: "What happens to people who ask but don\u2019t buy?"
            }
          }
        ],
        restart: {
          _type: "localeString",
          ar: "\u0623\u0639\u062F \u0627\u0644\u062A\u062F\u0642\u064A\u0642",
          en: "Restart audit"
        },
        result: {
          _type: "localeString",
          ar: "\u0623\u0643\u0628\u0631 \u062A\u0633\u0631\u064A\u0628 \u0639\u0646\u062F\u0643:",
          en: "Your biggest leak:"
        },
        title: {
          _type: "localeString",
          ar: "\u0623\u064A\u0646 \u064A\u062A\u0633\u0631\u0651\u0628 \u0627\u0644\u0645\u0627\u0644 \u0645\u0646 \u0634\u0631\u0643\u062A\u0643\u061F",
          en: "Where is your company leaking money?"
        }
      }
    },
    {
      id: "k6216f8a75f",
      type: "ninetySection",
      hidden: false,
      data: {
        anchor: "ninety",
        eyebrow: {
          _type: "localeString",
          ar: "\u0623\u0648\u0644 90 \u064A\u0648\u0645\u0627\u064B \u0645\u0639\u0646\u0627",
          en: "Your first 90 days"
        },
        index: "06",
        note: {
          _type: "localeString",
          ar: "[\u0627\u0644\u062C\u062F\u0648\u0644 \u0645\u0642\u062A\u0631\u062D \u2014 \u064A\u0624\u0643\u062F\u0647 \u0641\u0631\u064A\u0642 ClearUp]",
          en: "[Proposed timeline \u2014 to be confirmed by ClearUp]"
        },
        steps: [
          {
            _key: "k524e05dc77",
            _type: "step",
            d: {
              _type: "localeText",
              ar: "\u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D\u060C \u0641\u062D\u0635 \u0627\u0644\u0642\u0645\u0639 \u0648\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A\u060C \u0648\u062A\u062D\u062F\u064A\u062F \u062E\u0637 \u0627\u0644\u0623\u0633\u0627\u0633.",
              en: "The clarity call, funnel and account audit, and the baseline."
            },
            t: {
              _type: "localeString",
              ar: "\u062A\u062F\u0642\u064A\u0642 \u0648\u062A\u0634\u062E\u064A\u0635",
              en: "Audit & diagnosis"
            },
            w: {
              _type: "localeString",
              ar: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20661\u20132\u2069",
              en: "Weeks 1\u20132"
            }
          },
          {
            _key: "k17503a6b23",
            _type: "step",
            d: {
              _type: "localeText",
              ar: "\u0639\u0631\u0636 \u0627\u0644\u0642\u064A\u0645\u0629\u060C \u0627\u0644\u0642\u0646\u0648\u0627\u062A\u060C \u0648\u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0644\u0643\u0644 \u0634\u0647\u0631.",
              en: "Value proposition, channels, and numeric goals per month."
            },
            t: {
              _type: "localeString",
              ar: "\u0627\u0644\u062E\u0637\u0629 \u0648\u0627\u0644\u0639\u0631\u0636",
              en: "Plan & offer"
            },
            w: {
              _type: "localeString",
              ar: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20663\u20134\u2069",
              en: "Weeks 3\u20134"
            }
          },
          {
            _key: "ka1422e6a16",
            _type: "step",
            d: {
              _type: "localeText",
              ar: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649\u060C \u0627\u0644\u062D\u0645\u0644\u0627\u062A\u060C \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0647\u0628\u0648\u0637\u060C \u0648\u0646\u0638\u0627\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628.",
              en: "Content, campaigns, landing pages and the WhatsApp system."
            },
            t: {
              _type: "localeString",
              ar: "\u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0627\u0644\u0625\u0637\u0644\u0627\u0642",
              en: "Build & launch"
            },
            w: {
              _type: "localeString",
              ar: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20665\u20138\u2069",
              en: "Weeks 5\u20138"
            }
          },
          {
            _key: "k5e796e4833",
            _type: "step",
            d: {
              _type: "localeText",
              ar: "\u0646\u0636\u0627\u0639\u0641 \u0645\u0627 \u064A\u0639\u0645\u0644\u060C \u0646\u0648\u0642\u0641 \u0645\u0627 \u0644\u0627 \u064A\u0639\u0645\u0644\u060C \u0648\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u0623\u0633\u0628\u0648\u0639\u064A\u0629.",
              en: "Double what works, cut what doesn\u2019t, weekly dashboard."
            },
            t: {
              _type: "localeString",
              ar: "\u0627\u0644\u062A\u062D\u0633\u064A\u0646 \u0648\u0627\u0644\u062A\u0648\u0633\u064A\u0639",
              en: "Optimise & scale"
            },
            w: {
              _type: "localeString",
              ar: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20669\u201312\u2069",
              en: "Weeks 9\u201312"
            }
          }
        ],
        title: {
          _type: "localeString",
          ar: "\u0644\u0627 \u063A\u0645\u0648\u0636. \u0647\u0630\u0627 \u0645\u0627 \u064A\u062D\u062F\u062B \u0623\u0633\u0628\u0648\u0639\u0627\u064B \u0628\u0623\u0633\u0628\u0648\u0639.",
          en: "No mystery. Here\u2019s what happens, week by week."
        }
      }
    },
    {
      id: "k775bc5c30e",
      type: "founderSection",
      hidden: false,
      data: {
        anchor: "founder",
        body: {
          _type: "localeText",
          ar: "\u0645\u062F\u0631\u0651\u0628 Growth Marketing\u060C \u0648\u064A\u0639\u0645\u0644 \u0645\u0639 \u0631\u0648\u0627\u062F \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0648\u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0628\u0646\u0627\u0621 \u0623\u0646\u0638\u0645\u0629 \u0646\u0645\u0648 \u0628\u062F\u0644 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0641\u0631\u0642\u0629. \u0641\u0631\u064A\u0642 ClearUp \u064A\u0639\u0645\u0644 \u0645\u0646 \u063A\u0632\u0629 \u0645\u0639 \u0634\u0631\u0643\u0627\u062A \u062F\u0627\u062E\u0644 \u0641\u0644\u0633\u0637\u064A\u0646 \u0648\u062E\u0627\u0631\u062C\u0647\u0627.",
          en: "A growth-marketing coach who works with Palestinian founders and companies to build growth systems instead of one-off campaigns. The ClearUp team works from Gaza with companies inside Palestine and beyond."
        },
        eyebrow: {
          _type: "localeString",
          ar: "\u0645\u0646 \u0646\u062D\u0646",
          en: "About"
        },
        ig: {
          _type: "localeString",
          ar: "\u062D\u0633\u0627\u0628\u0647 \u0627\u0644\u0645\u0648\u062B\u0651\u0642 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
          en: "His verified Instagram"
        },
        igHandle: "abd.ulmenem",
        index: "07",
        members: [
          {
            _key: "k601ca99d55",
            _type: "localeString",
            ar: "\u064A\u062D\u064A\u0649 \u0623\u0628\u0648 \u0646\u062F\u0649 \xB7 CTO",
            en: "Yahya Abunada \xB7 CTO"
          },
          {
            _key: "ke993215bfd",
            _type: "localeString",
            ar: "\u0639\u0647\u062F \u0639\u064A\u062F \xB7 CIO",
            en: "Ahed Eid \xB7 CIO"
          },
          {
            _key: "kecb7937db5",
            _type: "localeString",
            ar: "\u062D\u0627\u0632\u0645 \u0647\u0646\u062F\u0627\u0648\u064A \xB7 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0648\u0627\u0644\u0646\u0645\u0648 \u0627\u0644\u0631\u0642\u0645\u064A",
            en: "Hazem Hendawi \xB7 Analysis & digital growth"
          },
          {
            _key: "kefa6e44dfa",
            _type: "localeString",
            ar: "\u0645\u062C\u062F \u0623\u0628\u0648 \u0633\u0643\u0631\u0627\u0646 \xB7 \u0627\u0644\u0625\u0628\u062F\u0627\u0639",
            en: "Majd Abu Sakran \xB7 Creative"
          },
          {
            _key: "k683e725c03",
            _type: "localeString",
            ar: "\u0644\u064A\u0646\u0627 \u0627\u0644\u0634\u0631\u0641\u0627 \xB7 \u0627\u0644\u062A\u0633\u0648\u064A\u0642",
            en: "Lina Alshurafa \xB7 Marketing"
          },
          {
            _key: "kd0e2dbb0ba",
            _type: "localeString",
            ar: "\u0631\u0648\u0627\u0621 \u0623\u0628\u0648 \u0627\u0644\u0639\u0648\u0631 \xB7 \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0646\u062A\u062C",
            en: "Rewaa Abo Alawar \xB7 Product design"
          },
          {
            _key: "k12f0de3dc7",
            _type: "localeString",
            ar: "\u062F\u0627\u0646\u0627 \u0639\u064A\u062F \xB7 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062C\u062A\u0645\u0639",
            en: "Dana Eid \xB7 Community"
          },
          {
            _key: "ka2e33d344f",
            _type: "localeString",
            ar: "\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0623\u0628\u0648 \u0648\u0631\u062F\u0629 \xB7 \u0645\u0637\u0648\u0651\u0631",
            en: "Abedalrahman Abuwarda \xB7 Developer"
          }
        ],
        name: {
          _type: "localeString",
          ar: "\u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645",
          en: "Abd Al Menem"
        },
        photo: {
          _type: "image",
          url: "/media/founder.webp",
          width: 640,
          height: 640
        },
        photoCaption: {
          _type: "localeString",
          ar: "\u0644\u0642\u0637\u0629 \u0645\u0646 \u0641\u064A\u062F\u064A\u0648 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \xB7 [\u0635\u0648\u0631\u0629 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629 \u0645\u0637\u0644\u0648\u0628\u0629]",
          en: "Frame from an Instagram video \xB7 [pro photo needed]"
        },
        quote: {
          _type: "localeText",
          ar: "[\u062C\u0645\u0644\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645 \u0639\u0646 \u0641\u0644\u0633\u0641\u0629 \xAB\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637\xBB]",
          en: "[A real line from Abd Al Menem on the \u201CFor Courageous CEOs Only\u201D philosophy]"
        },
        role: {
          _type: "localeString",
          ar: "\u0627\u0644\u0645\u0624\u0633\u0633 \xB7 Head of Growth",
          en: "Founder \xB7 Head of Growth"
        },
        team: {
          _type: "localeString",
          ar: "\u0627\u0644\u0641\u0631\u064A\u0642",
          en: "Team"
        },
        teamNote: {
          _type: "localeString",
          ar: "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0645\u0646 \u0635\u0641\u062D\u0629 \xAB\u0645\u0646 \u0646\u062D\u0646\xBB \u0641\u064A \u0645\u0648\u0642\u0639\u0647\u0645 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 [\u0635\u0648\u0631 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0641\u0631\u064A\u0642]",
          en: "Names from the About page of their current site \xB7 [real team photos]"
        }
      }
    },
    {
      id: "k0ca9277f91",
      type: "testimonialsSection",
      hidden: false,
      data: {
        anchor: "stories",
        close: {
          _type: "localeString",
          ar: "\u0625\u063A\u0644\u0627\u0642",
          en: "Close"
        },
        eyebrow: {
          _type: "localeString",
          ar: "\u0628\u0643\u0644\u0645\u0627\u062A\u0647\u0645",
          en: "In their words"
        },
        featured: {
          _type: "localeString",
          ar: "\u0642\u0635\u0629 \u0645\u0645\u064A\u0651\u0632\u0629",
          en: "Featured story"
        },
        index: "08",
        items: [
          {
            _key: "k8bd7954c40",
            _type: "story",
            name: {
              _type: "localeString",
              ar: "\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u062C\u0645\u0627\u0644\u064A",
              en: "Islam Al-Jamali"
            },
            poster: {
              _type: "image",
              url: "/media/story-masahat.webp",
              width: 432,
              height: 768
            },
            role: {
              _type: "localeString",
              ar: "\u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A \xB7 \u0645\u0633\u0627\u062D\u0627\u062A",
              en: "CEO \xB7 Masahat"
            },
            video: {
              _type: "file",
              url: "/media/story-masahat.mp4"
            },
            videoUrl: "https://www.instagram.com/reel/Del5aadglDH/"
          },
          {
            _key: "k05a8ea5382",
            _type: "story",
            name: {
              _type: "localeString",
              ar: "\u0646\u0647\u0649 \u0623\u0628\u0648",
              en: "Noha Abo"
            },
            poster: {
              _type: "image",
              url: "/media/story-tobtarha.webp",
              width: 432,
              height: 768
            },
            role: {
              _type: "localeString",
              ar: "\u0627\u0644\u0645\u0624\u0633\u0633\u0629 \xB7 \u062B\u0648\u0628 \u0648\u0637\u0631\u062D\u0629",
              en: "Founder \xB7 Tob & Tarha"
            },
            video: {
              _type: "file",
              url: "/media/story-tobtarha.mp4"
            },
            videoUrl: "https://www.instagram.com/reel/DeblRPHNL4W/"
          },
          {
            _key: "k40bd001563",
            _type: "story",
            name: {
              _type: "localeString",
              ar: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629",
              en: "Al Noon Digital"
            },
            poster: {
              _type: "image",
              url: "/media/story-alnoon.webp",
              width: 432,
              height: 768
            },
            role: {
              _type: "localeString",
              ar: "\u0642\u0635\u0629 \u0646\u062C\u0627\u062D \xB7 \u0627\u0644\u0639\u0627\u0626\u062F 8 \u0623\u0636\u0639\u0627\u0641",
              en: "Success story \xB7 8\xD7 ROI"
            },
            video: {
              _type: "file",
              url: "/media/story-alnoon.mp4"
            },
            videoUrl: "https://www.instagram.com/reel/DfCdu7QuFKf/"
          },
          {
            _key: "kf38cfe2e2f",
            _type: "story",
            name: {
              _type: "localeString",
              ar: "\u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646",
              en: "Emmar Clean"
            },
            poster: {
              _type: "image",
              url: "/media/story-emmar.webp",
              width: 432,
              height: 768
            },
            role: {
              _type: "localeString",
              ar: "\u0625\u0639\u0644\u0627\u0646 \u0645\u0646 \u0625\u0646\u062A\u0627\u062C\u0646\u0627",
              en: "An ad we produced"
            },
            video: {
              _type: "file",
              url: "/media/story-emmar.mp4"
            },
            videoUrl: "https://www.instagram.com/reel/DapStldMDFF/"
          }
        ],
        onIg: {
          _type: "localeString",
          ar: "\u0627\u0641\u062A\u062D \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
          en: "Open on Instagram"
        },
        quote: {
          _type: "localeText",
          ar: "[\u0627\u0642\u062A\u0628\u0627\u0633 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648]",
          en: "[A real quote from the video]"
        },
        tap: {
          _type: "localeString",
          ar: "\u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u0634\u063A\u064A\u0644",
          en: "Tap to play"
        },
        title: {
          _type: "localeString",
          ar: "\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u064A\u062A\u0643\u0644\u0645\u0648\u0646\u060C \u0644\u0627 \u0646\u062D\u0646.",
          en: "Clients talk. We don\u2019t."
        },
        watch: {
          _type: "localeString",
          ar: "\u0634\u0627\u0647\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648",
          en: "Watch the video"
        }
      }
    },
    {
      id: "ke794a80eb1",
      type: "faqSection",
      hidden: false,
      data: {
        anchor: "faq",
        eyebrow: {
          _type: "localeString",
          ar: "\u0623\u0633\u0626\u0644\u0629",
          en: "FAQ"
        },
        index: "09",
        items: [
          {
            _key: "k114d4eefde",
            _type: "faqItem",
            a: {
              _type: "localeText",
              ar: "[\u0646\u0637\u0627\u0642 \u0623\u0633\u0639\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A \u064A\u062D\u062F\u062F\u0647 ClearUp]\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0628\u0639\u062F \u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D \u0644\u0623\u0646 \u0643\u0644 \u0646\u0638\u0627\u0645 \u064A\u064F\u0628\u0646\u0649 \u062D\u0633\u0628 \u0627\u0644\u0634\u0631\u0643\u0629.",
              en: "[An approximate price range set by ClearUp]; the final price comes after the clarity call, because every system is built for the company."
            },
            q: {
              _type: "localeString",
              ar: "\u0643\u0645 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0643\u0645 \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u061F",
              en: "Roughly what does it cost?"
            }
          },
          {
            _key: "k008451a05e",
            _type: "faqItem",
            a: {
              _type: "localeText",
              ar: "[\u0623\u0642\u0644 \u0645\u062F\u0629 \u064A\u062D\u062F\u062F\u0647\u0627 ClearUp]. \u0646\u0642\u062A\u0631\u062D 90 \u064A\u0648\u0645\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0644\u0623\u0646 \u0627\u0644\u0646\u0638\u0627\u0645 \u064A\u062D\u062A\u0627\u062C \u0648\u0642\u062A\u0627\u064B \u0644\u064A\u062A\u0631\u0627\u0643\u0645.",
              en: "[Minimum set by ClearUp]. We suggest at least 90 days, because a system needs time to compound."
            },
            q: {
              _type: "localeString",
              ar: "\u0645\u0627 \u0623\u0642\u0644 \u0645\u062F\u0629 \u0644\u0644\u062A\u0639\u0627\u0642\u062F\u061F",
              en: "What\u2019s the minimum engagement?"
            }
          },
          {
            _key: "kb4182bff4b",
            _type: "faqItem",
            a: {
              _type: "localeText",
              ar: "\u0646\u0639\u0645. [\u0627\u0644\u062F\u0648\u0644/\u0627\u0644\u0623\u0633\u0648\u0627\u0642 \u0627\u0644\u062A\u064A \u064A\u0639\u0645\u0644\u0648\u0646 \u0641\u064A\u0647\u0627 \u0641\u0639\u0644\u0627\u064B].",
              en: "Yes. [The countries/markets they actually serve]."
            },
            q: {
              _type: "localeString",
              ar: "\u0647\u0644 \u062A\u0639\u0645\u0644\u0648\u0646 \u0645\u0639 \u0634\u0631\u0643\u0627\u062A \u062E\u0627\u0631\u062C \u0641\u0644\u0633\u0637\u064A\u0646\u061F",
              en: "Do you work outside Palestine?"
            }
          },
          {
            _key: "k8b7471f4ae",
            _type: "faqItem",
            a: {
              _type: "localeText",
              ar: "\u0646\u062A\u0641\u0642 \u0639\u0644\u0649 \u0623\u0647\u062F\u0627\u0641 \u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0625\u0630\u0627 \u0644\u0645 \u0646\u062D\u0642\u0642\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0645\u062A\u0641\u0642 \u0639\u0644\u064A\u0647\u0627\u060C \u0646\u0643\u0645\u0644 \u0627\u0644\u0639\u0645\u0644 \u0645\u062C\u0627\u0646\u0627\u064B \u0623\u0648 \u0646\u0639\u064A\u062F \u0627\u0644\u0631\u0633\u0648\u0645 \u062D\u0633\u0628 \u0627\u0644\u0627\u062A\u0641\u0627\u0642\u064A\u0629.",
              en: "We agree numeric targets up front. If we miss them in the agreed time, we keep working for free or refund fees per the agreement."
            },
            q: {
              _type: "localeString",
              ar: "\u0647\u0644 \u062A\u0636\u0645\u0646\u0648\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C\u061F",
              en: "Do you guarantee results?"
            }
          },
          {
            _key: "k2a7541babb",
            _type: "faqItem",
            a: {
              _type: "localeText",
              ar: "\u0633\u0627\u0639\u0629 \u0623\u0633\u0628\u0648\u0639\u064A\u0627\u064B \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629\u060C \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645\u060C \u0648\u0642\u0631\u0627\u0631 \u0633\u0631\u064A\u0639 \u0639\u0646\u062F\u0645\u0627 \u0646\u062D\u062A\u0627\u062C\u0647.",
              en: "An hour a week from leadership, access to accounts and numbers, and quick decisions when we need them."
            },
            q: {
              _type: "localeString",
              ar: "\u0645\u0627\u0630\u0627 \u062A\u062D\u062A\u0627\u062C\u0648\u0646 \u0645\u0646\u064A\u061F",
              en: "What do you need from me?"
            }
          }
        ],
        title: {
          _type: "localeString",
          ar: "\u0642\u0628\u0644 \u0623\u0646 \u062A\u062D\u062C\u0632",
          en: "Before you book"
        }
      }
    },
    {
      id: "k95e815d154",
      type: "finalCtaSection",
      hidden: false,
      data: {
        anchor: "book",
        fields: {
          company: {
            _type: "localeString",
            ar: "\u0627\u0644\u0634\u0631\u0643\u0629",
            en: "Company"
          },
          name: {
            _type: "localeString",
            ar: "\u0627\u0644\u0627\u0633\u0645",
            en: "Name"
          },
          phone: {
            _type: "localeString",
            ar: "\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628",
            en: "WhatsApp number"
          }
        },
        notYet: {
          _type: "localeString",
          ar: "\u0644\u064A\u0633 \u0628\u0639\u062F",
          en: "Not yet"
        },
        notYetMsg: {
          _type: "localeText",
          ar: "\u0644\u0627 \u0645\u0634\u0643\u0644\u0629. \u062A\u0627\u0628\u0639 \u0645\u062D\u062A\u0648\u0627\u0646\u0627 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645\u060C \u0648\u0646\u062D\u0646 \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u062A\u0643\u0648\u0646 \u062C\u0627\u0647\u0632\u0627\u064B.",
          en: "No problem. Follow our content on Instagram \u2014 we\u2019re here when you\u2019re ready."
        },
        promise: {
          _type: "localeString",
          ar: "\u0646\u0631\u062F \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629 [\u0648\u0639\u062F \u064A\u0624\u0643\u062F\u0647 ClearUp]",
          en: "We reply within 24 hours [promise to be confirmed by ClearUp]"
        },
        submit: {
          _type: "localeString",
          ar: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
          en: "Book a clarity call"
        },
        title: [
          {
            _key: "k91dfde1d6e",
            _type: "localeString",
            ar: "\u062C\u0627\u0647\u0632 \u062A\u063A\u064A\u0651\u0631",
            en: "Ready to change"
          },
          {
            _key: "kd30f79cf7f",
            _type: "localeString",
            ar: "\u0637\u0631\u064A\u0642\u0629 \u0634\u063A\u0644\u0643\u061F",
            en: "how you work?"
          }
        ],
        whatsapp: {
          _type: "localeString",
          ar: "\u0623\u0648 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
          en: "Or straight on WhatsApp"
        },
        yes: {
          _type: "localeString",
          ar: "\u0646\u0639\u0645\u060C \u062C\u0627\u0647\u0632",
          en: "Yes, ready"
        }
      }
    }
  ]
};

// src/content/ar.ts
var ar = {
  lang: "ar",
  dir: "rtl",
  meta: {
    title: "ClearUp \u2014 \u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637",
    description: "\u0643\u0644\u064A\u0631 \u0623\u0628 \u0634\u0631\u0643\u0629 \u062A\u0637\u0648\u064A\u0631 \u0623\u0639\u0645\u0627\u0644 \u0648\u062A\u0633\u0648\u064A\u0642 \u0627\u0628\u062A\u0643\u0627\u0631\u064A. \u0646\u0633\u0627\u0639\u062F \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0648\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u062A\u0646\u0645\u0648\u064A\u0629 \u0639\u0644\u0649 \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0625\u0644\u0649 \u0646\u0645\u0648 \u062D\u0642\u064A\u0642\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u0642\u064A\u0627\u0633."
  },
  nav: {
    links: [
      { href: "#system", label: "\u0627\u0644\u0646\u0638\u0627\u0645" },
      { href: "#results", label: "\u0627\u0644\u0646\u062A\u0627\u0626\u062C" },
      { href: "#services", label: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A" },
      { href: "#founder", label: "\u0645\u0646 \u0646\u062D\u0646" },
      { href: "#faq", label: "\u0623\u0633\u0626\u0644\u0629" }
    ],
    cta: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
    ctaShort: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629",
    switchLabel: "EN",
    switchHref: "/en/"
  },
  concept: "\u0646\u0645\u0648\u0630\u062C \u062A\u0635\u0645\u064A\u0645 (Concept) \u2014 \u0644\u064A\u0633 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0646\u0647\u0627\u0626\u064A",
  hero: {
    kicker: "\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637",
    title: ["\u0644\u0627 \u0646\u0628\u064A\u0639 \u062A\u0635\u0627\u0645\u064A\u0645.", "\u0646\u0628\u0646\u064A \u0623\u0646\u0638\u0645\u0629 \u0623\u0631\u0628\u0627\u062D."],
    strike: "\u062A\u0635\u0627\u0645\u064A\u0645",
    from: "\u0627\u0644\u0641\u0648\u0636\u0649",
    to: "\u0627\u0644\u0648\u0636\u0648\u062D",
    axis: "\u0646\u0645\u0648\u0651 \u0634\u0631\u0643\u062A\u0643",
    system: "The Clear Up System\u2122",
    lead: "\u0646\u062D\u0648\u0651\u0644 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0625\u0644\u0649 \u0646\u0638\u0627\u0645 \u0646\u0645\u0648 \u0648\u0627\u0636\u062D \u064A\u0645\u0643\u0646 \u0642\u064A\u0627\u0633\u0647\u060C \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u062D\u062A\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.",
    cta: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
    whatsapp: "\u062A\u062D\u062F\u062B \u0645\u0639\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
    note: "\u0645\u0643\u0627\u0644\u0645\u0629 30 \u062F\u0642\u064A\u0642\u0629 \xB7 \u0628\u062F\u0648\u0646 \u0627\u0644\u062A\u0632\u0627\u0645",
    chaos: ["\u0628\u0648\u0633\u062A\u0627\u062A \u0628\u0644\u0627 \u062E\u0637\u0629", "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0639\u0634\u0648\u0627\u0626\u064A\u0629", "\u0644\u0627 \u064A\u0648\u062C\u062F \u0631\u0642\u0645 \u0648\u0627\u0636\u062D", "\u0645\u062A\u0627\u0628\u0639\u0648\u0646 \u0628\u0644\u0627 \u0645\u0628\u064A\u0639\u0627\u062A", "\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u062A\u062A\u0628\u062E\u0631", "\u0643\u0644 \u0634\u0647\u0631 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631"],
    clarityTag: "Clear Up = \u0645\u0646 \u0627\u0644\u0641\u0648\u0636\u0649 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0648\u062D",
    replay: "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0634\u0639\u0627\u0631 \u0644\u062A\u0631\u0649 \u0627\u0644\u0641\u0648\u0636\u0649 \u062A\u062A\u0631\u062A\u0651\u0628 \u0645\u0646 \u062C\u062F\u064A\u062F",
    clip: { name: "\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u062C\u0645\u0627\u0644\u064A", role: "\u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A \xB7 \u0645\u0633\u0627\u062D\u0627\u062A", play: "\u0634\u0627\u0647\u062F \u0631\u0623\u064A\u0647" },
    scroll: "\u0627\u0646\u0632\u0644"
  },
  clients: {
    label: "\u0634\u0631\u0643\u0627\u062A \u0648\u062B\u0642\u062A \u0628\u0646\u0627",
    names: ["\u0645\u0633\u0627\u062D\u0627\u062A", "\u062B\u0648\u0628 \u0648\u0637\u0631\u062D\u0629", "\u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646", "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629", "\u0623\u0641\u0631\u0648\u062F\u064A\u062A\u0627", "Twety"],
    note: "[\u0627\u0644\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u0628\u0625\u0630\u0646 \u0627\u0644\u0639\u0645\u0644\u0627\u0621]"
  },
  pain: {
    index: "01",
    eyebrow: "\u0627\u0644\u0645\u0634\u0643\u0644\u0629",
    title: "\u062A\u0635\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A\u060C \u0648\u0644\u0627 \u062A\u0631\u0649 \u0623\u0631\u0628\u0627\u062D\u0627\u064B\u061F",
    items: [
      { k: "\u0646\u0634\u0627\u0637 \u0628\u0644\u0627 \u0627\u062A\u062C\u0627\u0647", t: "\u062A\u0646\u0634\u0631 \u0643\u0644 \u064A\u0648\u0645\u060C \u0648\u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u062A\u0623\u062A\u064A \u0648\u062A\u062E\u062A\u0641\u064A. \u0644\u0627 \u0623\u062D\u062F \u064A\u0639\u0631\u0641 \u0623\u064A \u0645\u0646\u0634\u0648\u0631 \u062C\u0644\u0628 \u0623\u064A \u0639\u0645\u064A\u0644." },
      { k: "\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0628\u0644\u0627 \u0630\u0627\u0643\u0631\u0629", t: "\u0643\u0644 \u062D\u0645\u0644\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631\u060C \u0648\u0643\u0644 \u0634\u0647\u0631 \u062A\u062C\u0631\u0628\u0629 \u062C\u062F\u064A\u062F\u0629. \u0644\u0627 \u0634\u064A\u0621 \u064A\u062A\u0631\u0627\u0643\u0645." },
      { k: "\u0642\u0631\u0627\u0631\u0627\u062A \u0628\u0644\u0627 \u0623\u0631\u0642\u0627\u0645", t: "\u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0634\u0647\u0631\u064A \u0645\u0644\u064A\u0621 \u0628\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0648\u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A\u060C \u0648\u062E\u0627\u0644\u064D \u0645\u0646 \u0627\u0644\u0634\u064A\u0621 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0645\u0647\u0645: \u0627\u0644\u0631\u0628\u062D." }
    ],
    turn: "\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u062A\u0635\u0645\u064A\u0645. \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0623\u0646\u0647 \u0644\u0627 \u064A\u0648\u062C\u062F \u0646\u0638\u0627\u0645."
  },
  system: {
    index: "02",
    eyebrow: "The Clear Up System\u2122",
    title: "\u0646\u0638\u0627\u0645 \u0648\u0627\u062D\u062F\u060C \u0633\u062A \u0645\u0631\u0627\u062D\u0644\u060C \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F: \u0644\u0644\u0623\u0639\u0644\u0649.",
    lead: "\u0644\u0627 \u0646\u0642\u062F\u0651\u0645 \u062E\u062F\u0645\u0627\u062A \u0645\u062A\u0641\u0631\u0642\u0629. \u0646\u0631\u0643\u0651\u0628 \u0644\u0634\u0631\u0643\u062A\u0643 \u0645\u0627\u0643\u064A\u0646\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0625\u0644\u0649 \u0645\u0634\u062A\u0631\u064A\u0646\u060C \u062B\u0645 \u062A\u062D\u0641\u0638 \u0643\u0644 \u0631\u0642\u0645 \u0644\u062A\u062A\u062D\u0633\u0646 \u0641\u064A \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u062A\u0627\u0644\u064A.",
    hint: "\u0645\u0631\u0651\u0631 \u0644\u0644\u0623\u0633\u0641\u0644 \u0623\u0648 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0645\u0631\u062D\u0644\u0629",
    stages: [
      { n: "01", name: "\u0627\u0644\u0648\u0636\u0648\u062D", en: "Clarity", what: "\u0646\u062C\u0644\u0633 \u0645\u0639 \u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u060C \u0648\u0646\u0641\u062D\u0635 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0648\u0627\u0644\u0642\u0645\u0639 \u0648\u0627\u0644\u0639\u0631\u0648\u0636. \u0646\u062E\u0631\u062C \u0628\u062A\u0634\u062E\u064A\u0635 \u0648\u0627\u062D\u062F \u0648\u0627\u0636\u062D: \u0623\u064A\u0646 \u064A\u062A\u0633\u0631\u0651\u0628 \u0627\u0644\u0645\u0627\u0644.", out: ["\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0642\u0645\u0639", "\u062E\u0637 \u0627\u0644\u0623\u0633\u0627\u0633 \u0644\u0644\u0623\u0631\u0642\u0627\u0645", "\u0623\u0643\u0628\u0631 3 \u062A\u0633\u0631\u064A\u0628\u0627\u062A"], proof: "\u0643\u0644 \u0634\u0631\u0627\u0643\u0629 \u062A\u0628\u062F\u0623 \u0628\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629", proofSrc: "site" },
      { n: "02", name: "\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629", en: "Strategy", what: "\u0646\u062D\u062F\u062F \u0627\u0644\u0633\u0648\u0642 \u0648\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0641\u0631\u064A\u062F \u0648\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u062D\u0642 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u0646\u0643\u062A\u0628 \u062E\u0637\u0629 90 \u064A\u0648\u0645\u0627\u064B \u0628\u0623\u0647\u062F\u0627\u0641 \u0631\u0642\u0645\u064A\u0629.", out: ["\u0639\u0631\u0636 \u0642\u064A\u0645\u0629 \u0641\u0631\u064A\u062F", "\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A", "\u062E\u0637\u0629 90 \u064A\u0648\u0645\u0627\u064B"], proof: "[\u0646\u062A\u064A\u062C\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0639\u0645\u064A\u0644]", proofSrc: "ph" },
      { n: "03", name: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649", en: "Content", what: "\u0645\u062D\u062A\u0648\u0649 \u0648\u0631\u064A\u0644\u0632 \u0628\u0635\u0648\u062A \u0639\u0644\u0627\u0645\u062A\u0643\u060C \u0645\u0635\u0645\u064E\u0651\u0645 \u0644\u064A\u062C\u064A\u0628 \u0639\u0646 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0634\u062A\u0631\u064A\u060C \u0644\u0627 \u0644\u064A\u062C\u0645\u0639 \u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A \u0641\u0642\u0637.", out: ["\u0646\u0638\u0627\u0645 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A", "\u0631\u064A\u0644\u0632", "\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629"], proof: "[\u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]", proofSrc: "ph" },
      { n: "04", name: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A", en: "Paid", what: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649\u060C \u0645\u0631\u0628\u0648\u0637\u0629 \u0628\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637 \u062A\u062D\u0648\u0651\u0644\u060C \u0648\u062A\u064F\u062D\u0633\u064E\u0651\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0627\u064B \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644.", out: ["\u062D\u0645\u0644\u0627\u062A \u0645\u0645\u0648\u0644\u0629", "\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637", "\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A A/B"], proof: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629: \u0627\u0644\u0639\u0627\u0626\u062F \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 8 \u0623\u0636\u0639\u0627\u0641 \u062E\u0644\u0627\u0644 60 \u064A\u0648\u0645\u0627\u064B", proofSrc: "ig" },
      { n: "05", name: "\u0627\u0644\u0645\u062C\u062A\u0645\u0639", en: "Community", what: "\u0648\u0627\u062A\u0633\u0627\u0628 \u0648SMS \u0648\u0625\u064A\u0645\u064A\u0644 \u0648\u0623\u062A\u0645\u062A\u0629 \u0645\u062A\u0627\u0628\u0639\u0629: \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0630\u064A \u0633\u0623\u0644 \u0645\u0631\u0629 \u0644\u0627 \u064A\u0636\u064A\u0639\u060C \u0648\u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0630\u064A \u0627\u0634\u062A\u0631\u0649 \u064A\u0639\u0648\u062F.", out: ["\u0645\u062C\u062A\u0645\u0639 \u0648\u0627\u062A\u0633\u0627\u0628", "\u0631\u0633\u0627\u0626\u0644 \u0645\u062A\u0627\u0628\u0639\u0629 \u0622\u0644\u064A\u0629", "\u0628\u0631\u0627\u0645\u062C \u0648\u0644\u0627\u0621"], proof: "[\u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]", proofSrc: "ph" },
      { n: "06", name: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", en: "Data", what: "\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u062D\u064A\u0651\u0629 \u062A\u0631\u0628\u0637 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0628\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A. \u0643\u0644 \u062F\u064A\u0646\u0627\u0631 \u0644\u0647 \u0645\u0635\u062F\u0631\u060C \u0648\u0643\u0644 \u0642\u0631\u0627\u0631 \u0644\u0647 \u0631\u0642\u0645.", out: ["\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u0645\u062E\u0635\u0635\u0629", "\u062A\u0642\u0631\u064A\u0631 \u0623\u0633\u0628\u0648\u0639\u064A", "\u0645\u0631\u0627\u062C\u0639\u0629 \u0634\u0647\u0631\u064A\u0629 \u0645\u0639 \u0627\u0644\u0625\u062F\u0627\u0631\u0629"], proof: "[\u0644\u0642\u0637\u0629 \u0644\u0648\u062D\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0625\u0630\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]", proofSrc: "ph" }
    ],
    resultLabel: "\u0627\u0644\u062F\u0644\u064A\u0644",
    deliverLabel: "\u0645\u0627 \u062A\u0633\u062A\u0644\u0645\u0647"
  },
  results: {
    index: "03",
    eyebrow: "\u0627\u0644\u0646\u062A\u0627\u0626\u062C",
    title: "\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u062F\u0639\u0627\u0621.",
    lead: "\u0643\u0644 \u0631\u0642\u0645 \u0647\u0646\u0627 \u0645\u0631\u0628\u0648\u0637 \u0628\u0627\u0633\u0645 \u0639\u0645\u064A\u0644 \u0648\u0641\u062A\u0631\u0629 \u0632\u0645\u0646\u064A\u0629. \u0645\u0627 \u0644\u0645 \u064A\u062A\u0648\u0641\u0631 \u0628\u0639\u062F\u060C \u062A\u0631\u0643\u0646\u0627\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0628\u0648\u0636\u0648\u062D.",
    srcSite: "\u0631\u0642\u0645 \u0645\u0646 \u0645\u0648\u0642\u0639 ClearUp \u0627\u0644\u062D\u0627\u0644\u064A \u2014 \u064A\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F\u0627\u064B",
    srcIg: "\u0645\u0646 \u0645\u0646\u0634\u0648\u0631 ClearUp \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
    ph: "\u0645\u0643\u0627\u0646 \u0641\u0627\u0631\u063A \u2014 \u0631\u0642\u0645 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644",
    cases: [
      {
        client: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629",
        sector: "\u062D\u0644\u0648\u0644 \u0631\u0642\u0645\u064A\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629",
        period: "60 \u064A\u0648\u0645\u0627\u064B",
        problem: "\u0641\u0631\u064A\u0642 \u062A\u0633\u0648\u064A\u0642 \u0628\u0644\u0627 \u0646\u0638\u0627\u0645\u060C \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629 \u0644\u0627 \u062A\u0639\u0648\u062F \u0628\u0645\u0627 \u064A\u0643\u0641\u064A.",
        built: ["\u0637\u0648\u0651\u0631\u0646\u0627 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062A\u0633\u0648\u064A\u0642\u064A \u0648\u0648\u062C\u0651\u0647\u0646\u0627\u0647", "\u0628\u0646\u064A\u0646\u0627 \u0646\u0638\u0627\u0645 \u0627\u0644\u062A\u0633\u0648\u064A\u0642", "\u062D\u0633\u0651\u0646\u0651\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0639\u0628\u0631 Sprints"],
        metrics: [{ v: "8\xD7", l: "\u0646\u0645\u0648 \u0627\u0644\u0639\u0627\u0626\u062F \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631", src: "ig" }, { v: "60", l: "\u064A\u0648\u0645\u0627\u064B \u0641\u0642\u0637", src: "ig" }, { v: "[\u061F]", l: "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 \u0642\u0628\u0644/\u0628\u0639\u062F", src: "ph" }],
        video: "story-alnoon"
      },
      {
        client: "[\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644]",
        sector: "\u0645\u062A\u062C\u0631 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",
        period: "6 \u0623\u0634\u0647\u0631",
        problem: "\u0645\u0646 \u0635\u0641\u0631 \u0645\u0628\u064A\u0639\u0627\u062A \u0639\u0628\u0631 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \u0625\u0644\u0649 \u0642\u0646\u0627\u0629 \u0628\u064A\u0639 \u0631\u0626\u064A\u0633\u064A\u0629.",
        built: ["\u0645\u062D\u062A\u0648\u0649 \u0648\u0631\u064A\u0644\u0632", "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629", "\u0646\u0638\u0627\u0645 \u0631\u0633\u0627\u0626\u0644"],
        metrics: [{ v: "$360K", l: "\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0645\u0646 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645", src: "site" }, { v: "2000+", l: "\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0634\u0647\u0631\u064A\u0627\u064B", src: "site" }, { v: "2M+", l: "\u0648\u0635\u0648\u0644 \u0634\u0647\u0631\u064A", src: "site" }],
        video: null
      },
      {
        client: "\u0645\u0633\u0627\u062D\u0627\u062A",
        sector: "\u062A\u062F\u0631\u064A\u0628 \u0648\u0631\u064A\u0627\u062F\u0629 \u0623\u0639\u0645\u0627\u0644",
        period: "[\u0627\u0644\u0641\u062A\u0631\u0629]",
        problem: "[\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0628\u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644]",
        built: ["[\u0645\u0627 \u0631\u0643\u0651\u0628\u0646\u0627\u0647]", "[\u0645\u0627 \u0631\u0643\u0651\u0628\u0646\u0627\u0647]"],
        metrics: [{ v: "[\u061F]", l: "\u0642\u0628\u0644", src: "ph" }, { v: "[\u061F]", l: "\u0628\u0639\u062F", src: "ph" }],
        video: "story-masahat"
      }
    ],
    more: "\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629",
    want: "\u062A\u0631\u064A\u062F \u0646\u062A\u064A\u062C\u0629 \u0645\u062B\u0644\u0647\u0627\u061F"
  },
  services: {
    index: "04",
    eyebrow: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
    title: "\u0623\u0631\u0628\u0639 \u0645\u062C\u0645\u0648\u0639\u0627\u062A. \u0643\u0644 \u0648\u0627\u062D\u062F\u0629 \u0628\u062C\u0627\u0646\u0628\u0647\u0627 \u062F\u0644\u064A\u0644\u0647\u0627.",
    groups: [
      { k: "\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", en: "Strategy & Data", items: ["\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u062A\u0633\u0648\u064A\u0642 \u0643\u0627\u0645\u0644\u0629", "\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0633\u0648\u0642 \u0648\u0627\u0644\u0645\u0646\u0627\u0641\u0633\u064A\u0646", "\u0644\u0648\u062D\u0627\u062A \u0623\u0631\u0642\u0627\u0645 \u0645\u062E\u0635\u0635\u0629", "\u062A\u0642\u0627\u0631\u064A\u0631 \u0623\u0633\u0628\u0648\u0639\u064A\u0629"], proof: "\u062F\u0644\u064A\u0644: \u0627\u0644\u0646\u0648\u0646\u060C 8 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0639\u0627\u0626\u062F" },
      { k: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u0647\u0648\u064A\u0629", en: "Content & Brand", items: ["\u0646\u0638\u0627\u0645 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A", "\u0631\u064A\u0644\u0632 \u0648\u0641\u064A\u062F\u064A\u0648", "\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u0648\u0628\u0631\u0627\u0646\u062F\u0646\u062C", "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0625\u0628\u062F\u0627\u0639\u064A\u0629"], proof: "\u062F\u0644\u064A\u0644: \u0625\u0639\u0644\u0627\u0646 \u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646" },
      { k: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u062D\u0648\u064A\u0644", en: "Paid & Conversion", items: ["\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629", "\u0635\u0641\u062D\u0627\u062A \u0647\u0628\u0648\u0637", "SEO", "\u0642\u0645\u0639 \u0645\u0628\u064A\u0639\u0627\u062A"], proof: "\u062F\u0644\u064A\u0644: [\u0642\u0635\u0629 \u0646\u062C\u0627\u062D]" },
      { k: "\u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0648\u0627\u0644\u0623\u062A\u0645\u062A\u0629", en: "Retention & Automation", items: ["\u0645\u062C\u062A\u0645\u0639 \u0648\u0627\u062A\u0633\u0627\u0628", "SMS \u0648\u0625\u064A\u0645\u064A\u0644", "\u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629", "\u0631\u0641\u0639 \u0642\u064A\u0645\u0629 \u0627\u0644\u0639\u0645\u064A\u0644"], proof: "\u062F\u0644\u064A\u0644: [\u0642\u0635\u0629 \u0646\u062C\u0627\u062D]" }
    ]
  },
  audit: {
    index: "05",
    eyebrow: "\u062A\u062F\u0642\u064A\u0642 \u0627\u0644\u0648\u0636\u0648\u062D \xB7 \u062F\u0642\u064A\u0642\u062A\u0627\u0646",
    title: "\u0623\u064A\u0646 \u064A\u062A\u0633\u0631\u0651\u0628 \u0627\u0644\u0645\u0627\u0644 \u0645\u0646 \u0634\u0631\u0643\u062A\u0643\u061F",
    lead: "\u062E\u0645\u0633\u0629 \u0623\u0633\u0626\u0644\u0629 \u0633\u0631\u064A\u0639\u0629\u060C \u0648\u062A\u062D\u0635\u0644 \u0639\u0644\u0649 \u0623\u0643\u0628\u0631 \u0646\u0642\u0637\u0629 \u0636\u0639\u0641 \u0639\u0646\u062F\u0643\u060C \u0648\u062A\u0635\u0644 \u0625\u062C\u0627\u0628\u0627\u062A\u0643 \u0645\u0639\u0643 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629.",
    qs: [
      { q: "\u0645\u0627 \u0645\u062C\u0627\u0644 \u0634\u0631\u0643\u062A\u0643\u061F", a: ["\u0645\u062A\u062C\u0631 / \u062A\u062C\u0627\u0631\u0629", "\u062E\u062F\u0645\u0627\u062A", "\u062A\u0639\u0644\u064A\u0645 \u0648\u062A\u062F\u0631\u064A\u0628", "\u0634\u064A\u0621 \u0622\u062E\u0631"] },
      { q: "\u0643\u0645 \u062A\u0635\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0634\u0647\u0631\u064A\u0627\u064B\u061F", a: ["\u0623\u0642\u0644 \u0645\u0646 \u2066$500\u2069", "\u2066$500\u20132,000\u2069", "\u2066$2,000\u201310,000\u2069", "\u0623\u0643\u062B\u0631"] },
      { q: "\u0645\u0646 \u0623\u064A\u0646 \u064A\u0623\u062A\u064A \u0623\u063A\u0644\u0628 \u0639\u0645\u0644\u0627\u0626\u0643\u061F", a: ["\u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645", "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629", "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "\u0644\u0627 \u0623\u0639\u0631\u0641 \u0628\u0627\u0644\u0636\u0628\u0637"] },
      { q: "\u0647\u0644 \u062A\u0639\u0631\u0641 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0648\u0627\u062D\u062F\u061F", a: ["\u0646\u0639\u0645\u060C \u0628\u062F\u0642\u0629", "\u062A\u0642\u0631\u064A\u0628\u0627\u064B", "\u0644\u0627"] },
      { q: "\u0645\u0627\u0630\u0627 \u064A\u062D\u062F\u062B \u0644\u0645\u0646 \u064A\u0633\u0623\u0644 \u0648\u0644\u0627 \u064A\u0634\u062A\u0631\u064A\u061F", a: ["\u0646\u062A\u0627\u0628\u0639\u0647 \u0628\u0646\u0638\u0627\u0645", "\u0623\u062D\u064A\u0627\u0646\u0627\u064B \u0646\u062A\u0627\u0628\u0639\u0647", "\u064A\u0636\u064A\u0639"] }
    ],
    next: "\u0627\u0644\u062A\u0627\u0644\u064A",
    result: "\u0623\u0643\u0628\u0631 \u062A\u0633\u0631\u064A\u0628 \u0639\u0646\u062F\u0643:",
    leaks: {
      data: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u0648\u062F \u0627\u0644\u0642\u0631\u0627\u0631. \u0627\u0628\u062F\u0623 \u0628\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0648\u0636\u0648\u062D \u0648\u0644\u0648\u062D\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629.",
      follow: "\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u0647\u062A\u0645\u0648\u0646 \u064A\u0636\u064A\u0639\u0648\u0646 \u0628\u0639\u062F \u0623\u0648\u0644 \u0631\u0633\u0627\u0644\u0629. \u0646\u0638\u0627\u0645 \u0645\u062A\u0627\u0628\u0639\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0633\u064A\u0639\u064A\u062F \u062C\u0632\u0621\u0627\u064B \u0643\u0628\u064A\u0631\u0627\u064B \u0645\u0646\u0647\u0645.",
      channel: "\u0627\u0644\u0627\u0639\u062A\u0645\u0627\u062F \u0639\u0644\u0649 \u0642\u0646\u0627\u0629 \u0648\u0627\u062D\u062F\u0629. \u0646\u062D\u062A\u0627\u062C \u0642\u0646\u0627\u0629 \u062B\u0627\u0646\u064A\u0629 \u0645\u062F\u0631\u0648\u0633\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064A\u062A\u0648\u0642\u0641 \u0627\u0644\u0646\u0645\u0648."
    },
    book: "\u0627\u062D\u062C\u0632 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0645\u0639 \u0625\u062C\u0627\u0628\u0627\u062A\u0643",
    restart: "\u0623\u0639\u062F \u0627\u0644\u062A\u062F\u0642\u064A\u0642"
  },
  ninety: {
    index: "06",
    eyebrow: "\u0623\u0648\u0644 90 \u064A\u0648\u0645\u0627\u064B \u0645\u0639\u0646\u0627",
    title: "\u0644\u0627 \u063A\u0645\u0648\u0636. \u0647\u0630\u0627 \u0645\u0627 \u064A\u062D\u062F\u062B \u0623\u0633\u0628\u0648\u0639\u0627\u064B \u0628\u0623\u0633\u0628\u0648\u0639.",
    steps: [
      { w: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20661\u20132\u2069", t: "\u062A\u062F\u0642\u064A\u0642 \u0648\u062A\u0634\u062E\u064A\u0635", d: "\u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D\u060C \u0641\u062D\u0635 \u0627\u0644\u0642\u0645\u0639 \u0648\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A\u060C \u0648\u062A\u062D\u062F\u064A\u062F \u062E\u0637 \u0627\u0644\u0623\u0633\u0627\u0633." },
      { w: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20663\u20134\u2069", t: "\u0627\u0644\u062E\u0637\u0629 \u0648\u0627\u0644\u0639\u0631\u0636", d: "\u0639\u0631\u0636 \u0627\u0644\u0642\u064A\u0645\u0629\u060C \u0627\u0644\u0642\u0646\u0648\u0627\u062A\u060C \u0648\u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0644\u0643\u0644 \u0634\u0647\u0631." },
      { w: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20665\u20138\u2069", t: "\u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0627\u0644\u0625\u0637\u0644\u0627\u0642", d: "\u0627\u0644\u0645\u062D\u062A\u0648\u0649\u060C \u0627\u0644\u062D\u0645\u0644\u0627\u062A\u060C \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0647\u0628\u0648\u0637\u060C \u0648\u0646\u0638\u0627\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628." },
      { w: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u20669\u201312\u2069", t: "\u0627\u0644\u062A\u062D\u0633\u064A\u0646 \u0648\u0627\u0644\u062A\u0648\u0633\u064A\u0639", d: "\u0646\u0636\u0627\u0639\u0641 \u0645\u0627 \u064A\u0639\u0645\u0644\u060C \u0646\u0648\u0642\u0641 \u0645\u0627 \u0644\u0627 \u064A\u0639\u0645\u0644\u060C \u0648\u0644\u0648\u062D\u0629 \u0623\u0631\u0642\u0627\u0645 \u0623\u0633\u0628\u0648\u0639\u064A\u0629." }
    ],
    note: "[\u0627\u0644\u062C\u062F\u0648\u0644 \u0645\u0642\u062A\u0631\u062D \u2014 \u064A\u0624\u0643\u062F\u0647 \u0641\u0631\u064A\u0642 ClearUp]"
  },
  founder: {
    index: "07",
    eyebrow: "\u0645\u0646 \u0646\u062D\u0646",
    name: "\u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645",
    role: "\u0627\u0644\u0645\u0624\u0633\u0633 \xB7 Head of Growth",
    quote: "[\u062C\u0645\u0644\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645 \u0639\u0646 \u0641\u0644\u0633\u0641\u0629 \xAB\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637\xBB]",
    body: "\u0645\u062F\u0631\u0651\u0628 Growth Marketing\u060C \u0648\u064A\u0639\u0645\u0644 \u0645\u0639 \u0631\u0648\u0627\u062F \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0648\u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0628\u0646\u0627\u0621 \u0623\u0646\u0638\u0645\u0629 \u0646\u0645\u0648 \u0628\u062F\u0644 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0641\u0631\u0642\u0629. \u0641\u0631\u064A\u0642 ClearUp \u064A\u0639\u0645\u0644 \u0645\u0646 \u063A\u0632\u0629 \u0645\u0639 \u0634\u0631\u0643\u0627\u062A \u062F\u0627\u062E\u0644 \u0641\u0644\u0633\u0637\u064A\u0646 \u0648\u062E\u0627\u0631\u062C\u0647\u0627.",
    team: "\u0627\u0644\u0641\u0631\u064A\u0642",
    members: ["\u064A\u062D\u064A\u0649 \u0623\u0628\u0648 \u0646\u062F\u0649 \xB7 CTO", "\u0639\u0647\u062F \u0639\u064A\u062F \xB7 CIO", "\u062D\u0627\u0632\u0645 \u0647\u0646\u062F\u0627\u0648\u064A \xB7 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0648\u0627\u0644\u0646\u0645\u0648 \u0627\u0644\u0631\u0642\u0645\u064A", "\u0645\u062C\u062F \u0623\u0628\u0648 \u0633\u0643\u0631\u0627\u0646 \xB7 \u0627\u0644\u0625\u0628\u062F\u0627\u0639", "\u0644\u064A\u0646\u0627 \u0627\u0644\u0634\u0631\u0641\u0627 \xB7 \u0627\u0644\u062A\u0633\u0648\u064A\u0642", "\u0631\u0648\u0627\u0621 \u0623\u0628\u0648 \u0627\u0644\u0639\u0648\u0631 \xB7 \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0646\u062A\u062C", "\u062F\u0627\u0646\u0627 \u0639\u064A\u062F \xB7 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", "\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0623\u0628\u0648 \u0648\u0631\u062F\u0629 \xB7 \u0645\u0637\u0648\u0651\u0631"],
    teamNote: "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0645\u0646 \u0635\u0641\u062D\u0629 \xAB\u0645\u0646 \u0646\u062D\u0646\xBB \u0641\u064A \u0645\u0648\u0642\u0639\u0647\u0645 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 [\u0635\u0648\u0631 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0641\u0631\u064A\u0642]",
    ig: "\u062D\u0633\u0627\u0628\u0647 \u0627\u0644\u0645\u0648\u062B\u0651\u0642 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645"
  },
  stories: {
    index: "08",
    eyebrow: "\u0628\u0643\u0644\u0645\u0627\u062A\u0647\u0645",
    title: "\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u064A\u062A\u0643\u0644\u0645\u0648\u0646\u060C \u0644\u0627 \u0646\u062D\u0646.",
    items: [
      { name: "\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u062C\u0645\u0627\u0644\u064A", role: "\u0627\u0644\u0631\u0626\u064A\u0633 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A \xB7 \u0645\u0633\u0627\u062D\u0627\u062A", file: "story-masahat" },
      { name: "\u0646\u0647\u0649 \u0623\u0628\u0648", role: "\u0627\u0644\u0645\u0624\u0633\u0633\u0629 \xB7 \u062B\u0648\u0628 \u0648\u0637\u0631\u062D\u0629", file: "story-tobtarha" },
      { name: "\u0627\u0644\u0646\u0648\u0646 \u0644\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A\u0629", role: "\u0642\u0635\u0629 \u0646\u062C\u0627\u062D \xB7 \u0627\u0644\u0639\u0627\u0626\u062F 8 \u0623\u0636\u0639\u0627\u0641", file: "story-alnoon" },
      { name: "\u0625\u0639\u0645\u0627\u0631 \u0643\u0644\u064A\u0646", role: "\u0625\u0639\u0644\u0627\u0646 \u0645\u0646 \u0625\u0646\u062A\u0627\u062C\u0646\u0627", file: "story-emmar" }
    ],
    quote: "[\u0627\u0642\u062A\u0628\u0627\u0633 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648]",
    tap: "\u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u0634\u063A\u064A\u0644",
    featured: "\u0642\u0635\u0629 \u0645\u0645\u064A\u0651\u0632\u0629",
    watch: "\u0634\u0627\u0647\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648",
    close: "\u0625\u063A\u0644\u0627\u0642",
    onIg: "\u0627\u0641\u062A\u062D \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645"
  },
  faq: {
    index: "09",
    eyebrow: "\u0623\u0633\u0626\u0644\u0629",
    title: "\u0642\u0628\u0644 \u0623\u0646 \u062A\u062D\u062C\u0632",
    items: [
      { q: "\u0643\u0645 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0643\u0645 \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u061F", a: "[\u0646\u0637\u0627\u0642 \u0623\u0633\u0639\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A \u064A\u062D\u062F\u062F\u0647 ClearUp]\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0628\u0639\u062F \u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D \u0644\u0623\u0646 \u0643\u0644 \u0646\u0638\u0627\u0645 \u064A\u064F\u0628\u0646\u0649 \u062D\u0633\u0628 \u0627\u0644\u0634\u0631\u0643\u0629." },
      { q: "\u0645\u0627 \u0623\u0642\u0644 \u0645\u062F\u0629 \u0644\u0644\u062A\u0639\u0627\u0642\u062F\u061F", a: "[\u0623\u0642\u0644 \u0645\u062F\u0629 \u064A\u062D\u062F\u062F\u0647\u0627 ClearUp]. \u0646\u0642\u062A\u0631\u062D 90 \u064A\u0648\u0645\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0644\u0623\u0646 \u0627\u0644\u0646\u0638\u0627\u0645 \u064A\u062D\u062A\u0627\u062C \u0648\u0642\u062A\u0627\u064B \u0644\u064A\u062A\u0631\u0627\u0643\u0645." },
      { q: "\u0647\u0644 \u062A\u0639\u0645\u0644\u0648\u0646 \u0645\u0639 \u0634\u0631\u0643\u0627\u062A \u062E\u0627\u0631\u062C \u0641\u0644\u0633\u0637\u064A\u0646\u061F", a: "\u0646\u0639\u0645. [\u0627\u0644\u062F\u0648\u0644/\u0627\u0644\u0623\u0633\u0648\u0627\u0642 \u0627\u0644\u062A\u064A \u064A\u0639\u0645\u0644\u0648\u0646 \u0641\u064A\u0647\u0627 \u0641\u0639\u0644\u0627\u064B]." },
      { q: "\u0647\u0644 \u062A\u0636\u0645\u0646\u0648\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C\u061F", a: "\u0646\u062A\u0641\u0642 \u0639\u0644\u0649 \u0623\u0647\u062F\u0627\u0641 \u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0625\u0630\u0627 \u0644\u0645 \u0646\u062D\u0642\u0642\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0645\u062A\u0641\u0642 \u0639\u0644\u064A\u0647\u0627\u060C \u0646\u0643\u0645\u0644 \u0627\u0644\u0639\u0645\u0644 \u0645\u062C\u0627\u0646\u0627\u064B \u0623\u0648 \u0646\u0639\u064A\u062F \u0627\u0644\u0631\u0633\u0648\u0645 \u062D\u0633\u0628 \u0627\u0644\u0627\u062A\u0641\u0627\u0642\u064A\u0629." },
      { q: "\u0645\u0627\u0630\u0627 \u062A\u062D\u062A\u0627\u062C\u0648\u0646 \u0645\u0646\u064A\u061F", a: "\u0633\u0627\u0639\u0629 \u0623\u0633\u0628\u0648\u0639\u064A\u0627\u064B \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629\u060C \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645\u060C \u0648\u0642\u0631\u0627\u0631 \u0633\u0631\u064A\u0639 \u0639\u0646\u062F\u0645\u0627 \u0646\u062D\u062A\u0627\u062C\u0647." }
    ]
  },
  final: {
    title: ["\u062C\u0627\u0647\u0632 \u062A\u063A\u064A\u0651\u0631", "\u0637\u0631\u064A\u0642\u0629 \u0634\u063A\u0644\u0643\u061F"],
    yes: "\u0646\u0639\u0645\u060C \u062C\u0627\u0647\u0632",
    notYet: "\u0644\u064A\u0633 \u0628\u0639\u062F",
    notYetMsg: "\u0644\u0627 \u0645\u0634\u0643\u0644\u0629. \u062A\u0627\u0628\u0639 \u0645\u062D\u062A\u0648\u0627\u0646\u0627 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645\u060C \u0648\u0646\u062D\u0646 \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u062A\u0643\u0648\u0646 \u062C\u0627\u0647\u0632\u0627\u064B.",
    fields: { name: "\u0627\u0644\u0627\u0633\u0645", company: "\u0627\u0644\u0634\u0631\u0643\u0629", phone: "\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628", email: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644", message: "\u0631\u0633\u0627\u0644\u062A\u0643" },
    submit: "\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D",
    promise: "\u0646\u0631\u062F \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629 [\u0648\u0639\u062F \u064A\u0624\u0643\u062F\u0647 ClearUp]",
    whatsapp: "\u0623\u0648 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
    sending: "\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026",
    success: "\u0648\u0635\u0644 \u0637\u0644\u0628\u0643\u060C \u0631\u062D \u0646\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0642\u0631\u064A\u0628\u0627\u064B",
    error: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u062A\u0643 \u0627\u0644\u0622\u0646. \u0631\u0627\u0633\u0644\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0633\u0646\u0631\u062F \u0639\u0644\u064A\u0643.",
    errorWhatsapp: "\u0623\u0631\u0633\u0644\u0647\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628"
  },
  footer: {
    line: "\u0644\u0627 \u0646\u0634\u063A\u0651\u0644 \u062D\u0645\u0644\u0627\u062A \u0641\u0642\u0637. \u0646\u0628\u0646\u064A \u0625\u064A\u0631\u0627\u062F\u0627\u062A \u064A\u0645\u0643\u0646 \u062A\u0648\u0642\u0651\u0639\u0647\u0627.",
    city: "\u063A\u0632\u0629\u060C \u0641\u0644\u0633\u0637\u064A\u0646",
    email: "info@clearupagency.com",
    rights: "\xA9 2026 ClearUp",
    concept: "\u0646\u0645\u0648\u0630\u062C \u062A\u0635\u0645\u064A\u0645 \u0623\u0639\u062F\u0651\u0647 \u0645\u062D\u0645\u062F \u0644\u0640 ClearUp"
  },
  stats: [
    { v: "100+", l: "\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629", src: "site" },
    { v: "28", l: "\u062F\u0648\u0644\u0629", src: "site" },
    { v: "$4.7M+", l: "\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0644\u0644\u0639\u0645\u0644\u0627\u0621", src: "site" }
  ]
};
var ar_default = ar;

// src/content/en.ts
var en = {
  lang: "en",
  dir: "ltr",
  meta: {
    title: "ClearUp \u2014 For Courageous CEOs Only",
    description: "Clear Up is an innovative marketing and business development company. We help SMEs and development organizations turn ideas and funding into real, measurable growth."
  },
  nav: {
    links: [
      { href: "#system", label: "System" },
      { href: "#results", label: "Results" },
      { href: "#services", label: "Services" },
      { href: "#founder", label: "About" },
      { href: "#faq", label: "FAQ" }
    ],
    cta: "Book a clarity call",
    ctaShort: "Book a call",
    switchLabel: "\u0639\u0631\u0628\u064A",
    switchHref: "/ar/"
  },
  concept: "Design concept \u2014 not the final site",
  hero: {
    kicker: "For Courageous CEOs Only",
    title: ["We don\u2019t sell designs.", "We build profit systems."],
    strike: "designs",
    from: "Chaos",
    to: "Clarity",
    axis: "Your growth",
    system: "The Clear Up System\u2122",
    lead: "We turn an SME\u2019s marketing budget into one clear, measurable growth system \u2014 from strategy all the way to the numbers dashboard.",
    cta: "Book a clarity call",
    whatsapp: "Chat on WhatsApp",
    note: "30-minute call \xB7 no commitment",
    chaos: ["Posts with no plan", "Random ads", "No clear number", "Followers, no sales", "Budget that evaporates", "Starting from zero every month"],
    clarityTag: "Clear Up = from chaos to clarity",
    replay: "Tap the mark to watch the chaos sort itself again",
    clip: { name: "Islam Al-Jamali", role: "CEO \xB7 Masahat", play: "Watch his take" },
    scroll: "Scroll"
  },
  clients: {
    label: "Companies that trusted us",
    names: ["Masahat", "Tob & Tarha", "Emmar Clean", "Al Noon Digital", "Afrodita", "Twety"],
    note: "[Original logos, with client permission]"
  },
  pain: {
    index: "01",
    eyebrow: "The problem",
    title: "Spending on ads, not seeing profit?",
    items: [
      { k: "Activity, no direction", t: "You post every day and messages come and go. Nobody knows which post brought which customer." },
      { k: "A budget with no memory", t: "Every campaign starts from zero, every month is a new experiment. Nothing compounds." },
      { k: "Decisions, no numbers", t: "The monthly report is full of views and likes, and empty of the one thing that matters: profit." }
    ],
    turn: "The problem isn\u2019t the design. The problem is there\u2019s no system."
  },
  system: {
    index: "02",
    eyebrow: "The Clear Up System\u2122",
    title: "One system, six stages, one direction: up.",
    lead: "We don\u2019t sell disconnected services. We install one connected machine that turns traffic into buyers \u2014 and keeps every number so next month is better.",
    hint: "Scroll, or tap any stage",
    stages: [
      { n: "01", name: "Clarity", en: "Clarity", what: "We sit with the CEO and audit the current numbers, funnel and offers. One clear diagnosis comes out: where the money leaks.", out: ["Funnel audit", "Baseline numbers", "Top 3 leaks"], proof: "Every partnership starts with a baseline audit", proofSrc: "site" },
      { n: "02", name: "Strategy", en: "Strategy", what: "We define the market, the unique offer and the channels that deserve budget, and write a 90-day plan with numeric goals.", out: ["Unique value proposition", "Channel selection", "90-day plan"], proof: "[A real client result]", proofSrc: "ph" },
      { n: "03", name: "Content", en: "Content", what: "Content and reels in your brand\u2019s voice, built to answer the buyer\u2019s questions \u2014 not just to collect likes.", out: ["Monthly content system", "Reels", "Visual identity"], proof: "[A real client number]", proofSrc: "ph" },
      { n: "04", name: "Paid", en: "Paid", what: "Paid ads on the major platforms, wired to landing pages that convert, optimised weekly on cost per customer.", out: ["Paid campaigns", "Landing pages", "A/B tests"], proof: "Al Noon Digital: 8\xD7 ROI in 60 days", proofSrc: "ig" },
      { n: "05", name: "Community", en: "Community", what: "WhatsApp, SMS, email and automated follow-up: whoever asked once isn\u2019t lost, and whoever bought comes back.", out: ["WhatsApp community", "Automated follow-ups", "Loyalty programs"], proof: "[A real client number]", proofSrc: "ph" },
      { n: "06", name: "Data", en: "Data", what: "A live dashboard that ties marketing to sales. Every dollar has a source, every decision has a number.", out: ["Custom dashboard", "Weekly report", "Monthly review with leadership"], proof: "[A real dashboard, with permission]", proofSrc: "ph" }
    ],
    resultLabel: "Proof",
    deliverLabel: "You get"
  },
  results: {
    index: "03",
    eyebrow: "Results",
    title: "Proof before claims.",
    lead: "Every number here is tied to a client name and a time period. Where we don\u2019t have it yet, we left it visibly blank.",
    srcSite: "From ClearUp\u2019s current site \u2014 needs confirming",
    srcIg: "From a ClearUp Instagram post",
    ph: "Placeholder \u2014 real client number",
    cases: [
      {
        client: "Al Noon Digital Solutions",
        sector: "Integrated digital solutions",
        period: "60 days",
        problem: "A marketing team without a system, and paid ads not paying back.",
        built: ["Developed and mentored the marketing team", "Built the marketing system", "Optimised ads through sprints"],
        metrics: [{ v: "8\xD7", l: "growth in ROI", src: "ig" }, { v: "60", l: "days", src: "ig" }, { v: "[?]", l: "Cost per customer before/after", src: "ph" }],
        video: "story-alnoon"
      },
      {
        client: "[Client name]",
        sector: "Instagram store",
        period: "6 months",
        problem: "From zero Instagram sales to a main sales channel.",
        built: ["Content & reels", "Paid ads", "Messaging system"],
        metrics: [{ v: "$360K", l: "revenue from Instagram", src: "site" }, { v: "2000+", l: "inquiries / month", src: "site" }, { v: "2M+", l: "monthly reach", src: "site" }],
        video: null
      },
      {
        client: "Masahat",
        sector: "Training & entrepreneurship",
        period: "[Period]",
        problem: "[The problem in one sentence, from the client]",
        built: ["[What we built]", "[What we built]"],
        metrics: [{ v: "[?]", l: "Before", src: "ph" }, { v: "[?]", l: "After", src: "ph" }],
        video: "story-masahat"
      }
    ],
    more: "See the full story",
    want: "Want a result like this?"
  },
  services: {
    index: "04",
    eyebrow: "Services",
    title: "Four groups. Each one next to its proof.",
    groups: [
      { k: "Strategy & Data", en: "Strategy & Data", items: ["Full marketing strategy", "Market & competitor analysis", "Custom dashboards", "Weekly reports"], proof: "Proof: Al Noon 8\xD7" },
      { k: "Content & Brand", en: "Content & Brand", items: ["Monthly content system", "Reels & video", "Visual identity & branding", "Creative ads"], proof: "Proof: Emmar Clean ad" },
      { k: "Paid & Conversion", en: "Paid & Conversion", items: ["Paid media", "Landing pages", "SEO", "Sales funnel"], proof: "Proof: [case study]" },
      { k: "Retention & Automation", en: "Retention & Automation", items: ["WhatsApp community", "SMS & email", "Follow-up automation", "Customer lifetime value"], proof: "Proof: [case study]" }
    ]
  },
  audit: {
    index: "05",
    eyebrow: "Clarity audit \xB7 2 minutes",
    title: "Where is your company leaking money?",
    lead: "Five quick questions. You get your biggest weak spot, and your answers come with you to the call.",
    qs: [
      { q: "What does your company do?", a: ["Store / retail", "Services", "Education & training", "Something else"] },
      { q: "Monthly marketing spend?", a: ["Under $500", "$500\u20132,000", "$2,000\u201310,000", "More"] },
      { q: "Where do most customers come from?", a: ["Instagram", "Paid ads", "Referrals", "Not sure"] },
      { q: "Do you know your cost per customer?", a: ["Yes, exactly", "Roughly", "No"] },
      { q: "What happens to people who ask but don\u2019t buy?", a: ["We follow up systematically", "Sometimes", "They\u2019re lost"] }
    ],
    next: "Next",
    result: "Your biggest leak:",
    leaks: {
      data: "No numbers are driving decisions. Start with Clarity and a dashboard before raising the budget.",
      follow: "Interested buyers are lost after the first message. A WhatsApp follow-up system would bring many of them back.",
      channel: "You rely on one channel. You need a second, deliberate one before growth stalls."
    },
    book: "Book the call with your answers",
    restart: "Restart audit"
  },
  ninety: {
    index: "06",
    eyebrow: "Your first 90 days",
    title: "No mystery. Here\u2019s what happens, week by week.",
    steps: [
      { w: "Weeks 1\u20132", t: "Audit & diagnosis", d: "The clarity call, funnel and account audit, and the baseline." },
      { w: "Weeks 3\u20134", t: "Plan & offer", d: "Value proposition, channels, and numeric goals per month." },
      { w: "Weeks 5\u20138", t: "Build & launch", d: "Content, campaigns, landing pages and the WhatsApp system." },
      { w: "Weeks 9\u201312", t: "Optimise & scale", d: "Double what works, cut what doesn\u2019t, weekly dashboard." }
    ],
    note: "[Proposed timeline \u2014 to be confirmed by ClearUp]"
  },
  founder: {
    index: "07",
    eyebrow: "About",
    name: "Abd Al Menem",
    role: "Founder \xB7 Head of Growth",
    quote: "[A real line from Abd Al Menem on the \u201CFor Courageous CEOs Only\u201D philosophy]",
    body: "A growth-marketing coach who works with Palestinian founders and companies to build growth systems instead of one-off campaigns. The ClearUp team works from Gaza with companies inside Palestine and beyond.",
    team: "Team",
    members: ["Yahya Abunada \xB7 CTO", "Ahed Eid \xB7 CIO", "Hazem Hendawi \xB7 Analysis & digital growth", "Majd Abu Sakran \xB7 Creative", "Lina Alshurafa \xB7 Marketing", "Rewaa Abo Alawar \xB7 Product design", "Dana Eid \xB7 Community", "Abedalrahman Abuwarda \xB7 Developer"],
    teamNote: "Names from the About page of their current site \xB7 [real team photos]",
    ig: "His verified Instagram"
  },
  stories: {
    index: "08",
    eyebrow: "In their words",
    title: "Clients talk. We don\u2019t.",
    items: [
      { name: "Islam Al-Jamali", role: "CEO \xB7 Masahat", file: "story-masahat" },
      { name: "Noha Abo", role: "Founder \xB7 Tob & Tarha", file: "story-tobtarha" },
      { name: "Al Noon Digital", role: "Success story \xB7 8\xD7 ROI", file: "story-alnoon" },
      { name: "Emmar Clean", role: "An ad we produced", file: "story-emmar" }
    ],
    quote: "[A real quote from the video]",
    tap: "Tap to play",
    featured: "Featured story",
    watch: "Watch the video",
    close: "Close",
    onIg: "Open on Instagram"
  },
  faq: {
    index: "09",
    eyebrow: "FAQ",
    title: "Before you book",
    items: [
      { q: "Roughly what does it cost?", a: "[An approximate price range set by ClearUp]; the final price comes after the clarity call, because every system is built for the company." },
      { q: "What\u2019s the minimum engagement?", a: "[Minimum set by ClearUp]. We suggest at least 90 days, because a system needs time to compound." },
      { q: "Do you work outside Palestine?", a: "Yes. [The countries/markets they actually serve]." },
      { q: "Do you guarantee results?", a: "We agree numeric targets up front. If we miss them in the agreed time, we keep working for free or refund fees per the agreement." },
      { q: "What do you need from me?", a: "An hour a week from leadership, access to accounts and numbers, and quick decisions when we need them." }
    ]
  },
  final: {
    title: ["Ready to change", "how you work?"],
    yes: "Yes, ready",
    notYet: "Not yet",
    notYetMsg: "No problem. Follow our content on Instagram \u2014 we\u2019re here when you\u2019re ready.",
    fields: { name: "Name", company: "Company", phone: "WhatsApp number", email: "Email", message: "Your message" },
    submit: "Book a clarity call",
    promise: "We reply within 24 hours [promise to be confirmed by ClearUp]",
    whatsapp: "Or straight on WhatsApp",
    sending: "Sending\u2026",
    success: "Got it \u2014 we\u2019ll be in touch soon.",
    error: "We couldn\u2019t send your message right now. Message us on WhatsApp instead and we\u2019ll reply.",
    errorWhatsapp: "Send it on WhatsApp"
  },
  footer: {
    line: "We don\u2019t just run campaigns. We engineer predictable revenue.",
    city: "Gaza, Palestine",
    email: "info@clearupagency.com",
    rights: "\xA9 2026 ClearUp",
    concept: "Design concept prepared by Mohamed for ClearUp"
  },
  stats: [
    { v: "100+", l: "brands", src: "site" },
    { v: "28", l: "countries", src: "site" },
    { v: "$4.7M+", l: "client revenue", src: "site" }
  ]
};
var en_default = en;

// src/content/index.ts
var dicts = { ar: ar_default, en: en_default };
var VIDEO_MODE = process.env.NEXT_PUBLIC_VIDEO_MODE === "instagram" ? "instagram" : "local";

// src/lib/fonts.ts
var PRESETS = {
  thmanyah: { label: "\u062B\u0645\u0627\u0646\u064A\u0629 \u2014 Thmanyah Sans", family: "'Thmanyah Sans'", script: "both", local: true },
  "ibm-plex-sans-arabic": { label: "IBM Plex Sans Arabic", family: "'IBM Plex Sans Arabic'", google: "IBM Plex Sans Arabic:400;500;700", script: "ar" },
  alexandria: { label: "Alexandria (\u062E\u0637 \u0645\u0648\u0642\u0639\u0647\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)", family: "'Alexandria'", google: "Alexandria:400;500;700;800;900", script: "both" },
  "readex-pro": { label: "Readex Pro", family: "'Readex Pro'", google: "Readex Pro:400;500;700", script: "both" },
  tajawal: { label: "Tajawal", family: "'Tajawal'", google: "Tajawal:400;500;700;800;900", script: "ar" },
  cairo: { label: "Cairo", family: "'Cairo'", google: "Cairo:400;500;700;800;900", script: "both" },
  rubik: { label: "Rubik", family: "'Rubik'", google: "Rubik:400;500;700;800;900", script: "both" },
  "noto-kufi-arabic": { label: "Noto Kufi Arabic", family: "'Noto Kufi Arabic'", google: "Noto Kufi Arabic:400;500;700;800;900", script: "ar" },
  "inter-tight": { label: "Inter Tight", family: "'Inter Tight'", google: "Inter Tight:400;500;600;700;800;900", script: "en" },
  "plus-jakarta-sans": { label: "Plus Jakarta Sans", family: "'Plus Jakarta Sans'", google: "Plus Jakarta Sans:400;500;600;700;800", script: "en" },
  manrope: { label: "Manrope", family: "'Manrope'", google: "Manrope:400;500;600;700;800", script: "en" },
  "bricolage-grotesque": { label: "Bricolage Grotesque", family: "'Bricolage Grotesque'", google: "Bricolage Grotesque:400;500;600;700;800", script: "en" },
  "schibsted-grotesk": { label: "Schibsted Grotesk", family: "'Schibsted Grotesk'", google: "Schibsted Grotesk:400;500;600;700;800;900", script: "en" },
  onest: { label: "Onest", family: "'Onest'", google: "Onest:400;500;600;700;800;900", script: "en" },
  "dm-sans": { label: "DM Sans", family: "'DM Sans'", google: "DM Sans:400;500;600;700;800;900", script: "en" },
  "space-grotesk": { label: "Space Grotesk", family: "'Space Grotesk'", google: "Space Grotesk:400;500;600;700", script: "en" }
};
var DEFAULT_AR = { kind: "preset", id: "thmanyah" };
var DEFAULT_EN = { kind: "preset", id: "manrope" };
var FAMILY_RE = /^[A-Za-z0-9][A-Za-z0-9 \-]{0,60}$/;
var clampWeights = (ws) => [...new Set(ws.filter((w) => Number.isInteger(w) && w >= 100 && w <= 1e3 && w % 100 === 0))].sort((a, b) => a - b);
function asFontChoice(v, fallback) {
  if (typeof v === "string" && PRESETS[v]) return { kind: "preset", id: v };
  if (!v || typeof v !== "object") return fallback;
  const o = v;
  if (o.kind === "preset" && typeof o.id === "string" && PRESETS[o.id]) return { kind: "preset", id: o.id };
  if (o.kind === "google" && typeof o.family === "string" && FAMILY_RE.test(o.family)) {
    const ws = clampWeights(Array.isArray(o.weights) ? o.weights.map(Number) : []);
    return { kind: "google", family: o.family, weights: ws.length ? ws : [400, 700] };
  }
  if (o.kind === "file" && typeof o.url === "string" && /^https:\/\/res\.cloudinary\.com\/|^\/media-db\//.test(o.url)) {
    const family = typeof o.family === "string" && FAMILY_RE.test(o.family) ? o.family : "Custom Font";
    return { kind: "file", family, url: o.url };
  }
  return fallback;
}

// src/lib/theme.ts
function asMotion(v) {
  const o = v && typeof v === "object" ? v : {};
  const num = (x, d, lo, hi) => typeof x === "number" && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d;
  return {
    enabled: o.enabled !== false,
    heroSpeed: num(o.heroSpeed, 1, 0.25, 3),
    parallax: num(o.parallax, 100, 0, 200),
    reveal: o.reveal !== false
  };
}

// src/content/chatbot.ts
var s = (ar2, en2) => ({ _type: "localeString", ar: ar2, en: en2 });
var t = (ar2, en2) => ({ _type: "localeText", ar: ar2, en: en2 });
var qa = (id, q, keys, a, link) => ({
  _key: "qa-" + id,
  _type: "qa",
  q,
  keys,
  a,
  ...link ? { linkLabel: link.label, link: link.href } : {}
});
var BOOK = { label: s("\u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D", "Book a clarity call"), href: "#book" };
var WA = { label: s("\u062A\u062D\u062F\u062B \u0645\u0639\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628", "Chat on WhatsApp"), href: "#whatsapp" };
var FAQ = [
  // Nov 8, 2026: every answer from ClearUp's own content file (Munim) — nothing the file doesn't say.
  qa(
    "what",
    s("\u0645\u0627\u0630\u0627 \u062A\u0642\u062F\u0651\u0645 \u0643\u0644\u064A\u0631 \u0623\u0628\u061F", "What does Clear Up do?"),
    t("\u0645\u064A\u0646 \u0627\u0646\u062A\u0648\n\u0634\u0648 \u0628\u062A\u0639\u0645\u0644\u0648\u0627\n\u0634\u0648 \u0634\u063A\u0644\u0643\u0645\n\u0627\u064A\u0634 \u062A\u0633\u0648\u0648\u0646\n\u0639\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\n\u0645\u0646 \u0623\u0646\u062A\u0645\nclearup\n\u0643\u0644\u064A\u0631 \u0627\u0628", "who are you\nwhat do you do\nabout clearup\nwhat is clearup\nyour company"),
    t(
      "\u0643\u0644\u064A\u0631 \u0623\u0628 \u0634\u0631\u0643\u0629 \u0627\u0628\u062A\u0643\u0627\u0631 \u0648\u062A\u062D\u0648\u0644 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0645\u0646 \u063A\u0632\u0629. \u0646\u0628\u0646\u064A \u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0623\u0646\u0638\u0645\u0629 \u0627\u0628\u062A\u0643\u0627\u0631 \u0648\u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062A\u0635\u0646\u0639 \u0646\u0645\u0648\u0627\u064B \u0645\u0633\u062A\u062F\u0627\u0645\u0627\u064B\u060C \u0648\u0646\u0633\u0627\u0639\u062F \u0642\u0627\u062F\u062A\u0647\u0627 \u0639\u0644\u0649 \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0625\u0644\u0649 \u0646\u0645\u0648 \u062D\u0642\u064A\u0642\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u0642\u064A\u0627\u0633: \u0646\u062E\u062A\u0628\u0631 \u0627\u0644\u0637\u0644\u0628 \u0641\u064A \u0627\u0644\u0633\u0648\u0642 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621\u060C \u0646\u0637\u0644\u0642 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0646\u0637\u0648\u0651\u0631\u0647\u0627\u060C \u0648\u0646\u0628\u0646\u064A \u062F\u0627\u062E\u0644 \u0641\u0631\u0642\u0647\u0645 \u0627\u0644\u0642\u062F\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631 \u062D\u062A\u0649 \u064A\u0633\u062A\u0645\u0631 \u0627\u0644\u0646\u0645\u0648 \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0639\u0645\u0644\u0646\u0627.",
      "Clear Up is an innovation and AI transformation company from Gaza. We build innovation and AI systems that create sustainable growth for organizations, and help their leaders turn ideas and funding into real, measurable growth: we test market demand before building, launch and improve products and services, and build innovation capability inside your team so growth continues after we leave."
    )
  ),
  qa(
    "services",
    s("\u0645\u0627 \u0647\u064A \u062E\u062F\u0645\u0627\u062A\u0643\u0645\u061F", "What services do you offer?"),
    t("\u0634\u0648 \u062E\u062F\u0645\u0627\u062A\u0643\u0645\n\u0634\u0648 \u0628\u062A\u0642\u062F\u0645\u0648\u0627\n\u0627\u0644\u062E\u062F\u0645\u0627\u062A\n\u0627\u064A\u0634 \u062A\u0642\u062F\u0645\u0648\u0646\n\u062E\u062F\u0645\u0627\u062A \u062A\u0633\u0648\u064A\u0642\n\u062A\u0633\u0648\u064A\u0642\n\u062A\u062F\u0631\u064A\u0628\n\u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A\n\u0627\u0628\u062A\u0643\u0627\u0631\n\u062A\u062D\u0644\u064A\u0644", "services\nwhat do you offer\nwhat can you do\nmarketing\ntraining\nai\ninnovation\nanalysis"),
    t(
      "\u062E\u0645\u0633 \u062E\u062F\u0645\u0627\u062A: \u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631 \u0648\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0623\u0639\u0645\u0627\u0644\u060C \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631\u064A\u060C \u0627\u0644\u062A\u062D\u0648\u0644 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u0627\u0644\u062D\u0648\u0643\u0645\u0629\u060C \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0648\u0628\u0646\u0627\u0621 \u0627\u0644\u0642\u062F\u0631\u0627\u062A\u060C \u0648\u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A.",
      "Five services: innovation & business development, innovative marketing, AI transformation & governance, training & capacity building, and strategic analysis."
    ),
    { label: s("\u0634\u0627\u0647\u062F \u0627\u0644\u062E\u062F\u0645\u0627\u062A", "See the services"), href: "#services" }
  ),
  qa(
    "system",
    s("\u0643\u064A\u0641 \u062A\u0639\u0645\u0644\u0648\u0646\u061F", "How do you work?"),
    t("\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0634\u063A\u0644\n\u0643\u064A\u0641 \u0628\u062A\u0634\u062A\u063A\u0644\u0648\u0627\n\u0627\u0644\u0645\u0631\u0627\u062D\u0644\n\u0627\u0644\u0645\u0646\u0647\u062C\u064A\u0629\n\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0639\u0645\u0644\n\u0643\u064A\u0641 \u062A\u0634\u062A\u063A\u0644\u0648\u0646", "how do you work\nprocess\nmethod\nstages\nyour approach\nmethodology"),
    t(
      "\u0627\u0644\u0645\u0633\u0627\u0631: \u0627\u0644\u0641\u0631\u0635\u0629 \u2190 \u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u2190 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 \u2190 \u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0639\u0645\u0644 \u2190 \u0627\u0644\u0646\u0645\u0648. \u0648\u0645\u0639\u0643: (1) \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D \u0646\u0633\u062A\u0645\u0639 \u0641\u064A\u0647\u0627 \u0644\u062A\u062D\u062F\u064A\u0627\u062A\u0643 \u0648\u0623\u0647\u062F\u0627\u0641\u0643\u060C (2) \u0628\u062D\u062B \u0648\u062A\u0634\u062E\u064A\u0635 \u0645\u062C\u0627\u0646\u064A\u060C (3) \u0646\u0645\u0648\u0630\u062C \u0623\u0648\u0644\u064A (MVP) \u0646\u0639\u0631\u0636\u0647 \u0639\u0644\u064A\u0643 \u0648\u0625\u0646 \u0648\u0627\u0641\u0642\u062A \u0646\u0628\u062F\u0623 \u0627\u0644\u0639\u0645\u0644 \u062A\u062F\u0631\u064A\u062C\u064A\u0627\u064B\u060C (4) \u0633\u0628\u0631\u0646\u062A\u0627\u062A \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u060C (5) \u0627\u0644\u0642\u064A\u0627\u0633 \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0628\u0635\u064A\u063A\u0629 \u064A\u0641\u0647\u0645\u0647\u0627 \u0627\u0644\u0645\u0627\u0646\u062D\u0648\u0646 \u0648\u0627\u0644\u0625\u062F\u0627\u0631\u0629.",
      "The path: Opportunity \u2192 Strategy \u2192 Validation \u2192 Business Model \u2192 Growth. With you: (1) a clarity call where we listen to your challenges and goals, (2) free research & diagnosis, (3) a first version (MVP) we show you \u2014 if you agree, the real work starts step by step, (4) delivery sprints, (5) measuring and reporting in a form donors and management understand."
    ),
    { label: s("\u0643\u064A\u0641 \u0646\u0639\u0645\u0644", "How we work"), href: "#how" }
  ),
  qa(
    "who",
    s("\u0644\u0645\u0646 \u062E\u062F\u0645\u0627\u062A\u0643\u0645\u061F", "Who are your services for?"),
    t("\u0644\u0645\u064A\u0646\n\u0645\u064A\u0646 \u0639\u0645\u0644\u0627\u0626\u0643\u0645\n\u0645\u0646\u0627\u0633\u0628 \u0627\u0644\u064A\n\u0634\u0631\u0643\u0647 \u0635\u063A\u064A\u0631\u0647\n\u0634\u0631\u0643\u0627\u062A \u0635\u063A\u064A\u0631\u0647 \u0648\u0645\u062A\u0648\u0633\u0637\u0647\n\u0645\u0624\u0633\u0633\u0647\n\u0645\u0646\u0638\u0645\u0647\n\u0628\u062A\u0634\u062A\u063A\u0644\u0648\u0627 \u0645\u0639 \u0645\u064A\u0646", "who is it for\nwho are your clients\nsmall business\nsme\nngo\nis it for me\nstartup"),
    t(
      "\u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0646\u0627\u0634\u0626\u0629 \u0648\u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629\u060C \u0648\u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0648\u0627\u0644\u062A\u0646\u0645\u0648\u064A\u0629 \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0625\u0644\u0649 \u0646\u062A\u0627\u0626\u062C \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u064A\u0627\u0633.",
      "Startups, SMEs, and non-profit and development organizations that want to turn funding and ideas into measurable results."
    )
  ),
  qa(
    "start",
    s("\u0643\u064A\u0641 \u0646\u0628\u062F\u0623 \u0645\u0639\u0643\u0645\u061F", "How do we get started?"),
    t("\u0643\u064A\u0641 \u0628\u0646\u0628\u0644\u0634\n\u0643\u064A\u0641 \u0646\u0628\u0644\u0634\n\u0645\u0646 \u0648\u064A\u0646 \u0646\u0628\u062F\u0627\n\u0628\u062F\u064A \u0627\u0628\u0644\u0634\n\u0643\u064A\u0641 \u0627\u0628\u062F\u0623\n\u0643\u064A\u0641 \u0627\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0643\u0645\n\u0628\u062F\u064A \u0627\u0634\u062A\u063A\u0644 \u0645\u0639\u0643\u0645\n\u0627\u0644\u062E\u0637\u0648\u0647 \u0627\u0644\u0627\u0648\u0644\u0649\n\u0627\u062D\u062C\u0632", "how do we start\nget started\nhow to begin\nwork with you\nfirst step\nonboarding\nsign up"),
    t(
      "\u0623\u0648\u0644 \u062E\u0637\u0648\u0629 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D \u0645\u062C\u0627\u0646\u064A\u0629: \u0646\u0633\u062A\u0645\u0639 \u0641\u064A\u0647\u0627 \u0644\u062A\u062D\u062F\u064A\u0643 \u0648\u0623\u0647\u062F\u0627\u0641\u0643\u060C \u062B\u0645 \u0646\u062F\u0631\u0633 \u0645\u0624\u0633\u0633\u062A\u0643 \u0648\u0646\u0642\u062F\u0651\u0645 \u062A\u0634\u062E\u064A\u0635\u0627\u064B \u0645\u062C\u0627\u0646\u064A\u0627\u064B. \u0627\u062D\u062C\u0632\u0647\u0627 \u0645\u0646 \u0627\u0644\u0632\u0631\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",
      "The first step is a free clarity call: we listen to your challenge and goals, then study your organization and give you a free diagnosis. Book it with the button, or message us straight on WhatsApp."
    ),
    BOOK
  ),
  qa(
    "ads",
    s("\u0647\u0644 \u062A\u062F\u064A\u0631\u0648\u0646 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u0633\u0648\u064A\u0642\u061F", "Do you run ads and marketing?"),
    t("\u0627\u0639\u0644\u0627\u0646\u0627\u062A \u0645\u0645\u0648\u0644\u0629\n\u0627\u0639\u0644\u0627\u0646\u0627\u062A\n\u0641\u064A\u0633\u0628\u0648\u0643\n\u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645\n\u0645\u064A\u062A\u0627\n\u062C\u0648\u062C\u0644\n\u062A\u064A\u0643 \u062A\u0648\u0643\n\u062D\u0645\u0644\u0627\u062A\n\u0633\u0648\u0634\u0627\u0644 \u0645\u064A\u062F\u064A\u0627\n\u0641\u064A\u062F\u064A\u0648\n\u0631\u064A\u0644\u0632", "paid ads\nads\nfacebook ads\ninstagram ads\nmeta\ngoogle ads\ntiktok\ncampaigns\nsocial media\nvideo"),
    t(
      "\u0646\u0639\u0645\u060C \u0636\u0645\u0646 \xAB\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631\u064A\xBB: \u0646\u0628\u0646\u064A \u0646\u0638\u0627\u0645\u0627\u064B \u064A\u062C\u0644\u0628 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0628\u0634\u0643\u0644 \u0645\u0633\u062A\u0645\u0631. \u064A\u0634\u0645\u0644 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0629\u060C \u0635\u0646\u0627\u0639\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u0625\u062F\u0627\u0631\u0629 \u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0648\u0627\u0635\u0644\u060C \u0623\u0646\u0638\u0645\u0629 \u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0639\u0645\u0644\u0627\u0621\u060C \u0648\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0637\u0644\u0628 \u0642\u0628\u0644 \u0627\u0644\u0628\u0646\u0627\u0621 (Smoke MVP).",
      "Yes, as part of innovative marketing: we build a system that brings in customers continuously \u2014 paid ads, video production, social media management, lead-generation systems, and testing demand before building (Smoke MVP)."
    ),
    { label: s("\u0634\u0627\u0647\u062F \u0627\u0644\u062E\u062F\u0645\u0627\u062A", "See the services"), href: "#services" }
  ),
  qa(
    "call",
    s("\u0645\u0627 \u0647\u064A \xAB\u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D\xBB\u061F \u0648\u0647\u0644 \u0647\u064A \u0645\u062C\u0627\u0646\u064A\u0629\u061F", "What is the clarity call? Is it free?"),
    t("\u0645\u0643\u0627\u0644\u0645\u0647 \u0627\u0644\u0648\u0636\u0648\u062D\n\u0634\u0648 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0647\n\u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0647 \u0645\u062C\u0627\u0646\u064A\u0647\n\u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0647\n\u0627\u0633\u062A\u0634\u0627\u0631\u0647 \u0645\u062C\u0627\u0646\u064A\u0647\n\u0645\u0648\u0639\u062F\n\u0627\u062C\u062A\u0645\u0627\u0639", "clarity call\nfree call\nconsultation\nfree consultation\nmeeting\nappointment\nbook a call"),
    t(
      "\u0646\u0639\u0645\u060C \u0645\u062C\u0627\u0646\u064A\u0629. \u0646\u0633\u062A\u0645\u0639 \u0641\u064A\u0647\u0627 \u0644\u062A\u062D\u062F\u064A\u0643 \u0648\u0623\u0647\u062F\u0627\u0641\u0643\u060C \u062B\u0645 \u0646\u062F\u0631\u0633 \u0645\u0624\u0633\u0633\u062A\u0643 \u0648\u0646\u0642\u062F\u0651\u0645 \u062A\u0634\u062E\u064A\u0635\u0627\u064B \u0645\u062C\u0627\u0646\u064A\u0627\u064B. \u0644\u0627 \u062A\u062F\u0641\u0639 \u0625\u0644\u0627 \u0628\u0639\u062F \u0623\u0646 \u062A\u0631\u0649 \u0627\u0644\u062D\u0644 \u0648\u062A\u0648\u0627\u0641\u0642 \u0639\u0644\u064A\u0647.",
      "Yes, it\u2019s free. We listen to your challenge and goals, then study your organization and give you a free diagnosis. You only pay once you have seen the solution and agreed to it."
    ),
    BOOK
  ),
  qa(
    "price",
    s("\u0643\u0645 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0643\u0645\u061F", "How much does it cost?"),
    t("\u0642\u062F\u064A\u0634 \u0627\u0644\u0633\u0639\u0631\n\u0642\u062F\u064A\u0634 \u0628\u062A\u0627\u062E\u062F\u0648\u0627\n\u0643\u0645 \u0627\u0644\u0633\u0639\u0631\n\u0628\u0643\u0645\n\u0627\u0644\u0627\u0633\u0639\u0627\u0631\n\u0627\u0644\u062A\u0643\u0644\u0641\u0647\n\u0643\u0645 \u0628\u062A\u0643\u0644\u0641\n\u0627\u062F\u064A\u0634\n\u0627\u0644\u0628\u0627\u0642\u0627\u062A", "price\npricing\ncost\nhow much\nfees\npackages\nquote\nbudget"),
    t(
      "\u0644\u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0631\u0627\u0633\u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628. \u0648\u0646\u0628\u062F\u0623 \u062F\u0627\u0626\u0645\u0627\u064B \u0628\u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D \u0648\u062A\u0634\u062E\u064A\u0635 \u0645\u062C\u0627\u0646\u064A\u060C \u0648\u0644\u0627 \u062A\u062F\u0641\u0639 \u0625\u0644\u0627 \u0628\u0639\u062F \u0623\u0646 \u062A\u0631\u0649 \u0627\u0644\u062D\u0644 \u0648\u062A\u0648\u0627\u0641\u0642 \u0639\u0644\u064A\u0647.",
      "For the price and details, message us on WhatsApp. We always start with a free clarity call and diagnosis, and you only pay once you have seen the solution and agreed to it."
    ),
    WA
  ),
  qa(
    "minimum",
    s("\u0643\u0645 \u0645\u062F\u0629 \u0627\u0644\u062A\u0639\u0627\u0642\u062F\u061F", "How long is an engagement?"),
    t("\u0627\u0642\u0644 \u0645\u062F\u0647\n\u0645\u062F\u0647 \u0627\u0644\u0639\u0642\u062F\n\u0643\u0645 \u0634\u0647\u0631\n\u0639\u0642\u062F\n\u0627\u0644\u0645\u062F\u0647\n\u0643\u0645 \u0628\u064A\u0627\u062E\u062F \u0648\u0642\u062A\n\u0642\u062F\u064A\u0634 \u0628\u064A\u0627\u062E\u062F \u0648\u0642\u062A\n\u0645\u062A\u0649 \u0628\u062A\u0628\u064A\u0646 \u0627\u0644\u0646\u062A\u0627\u064A\u062C\n\u0627\u0645\u062A\u0649 \u0627\u0644\u0646\u062A\u0627\u0626\u062C\n\u0645\u062F\u0647 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C", "minimum engagement\ncontract length\nhow long\nduration\ntimeline\nwhen will i see results\nprogramme length"),
    t("\u0628\u0631\u0646\u0627\u0645\u062C\u0646\u0627 \u0627\u0644\u0623\u0633\u0627\u0633\u064A 90 \u064A\u0648\u0645\u0627\u064B.", "Our core programme is 90 days."),
    BOOK
  ),
  qa(
    "difference",
    s("\u0645\u0627 \u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646\u0643\u0645 \u0648\u0628\u064A\u0646 \u0648\u0643\u0627\u0644\u0629 \u062A\u0633\u0648\u064A\u0642 \u0623\u0648 \u0634\u0631\u0643\u0629 \u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0639\u0627\u062F\u064A\u0629\u061F", "How are you different from a marketing agency or a consultancy?"),
    t("\u0627\u0644\u0641\u0631\u0642\n\u0644\u064A\u0634 \u0627\u0646\u062A\u0648\n\u0634\u0648 \u0628\u0645\u064A\u0632\u0643\u0645\n\u0648\u0643\u0627\u0644\u0647 \u062A\u0633\u0648\u064A\u0642\n\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A", "difference\nwhy you\nagency\nconsultancy\nwhat makes you different"),
    t(
      "\u0644\u0627 \u0646\u0639\u0637\u064A \u0646\u0635\u0627\u0626\u062D \u0648\u0646\u0631\u062D\u0644. \u0646\u062E\u062A\u0628\u0631 \u0642\u0628\u0644 \u0623\u0646 \u0646\u0648\u0633\u0651\u0639\u060C \u0648\u0646\u0642\u064A\u0633 \u0627\u0644\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0644\u0627 \u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A\u060C \u0648\u0646\u0628\u0646\u064A \u062F\u0627\u062E\u0644 \u0641\u0631\u064A\u0642\u0643 \u0627\u0644\u0642\u062F\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u0645\u0631\u0627\u0631 \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0639\u0645\u0644\u0646\u0627.",
      "We don\u2019t give advice and leave. We test before we scale, measure revenue rather than likes, and build the capability inside your team to keep going after we finish."
    )
  ),
  qa(
    "impact",
    s("\u0647\u0644 \u062A\u0642\u062F\u0651\u0645\u0648\u0646 \u062A\u0642\u0627\u0631\u064A\u0631 \u0623\u062B\u0631 \u0644\u0644\u0645\u0627\u0646\u062D\u064A\u0646\u061F", "Do you provide impact reports for donors?"),
    t("\u062A\u0642\u0627\u0631\u064A\u0631\n\u062A\u0642\u0631\u064A\u0631 \u0627\u062B\u0631\n\u0627\u0644\u0645\u0627\u0646\u062D\u064A\u0646\n\u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646\n\u0642\u064A\u0627\u0633 \u0627\u0644\u0627\u062B\u0631", "reports\nimpact report\ndonors\nfunders\nimpact"),
    t(
      "\u0646\u0639\u0645\u060C \u0646\u0642\u064A\u0633 \u0627\u0644\u0623\u062B\u0631 \u0641\u064A \u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u0648\u0646\u062C\u0647\u0651\u0632\u0647 \u0628\u0635\u064A\u063A\u0629 \u0648\u0627\u0636\u062D\u0629 \u062A\u0639\u0631\u0636\u0647\u0627 \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0646\u062D\u064A\u0646 \u0644\u062F\u0639\u0645 \u062C\u0648\u0644\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",
      "Yes. We measure the impact of every project and present it clearly, so you can show it to donors for the next funding round."
    )
  ),
  qa(
    "ai",
    s("\u0641\u0631\u064A\u0642\u0646\u0627 \u0644\u0627 \u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0623\u0628\u062F\u0627\u064B\u060C \u0647\u0644 \u0646\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0628\u062F\u0621\u061F", "Our team never uses AI. Can we still start?"),
    t("\u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A\nai\nchatgpt\n\u0627\u062A\u0645\u062A\u0647\n\u0645\u0627 \u0628\u0646\u0633\u062A\u062E\u062F\u0645", "ai\nartificial intelligence\nautomation\nchatgpt"),
    t(
      "\u0646\u0639\u0645. \u0646\u0628\u062F\u0623 \u0645\u0646 \u062D\u064A\u062B \u0623\u0646\u062A\u0645\u060C \u0628\u062A\u062F\u0631\u064A\u0628 \u0643\u0644 \u0645\u0648\u0638\u0641 \u0639\u0644\u0649 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647 \u0641\u064A \u0639\u0645\u0644\u0647 \u0627\u0644\u064A\u0648\u0645\u064A\u060C \u062B\u0645 \u0646\u0646\u062A\u0642\u0644 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629.",
      "Yes. We start where you are, training every employee to use it in their daily work, then move forward step by step."
    )
  ),
  qa(
    "after",
    s("\u0645\u0627\u0630\u0627 \u064A\u0628\u0642\u0649 \u0644\u062F\u064A\u0646\u0627 \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u061F", "What stays with us after the work ends?"),
    t("\u0628\u0639\u062F \u0645\u0627 \u062A\u062E\u0644\u0635\u0648\u0627\n\u0634\u0648 \u0628\u0636\u0644\n\u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u0639\u0645\u0644", "after you leave\nwhat stays\nafter the project"),
    t(
      "\u0641\u0631\u064A\u0642 \u0627\u0628\u062A\u0643\u0627\u0631 \u062F\u0627\u062E\u0644\u064A \u0645\u062F\u0631\u0651\u0628\u060C \u0648\u0623\u062F\u0648\u0627\u062A \u0648\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0639\u0645\u0644 \u0648\u0627\u0636\u062D\u0629\u060C \u0648\u062E\u062F\u0645\u0629 \u0623\u0648 \u0645\u0646\u062A\u062C \u062A\u0645 \u0627\u062E\u062A\u0628\u0627\u0631\u0647 \u0641\u064A \u0627\u0644\u0633\u0648\u0642\u060C \u0648\u0623\u062B\u0631 \u0645\u0648\u062B\u0651\u0642 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645.",
      "A trained in-house innovation team, clear tools and ways of working, a service or product tested in the market, and impact documented in numbers."
    )
  ),
  qa(
    "results",
    s("\u0647\u0644 \u0644\u062F\u064A\u0643\u0645 \u0646\u062A\u0627\u0626\u062C \u0623\u0648 \u0642\u0635\u0635 \u0646\u062C\u0627\u062D\u061F", "Do you have results or case studies?"),
    t("\u0646\u062A\u0627\u064A\u062C\u0643\u0645\n\u0642\u0635\u0635 \u0646\u062C\u0627\u062D\n\u0634\u063A\u0644\u0643\u0645 \u0627\u0644\u0633\u0627\u0628\u0642\n\u0627\u0645\u062B\u0644\u0647\n\u0639\u0645\u0644\u0627\u0626\u0643\u0645\n\u0628\u0648\u0631\u062A\u0641\u0648\u0644\u064A\u0648\n\u0627\u0639\u0645\u0627\u0644\u0643\u0645", "results\ncase studies\nportfolio\nexamples\nclients\nproof\nsuccess stories"),
    t(
      "\u0645\u062B\u0644\u0627\u064B \u0634\u0631\u0643\u0629 \u0627\u0644\u0646\u0648\u0646 (\u062D\u0644\u0648\u0644 \u0631\u0642\u0645\u064A\u0629): \u0646\u0645\u0648 \u0627\u0644\u0625\u064A\u0631\u0627\u062F\u0627\u062A 164% \u062E\u0644\u0627\u0644 3 \u0623\u0634\u0647\u0631\u060C \u0645\u0646 5,181$ \u0625\u0644\u0649 13,671$ \u0634\u0647\u0631\u064A\u0627\u064B. \u0648\u0641\u064A \xAB\u0623\u0639\u0645\u0627\u0644\u0646\u0627\xBB \u0642\u0635\u0635 \u0639\u0645\u0644\u0627\u0621 \u0623\u062E\u0631\u0649 \u0628\u0627\u0644\u0641\u064A\u062F\u064A\u0648.",
      "For example Al-Noon (digital solutions): 164% revenue growth in 3 months, from $5,181 to $13,671 a month. Our work page has more client stories on video."
    ),
    { label: s("\u0634\u0627\u0647\u062F \u0623\u0639\u0645\u0627\u0644\u0646\u0627", "See our work"), href: "#results" }
  ),
  qa(
    "where",
    s("\u0623\u064A\u0646 \u0645\u0642\u0631\u0643\u0645\u061F", "Where are you based?"),
    t("\u0648\u064A\u0646 \u0645\u0643\u0627\u0646\u0643\u0645\n\u0648\u064A\u0646 \u0627\u0646\u062A\u0648\n\u0648\u064A\u0646 \u0645\u0648\u0642\u0639\u0643\u0645\n\u0639\u0646\u0648\u0627\u0646\u0643\u0645\n\u0645\u0642\u0631\n\u063A\u0632\u0647\n\u0641\u0644\u0633\u0637\u064A\u0646", "where are you\nlocation\nbased\noffice\ngaza\npalestine"),
    t("\u0643\u0644\u064A\u0631 \u0623\u0628 \u0645\u0646 \u063A\u0632\u0629.", "Clear Up is from Gaza.")
  ),
  qa(
    "team",
    s("\u0645\u0646 \u0648\u0631\u0627\u0621 \u0643\u0644\u064A\u0631 \u0623\u0628\u061F", "Who is behind Clear Up?"),
    t("\u0645\u064A\u0646 \u0627\u0644\u0645\u0624\u0633\u0633\n\u0627\u0644\u0645\u0624\u0633\u0633\n\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0647\n\u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645", "founder\nwho founded\nowner\nabd al menem"),
    t(
      "\u0627\u0644\u0645\u0624\u0633\u0633 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645 \u0639\u0628\u062F \u0627\u0644\u0645\u0646\u0639\u0645\u060C \u0645\u0624\u0633\u0633 \u0643\u0644\u064A\u0631 \u0623\u0628\u060C \u0645\u0633\u062A\u0634\u0627\u0631 \u0646\u0645\u0648 \u0648\u0645\u062F\u0631\u0628. \u0642\u0627\u0639\u062F\u062A\u0647: \xAB\u0631\u0627\u0647\u0646 \u0643\u0628\u064A\u0631\u0627\u064B\u060C \u0648\u0627\u062E\u062A\u0628\u0631 \u0635\u063A\u064A\u0631\u0627\u064B\xBB.",
      "The founder is Abd Al Menem Abd Al Menem \u2014 founder of Clear Up, growth consultant and trainer. His rule: \u201CBet big, test small.\u201D"
    ),
    { label: s("\u0645\u0646 \u0646\u062D\u0646", "About us"), href: "#founder" }
  ),
  qa(
    "contact",
    s("\u0643\u064A\u0641 \u0623\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643\u0645\u061F", "How can I contact you?"),
    t("\u062A\u0648\u0627\u0635\u0644\n\u0631\u0642\u0645\u0643\u0645\n\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628\n\u0648\u0627\u062A\u0633\n\u0627\u064A\u0645\u064A\u0644\n\u0628\u0631\u064A\u062F\n\u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645\n\u0644\u064A\u0646\u0643\u062F\u0627\u0646", "contact\nphone\nnumber\nwhatsapp\nemail\nreach you\ninstagram\nlinkedin"),
    t(
      "\u0623\u0633\u0631\u0639 \u0637\u0631\u064A\u0642\u0629: \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0646 \u0627\u0644\u0632\u0631 \u062A\u062D\u062A. \u0648\u062A\u0642\u062F\u0631 \u062A\u0631\u0627\u0633\u0644\u0646\u0627 \u0639\u0644\u0649 info@clearupagency.com \u0623\u0648 \u062A\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D.",
      "Fastest is WhatsApp (button below). You can also email info@clearupagency.com or book a clarity call."
    ),
    WA
  )
];
var DEFAULT_CHATBOT = {
  enabled: true,
  name: s("\u0645\u0633\u0627\u0639\u062F \u0643\u0644\u064A\u0631 \u0623\u0628", "Clear Up Assistant"),
  greeting: t(
    "\u0623\u0647\u0644\u0627\u064B \u{1F44B} \u0623\u0646\u0627 \u0645\u0633\u0627\u0639\u062F \u0643\u0644\u064A\u0631 \u0623\u0628. \u0627\u0633\u0623\u0644\u0646\u064A \u0639\u0646 \u062E\u062F\u0645\u0627\u062A\u0646\u0627\u060C \u0637\u0631\u064A\u0642\u0629 \u0639\u0645\u0644\u0646\u0627\u060C \u0623\u0648 \u0643\u064A\u0641 \u0646\u0628\u062F\u0623.",
    "Hi \u{1F44B} I\u2019m the Clear Up assistant. Ask me about our services, how we work, or how to get started."
  ),
  position: "auto",
  chips: [
    s("\u0645\u0627\u0630\u0627 \u062A\u0642\u062F\u0651\u0645 \u0643\u0644\u064A\u0631 \u0623\u0628\u061F", "What does Clear Up do?"),
    s("\u0645\u0627 \u0647\u064A \u062E\u062F\u0645\u0627\u062A\u0643\u0645\u061F", "What services do you offer?"),
    s("\u0643\u064A\u0641 \u062A\u0639\u0645\u0644\u0648\u0646\u061F", "How do you work?"),
    s("\u0643\u064A\u0641 \u0646\u0628\u062F\u0623 \u0645\u0639\u0643\u0645\u061F", "How do we get started?"),
    s("\u0645\u0627 \u0647\u064A \xAB\u0645\u0643\u0627\u0644\u0645\u0629 \u0627\u0644\u0648\u0636\u0648\u062D\xBB\u061F \u0648\u0647\u0644 \u0647\u064A \u0645\u062C\u0627\u0646\u064A\u0629\u061F", "What is the clarity call? Is it free?"),
    s("\u0643\u0645 \u0645\u062F\u0629 \u0627\u0644\u062A\u0639\u0627\u0642\u062F\u061F", "How long is an engagement?"),
    s("\u0647\u0644 \u062A\u0642\u062F\u0651\u0645\u0648\u0646 \u062A\u0642\u0627\u0631\u064A\u0631 \u0623\u062B\u0631 \u0644\u0644\u0645\u0627\u0646\u062D\u064A\u0646\u061F", "Do you provide impact reports for donors?")
  ].map((c, i) => ({ ...c, _key: "chip-" + i })),
  faq: FAQ,
  fallback: t(
    "\u0645\u0627 \u0639\u0646\u062F\u064A \u062C\u0648\u0627\u0628 \u062F\u0642\u064A\u0642 \u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0624\u0627\u0644. \u0641\u0631\u064A\u0642\u0646\u0627 \u064A\u062C\u064A\u0628\u0643 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628\u060C \u0623\u0648 \u0627\u062D\u062C\u0632 \u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0636\u0648\u062D.",
    "I don\u2019t have an exact answer for that one. Our team will answer you directly on WhatsApp, or you can book a clarity call."
  ),
  ai: true
};

// src/lib/chatbot.ts
var TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
var AR_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;
function normalize(input) {
  return String(input ?? "").toLowerCase().replace(TASHKEEL, "").replace(/[أإآٱ]/g, "\u0627").replace(/ة/g, "\u0647").replace(/ى/g, "\u064A").replace(/ؤ/g, "\u0648").replace(/ئ/g, "\u064A").replace(/ء/g, "").replace(AR_DIGITS, (d) => String((d.charCodeAt(0) & 15) % 10)).replace(/['’`]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/g, " ").trim();
}
var STOP = new Set(
  // Arabic (already normalised): question words, pronouns, particles, fillers (MSA + Levantine/Gulf/Egyptian)
  "\u0641\u064A \u0645\u0646 \u0639\u0644\u0649 \u0639\u0646 \u0627\u0644\u0649 \u0627\u0644\u064A \u0644\u0640 \u0647\u0644 \u0645\u0627 \u0645\u0627\u0630\u0627 \u0634\u0648 \u0627\u064A\u0634 \u0627\u0634 \u0648\u0634 \u0644\u064A\u0634 \u0644\u0645\u0627\u0630\u0627 \u0643\u064A\u0641 \u0643\u064A\u0641\u0627\u0634 \u0645\u062A\u0649 \u0627\u0645\u062A\u0649 \u0627\u064A\u0645\u062A\u0649 \u0627\u0646\u0627 \u0627\u0646\u062A\u0648 \u0627\u0646\u062A\u0645 \u0627\u0646\u062A \u0627\u0646\u062A\u064A \u0627\u0646\u062A\u0648\u0627 \u0646\u062D\u0646 \u0627\u062D\u0646\u0627 \u0639\u0646\u062F\u0643\u0645 \u0639\u0646\u062F\u0643 \u0639\u0646\u0643\u0645 \u0644\u0643\u0645 \u0644\u0643 \u0644\u0647 \u0647\u0648 \u0647\u064A \u0647\u0645 \u0647\u0630\u0627 \u0647\u0627\u062F \u0647\u0627\u062F\u0627 \u0647\u0630\u0647 \u0647\u0627\u064A \u0647\u064A\u0643 \u064A\u0627 \u0648 \u0627\u0648 \u062B\u0645 \u0644\u0648 \u0627\u0630\u0627 \u0627\u0646 \u0627\u0646\u0647 \u0627\u0646\u0648 \u0643\u0627\u0646 \u0628\u062F\u064A \u0628\u062F\u0646\u0627 \u0628\u062F\u0643 \u0645\u0645\u0643\u0646 \u0644\u0627\u0632\u0645 \u0627\u0631\u064A\u062F \u0627\u0648\u062F \u0639\u0627\u064A\u0632 \u0639\u0627\u0648\u0632 \u062D\u0627\u0628\u0628 \u062D\u0627\u0628 \u0627\u0628\u063A\u0649 \u0627\u0628\u064A \u0646\u0628\u064A \u0645\u0639 \u0643\u0644 \u0627\u064A \u0634\u064A \u0634\u064A\u0621 \u064A\u0639\u0646\u064A \u0637\u064A\u0628 \u062A\u0645\u0627\u0645 \u0644\u0648 \u0633\u0645\u062D\u062A \u0633\u0645\u062D\u062A \u0631\u062C\u0627\u0621 \u0627\u0631\u062C\u0648 \u0645\u0646 \u0641\u0636\u0644\u0643 \u0641\u0636\u0644\u0643 \u0628\u0633 \u0643\u0645\u0627\u0646 \u0628\u0631\u0636\u0648 \u0627\u064A\u0636\u0627 \u0627\u0644\u064A\u0648\u0645 \u064A\u0648\u0645 \u0647\u0644\u0627 \u0647\u0644\u0642 \u0647\u0644\u0623 \u0627\u0644\u062D\u064A\u0646 \u0628\u0627\u0644\u0632\u0628\u0637 \u0632\u0628\u0637 \u0628\u0627\u0644\u0636\u0628\u0637 \u0628\u0627\u0644\u0638\u0628\u0637 \u0642\u062F \u0644\u0642\u062F \u062A\u0645 \u0627\u0644\u0630\u064A \u0627\u0644\u062A\u064A \u0627\u0644\u0644\u064A \u064A\u0644\u064A \u0647\u0644 \u0639\u0646\u062F\u064A \u0645\u0639\u0643\u0645 \u0645\u0639\u0643 \u0627\u0646\u0643\u0645 \u0627\u0646\u0643 \u0643\u0645 the a an is are am was were do does did you your yours i me my we our us to of in on at for and or what whats how when which can could would will should shall be it its this that there with about please pls hi hello hey tell want wanna know any have has get got just so some much many if from by as".split(" ").map((w) => normalize(w))
);
STOP.delete("much");
var SYN = {
  _price: ["\u0633\u0639\u0631", "\u0627\u0633\u0639\u0627\u0631", "\u0627\u0644\u0633\u0639\u0631", "\u0627\u0644\u0627\u0633\u0639\u0627\u0631", "\u062A\u0643\u0644\u0641\u0647", "\u0627\u0644\u062A\u0643\u0644\u0641\u0647", "\u062A\u0643\u0627\u0644\u064A\u0641", "\u0643\u0644\u0641\u0647", "\u0627\u0644\u0643\u0644\u0641\u0647", "\u0641\u0644\u0648\u0633", "\u0645\u0628\u0644\u063A", "\u0628\u0627\u0642\u0647", "\u0628\u0627\u0642\u0627\u062A", "\u0627\u0644\u0628\u0627\u0642\u0647", "\u0627\u0644\u0628\u0627\u0642\u0627\u062A", "package", "packages", "\u0628\u0643\u0645", "\u0628\u0643\u0627\u0645", "\u0643\u0627\u0645", "\u062A\u0643\u0644\u0641", "\u0628\u062A\u0643\u0644\u0641", "\u064A\u0643\u0644\u0641", "price", "prices", "pricing", "cost", "costs", "fee", "fees", "rate", "rates", "much", "expensive", "cheap", "\u063A\u0627\u0644\u064A", "\u0631\u062E\u064A\u0635"],
  _howmuch: ["\u0642\u062F\u064A\u0634", "\u0627\u062F\u064A\u0634", "\u0628\u0642\u062F\u064A\u0634", "\u0642\u062F\u064A", "adesh", "kadesh"],
  _abroad: ["\u0628\u0631\u0627", "\u0628\u0631\u0647", "\u062E\u0627\u0631\u062C", "abroad", "international", "overseas", "outside", "remote", "remotely", "\u0627\u0648\u0646\u0644\u0627\u064A\u0646", "online"],
  _start: ["\u0628\u0644\u0634", "\u0646\u0628\u0644\u0634", "\u0628\u0646\u0628\u0644\u0634", "\u0627\u0628\u0644\u0634", "\u0628\u0644\u0634\u0646\u0627", "\u0646\u0628\u062F\u0627", "\u0627\u0628\u062F\u0627", "\u0628\u062F\u0621", "\u0627\u0644\u0628\u062F\u0621", "\u0628\u062F\u0627\u064A\u0647", "\u0627\u0644\u0628\u062F\u0627\u064A\u0647", "\u0646\u0628\u062A\u062F\u064A", "\u0627\u0628\u062A\u062F\u064A", "start", "begin", "started", "starting", "onboard", "onboarding"],
  _where: ["\u0648\u064A\u0646", "\u0641\u064A\u0646", "\u0627\u064A\u0646", "\u0645\u0643\u0627\u0646", "\u0645\u0643\u0627\u0646\u0643\u0645", "\u0645\u0648\u0642\u0639\u0643\u0645", "\u0639\u0646\u0648\u0627\u0646", "\u0639\u0646\u0648\u0627\u0646\u0643\u0645", "\u0645\u0642\u0631", "\u0645\u0642\u0631\u0643\u0645", "where", "location", "located", "address", "based"],
  _contact: ["\u062A\u0648\u0627\u0635\u0644", "\u0627\u062A\u0648\u0627\u0635\u0644", "\u0646\u062A\u0648\u0627\u0635\u0644", "\u0627\u0644\u062A\u0648\u0627\u0635\u0644", "\u0643\u0644\u0645\u0643\u0645", "\u0627\u0643\u0644\u0645\u0643\u0645", "contact", "reach"],
  _whatsapp: ["\u0648\u0627\u062A\u0633\u0627\u0628", "\u0648\u0627\u062A\u0633", "\u0648\u062A\u0633\u0627\u0628", "\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628", "whatsapp", "whats", "wa"],
  _service: ["\u062E\u062F\u0645\u0627\u062A", "\u062E\u062F\u0645\u0627\u062A\u0643\u0645", "\u0627\u0644\u062E\u062F\u0645\u0627\u062A", "\u062E\u062F\u0645\u0647", "service", "services", "offer", "offers"],
  _ads: ["\u0627\u0639\u0644\u0627\u0646\u0627\u062A", "\u0627\u0644\u0627\u0639\u0644\u0627\u0646\u0627\u062A", "\u0627\u0639\u0644\u0627\u0646", "\u0645\u0645\u0648\u0644", "\u0645\u0645\u0648\u0644\u0629", "ads", "ad", "advertising", "paid"],
  _guarantee: ["\u0636\u0645\u0627\u0646", "\u062A\u0636\u0645\u0646\u0648\u0627", "\u0628\u062A\u0636\u0645\u0646\u0648\u0627", "\u062A\u0636\u0645\u0646\u0648\u0646", "\u0645\u0636\u0645\u0648\u0646", "guarantee", "guaranteed", "guarantees"],
  _results: ["\u0646\u062A\u0627\u064A\u062C", "\u0646\u062A\u0627\u0626\u062C", "\u0627\u0644\u0646\u062A\u0627\u064A\u062C", "\u0627\u0644\u0646\u062A\u0627\u0626\u062C", "\u0646\u062A\u064A\u062C\u0647", "results", "result"],
  _time: ["\u0645\u062F\u0647", "\u0627\u0644\u0645\u062F\u0647", "\u0648\u0642\u062A", "\u0627\u0644\u0648\u0642\u062A", "\u064A\u0633\u062A\u063A\u0631\u0642", "\u0628\u064A\u0627\u062E\u062F", "\u062A\u0627\u062E\u062F", "long", "duration", "timeline"],
  _call: ["\u0645\u0643\u0627\u0644\u0645\u0647", "\u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0647", "\u0627\u0633\u062A\u0634\u0627\u0631\u0647", "\u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0647", "call", "consultation"],
  _team: ["\u0641\u0631\u064A\u0642", "\u0627\u0644\u0641\u0631\u064A\u0642", "\u0641\u0631\u064A\u0642\u0643\u0645", "team"],
  _founder: ["\u0645\u0624\u0633\u0633", "\u0627\u0644\u0645\u0624\u0633\u0633", "founder", "owner"],
  _report: ["\u062A\u0642\u0627\u0631\u064A\u0631", "\u062A\u0642\u0631\u064A\u0631", "report", "reports", "reporting"]
};
var SYN_OF = /* @__PURE__ */ new Map();
for (const [k, list] of Object.entries(SYN)) for (const w of list) SYN_OF.set(normalize(w), k);
var WEAK = new Set(["\u0628\u062A\u0639\u0645\u0644\u0648\u0627", "\u062A\u0639\u0645\u0644\u0648\u0627", "\u062A\u0639\u0645\u0644\u0648\u0646", "\u0628\u062A\u0639\u0645\u0644\u0648", "\u0628\u062A\u0642\u062F\u0645\u0648\u0627", "\u062A\u0642\u062F\u0645\u0648\u0627", "\u062A\u0642\u062F\u0645\u0648\u0646", "\u0628\u062A\u0642\u062F\u0645\u0648", "\u0628\u062A\u0634\u062A\u063A\u0644\u0648\u0627", "\u062A\u0634\u062A\u063A\u0644\u0648\u0627", "\u062A\u0634\u062A\u063A\u0644\u0648\u0646", "\u0628\u062A\u0634\u062A\u063A\u0644\u0648", "\u062A\u0633\u0648\u0648\u0646", "\u0628\u062A\u0633\u0648\u0648", "work", "run", "make", "build", "help", "see"].map((w) => normalize(w)));
var pick2 = (v, lang) => {
  if (!v || typeof v !== "object") return typeof v === "string" ? v : "";
  const s2 = String(v[lang] ?? "").trim();
  return s2 || String(v.ar ?? "").trim();
};
var lines = (v) => {
  const o = v && typeof v === "object" ? v : {};
  return [o.ar, o.en].flatMap((x) => String(x ?? "").split(/\n|،|,|;|؛/)).map((x) => x.trim()).filter(Boolean);
};
var chatbotRaw = (settings) => settings && settings.chatbot && typeof settings.chatbot === "object" ? settings.chatbot : DEFAULT_CHATBOT;
function chatView(settings, lang, links) {
  const c = chatbotRaw(settings);
  const faq = (Array.isArray(c.faq) ? c.faq : []).map((x, i) => {
    const a = pick2(x?.a, lang);
    const href = String(x?.link ?? "").trim();
    const label = pick2(x?.linkLabel, lang);
    return {
      id: String(x?._key ?? i),
      i,
      q: pick2(x?.q, lang),
      a,
      ...href && label ? { link: { label, href } } : {},
      // both languages count when matching (a visitor may type English on the Arabic page, and vice versa)
      phrases: [...lines(x?.keys), String(x?.q?.ar ?? ""), String(x?.q?.en ?? "")].map((s2) => s2.trim()).filter(Boolean)
    };
  }).filter((x) => x.q && x.a);
  const pos = c.position === "left" || c.position === "right" ? c.position : lang === "ar" ? "left" : "right";
  return {
    enabled: c.enabled !== false,
    lang,
    name: pick2(c.name, lang) || (lang === "ar" ? "\u0645\u0633\u0627\u0639\u062F ClearUp" : "ClearUp Assistant"),
    avatar: typeof c.avatar?.url === "string" && c.avatar.url ? c.avatar.url : null,
    greeting: pick2(c.greeting, lang),
    side: pos,
    chips: (Array.isArray(c.chips) ? c.chips : []).map((x) => pick2(x, lang)).filter(Boolean).slice(0, 8),
    faq,
    fallback: pick2(c.fallback, lang),
    whatsapp: links.whatsapp,
    bookHref: links.bookHref || "#book",
    ai: c.ai !== false
  };
}

// src/content/departments.ts
var DEPT_COPY_EDITABLE = ["transform", "book", "hChange", "before", "after", "hProblems", "hSteps", "hPrograms", "programCta", "hResults", "hFit", "fit", "hFaq", "ctaTitle", "ctaLead", "whatsapp", "byline", "home", "solutions", "tabsLabel"];
var l = (ar2, en2) => ({ ar: ar2, en: en2 });
var UPDATED = "2026-11-29";
var DEPARTMENTS = [
  {
    slug: "operations",
    name: l("\u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A", "Operations"),
    h1: l("\u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Process automation for non-profit organizations"),
    summary: l(
      "\u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u062D\u0644\u064C\u0651 \u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0631\u0627\u0633\u0644\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631 \u0648\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u064A\u062F\u0648\u064A \u0641\u064A \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0628\u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0625\u0644\u0649 \u0645\u0647\u0627\u0645 \u0645\u0624\u062A\u0645\u062A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0641\u064A\u0635\u0644 \u0643\u0644 \u0637\u0644\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0639\u0646\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\u060C \u0648\u064A\u0648\u0641\u0651\u0631 \u0641\u0631\u064A\u0642 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u062D\u062A\u0649 75% \u0645\u0646 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0630\u064A \u0643\u0627\u0646 \u064A\u0636\u064A\u0639 \u0641\u064A \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629.",
      "Process automation from Clear Up turns the correspondence, minutes and manual data entry of non-profit organizations in Gaza and Palestine into AI-automated tasks, so every request reaches the person responsible automatically and the team saves up to 75% of the time once lost to repetitive tasks."
    ),
    before: l("\u0645\u0631\u0627\u0633\u0644\u0627\u062A \u0648\u0645\u062D\u0627\u0636\u0631 \u0648\u0625\u062F\u062E\u0627\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u064A\u062F\u0648\u064A\u060C \u0648\u0637\u0644\u0628\u0627\u062A \u062A\u0636\u064A\u0639 \u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u0638\u0641\u064A\u0646", "Correspondence, minutes and manual data entry, and requests lost between staff"),
    after: l("\u0645\u0647\u0627\u0645 \u0645\u062A\u0643\u0631\u0631\u0629 \u0645\u0624\u062A\u0645\u062A\u0629\u060C \u0643\u0644 \u0637\u0644\u0628 \u064A\u0635\u0644 \u0644\u0635\u0627\u062D\u0628\u0647\u060C \u0648\u062A\u0648\u0641\u064A\u0631 \u062D\u062A\u0649 75% \u0645\u0646 \u0627\u0644\u0648\u0642\u062A", "Repetitive tasks automated, every request reaching the right person, and up to 75% of time saved"),
    problems: [
      l("\u0637\u0644\u0628\u0627\u062A \u062A\u0635\u0644 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064A\u062F \u0648\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0627\u0644\u0648\u0631\u0642\u060C \u0648\u0644\u0627 \u064A\u0639\u0631\u0641 \u0623\u062D\u062F \u0623\u064A\u0646 \u0648\u0635\u0644\u062A", "Requests arrive by email, WhatsApp and paper, and no one knows where they\u2019ve got to"),
      l("\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0646\u0641\u0633\u0647\u0627 \u062A\u064F\u0643\u062A\u0628 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0645\u0631\u0629 \u0641\u064A \u062C\u062F\u0627\u0648\u0644 \u0645\u062E\u062A\u0644\u0641\u0629", "The same data is typed more than once into different spreadsheets"),
      l("\u0645\u062D\u0627\u0636\u0631 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A \u0648\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u062F\u0648\u0631\u064A\u0629 \u062A\u0623\u062E\u0630 \u0633\u0627\u0639\u0627\u062A \u0645\u0646 \u0648\u0642\u062A \u0627\u0644\u0641\u0631\u064A\u0642", "Meeting minutes and regular reports take hours of the team\u2019s time"),
      l("\u0639\u0646\u062F \u0627\u0644\u0623\u0632\u0645\u0627\u062A \u064A\u062A\u0623\u062E\u0631 \u0627\u0644\u0642\u0631\u0627\u0631 \u0644\u063A\u064A\u0627\u0628 \u0635\u0648\u0631\u0629 \u0648\u0627\u0636\u062D\u0629 \u0639\u0646 \u0627\u0644\u0648\u0636\u0639", "In a crisis, decisions are delayed because there\u2019s no clear picture of the situation")
    ],
    steps: [
      { t: l("\u062A\u0634\u062E\u064A\u0635", "Diagnosis"), d: l("\u0646\u062D\u0635\u0631 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629 \u0648\u0645\u0633\u0627\u0631 \u0643\u0644 \u0637\u0644\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0624\u0633\u0633\u0629.", "We map the repetitive tasks and the path every request takes inside the organization.") },
      { t: l("\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0633\u0627\u0631", "Designing the flow"), d: l("\u0646\u0648\u062D\u0651\u062F \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u064A \u0646\u0645\u0648\u0630\u062C \u0648\u0627\u062D\u062F \u0648\u0646\u062D\u062F\u062F \u0635\u0627\u062D\u0628 \u0643\u0644 \u062E\u0637\u0648\u0629.", "We bring requests into one form and set who owns each step.") },
      { t: l("\u0623\u062A\u0645\u062A\u0629", "Automation"), d: l("\u0646\u0628\u0646\u064A \u0627\u0644\u0623\u062A\u0645\u062A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A: \u062A\u0648\u062C\u064A\u0647\u060C \u062A\u0630\u0643\u064A\u0631\u060C \u0645\u062D\u0627\u0636\u0631 \u0648\u062A\u0642\u0627\u0631\u064A\u0631.", "We build the AI automation: routing, reminders, minutes and reports.") },
      { t: l("\u062A\u062F\u0631\u064A\u0628 \u0648\u0645\u062A\u0627\u0628\u0639\u0629", "Training and follow-up"), d: l("\u0646\u062F\u0631\u0651\u0628 \u0627\u0644\u0641\u0631\u064A\u0642 \u0648\u0646\u0642\u064A\u0633 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0648\u0641\u064E\u0651\u0631 \u0628\u0639\u062F \u0627\u0644\u062A\u0637\u0628\u064A\u0642.", "We train the team and measure the time saved after rollout.") }
    ],
    programs: [
      { name: l("\u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u062D\u0648\u0644 \u0627\u0644\u0631\u0642\u0645\u064A", "Process automation & digital transformation"), line: l("\u0648\u0642\u062A \u0641\u0631\u064A\u0642\u0643 \u0644\u0644\u0631\u0633\u0627\u0644\u0629\u060C \u0644\u0627 \u0644\u0644\u0648\u0631\u0642.", "Your team\u2019s time for the mission, not paperwork.") },
      { name: l("\u0627\u0644\u062A\u0646\u0628\u0624 \u0628\u0627\u0644\u0623\u0632\u0645\u0627\u062A \u0648\u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0627\u0644\u0630\u0643\u064A\u0629", "Crisis forecasting & smart response"), line: l("\u0627\u0633\u062A\u0639\u062F\u0651 \u0642\u0628\u0644 \u0627\u0644\u0623\u0632\u0645\u0629\u060C \u0648\u0627\u0633\u062A\u062C\u0628 \u0623\u0633\u0631\u0639 \u062D\u064A\u0646 \u062A\u0642\u0639.", "Prepare before the crisis, respond faster when it hits.") }
    ],
    stat: { value: l("\u062D\u062A\u0649 75%", "Up to 75%"), label: l("\u062A\u0648\u0641\u064A\u0631 \u0641\u064A \u0648\u0642\u062A \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629", "saved on the time spent on repetitive tasks"), source: l("[\u0645\u0624\u0633\u0633\u0629 / \u0645\u0634\u0631\u0648\u0639 / \u0633\u0646\u0629]", "[Organization / project / year]") },
    quote: { text: l("[\u0627\u0642\u062A\u0628\u0627\u0633 \u062D\u0642\u064A\u0642\u064A]", "[A real quote]"), name: l("[\u0627\u0644\u0627\u0633\u0645]", "[Name]"), role: l("[\u0627\u0644\u0645\u0646\u0635\u0628]", "[Role]"), org: l("[\u0627\u0644\u0645\u0624\u0633\u0633\u0629]", "[Organization]") },
    faq: [
      {
        q: l("\u0645\u0627 \u0647\u064A \u0623\u062A\u0645\u062A\u0629 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629\u061F", "What is process automation in non-profit organizations?"),
        a: l("\u0647\u064A \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629\u060C \u0645\u062B\u0644 \u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0648\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631 \u0648\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0625\u0644\u0649 \u062E\u0637\u0648\u0627\u062A \u062A\u0646\u0641\u0651\u0630\u0647\u0627 \u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\u060C \u0644\u064A\u062A\u0641\u0631\u063A \u0627\u0644\u0641\u0631\u064A\u0642 \u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064A.", "It means turning repetitive tasks, such as receiving requests, writing minutes and entering data, into steps that systems carry out automatically, so the team is free for the organization\u2019s core work.")
      },
      {
        q: l("\u0643\u0645 \u0645\u0646 \u0627\u0644\u0648\u0642\u062A \u062A\u0648\u0641\u0651\u0631 \u0627\u0644\u0623\u062A\u0645\u062A\u0629 \u0641\u0639\u0644\u064A\u0627\u064B\u061F", "How much time does automation actually save?"),
        a: l("\u064A\u0635\u0644 \u0627\u0644\u062A\u0648\u0641\u064A\u0631 \u0625\u0644\u0649 75% \u0645\u0646 \u0648\u0642\u062A \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629\u060C \u0648\u064A\u062E\u062A\u0644\u0641 \u062D\u0633\u0628 \u062D\u062C\u0645 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0648\u0639\u062F\u062F \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0627\u0644\u0645\u0624\u062A\u0645\u062A\u0629. [\u0623\u0636\u0641 \u0645\u062B\u0627\u0644\u0627\u064B \u0645\u0646 \u0645\u0624\u0633\u0633\u0629 \u062D\u0642\u064A\u0642\u064A\u0629]", "Savings reach up to 75% of the time spent on repetitive tasks, depending on the organization\u2019s size and how many processes are automated. [Add an example from a real organization]")
      },
      {
        q: l("\u0647\u0644 \u062A\u062D\u062A\u0627\u062C \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0641\u0631\u064A\u0642\u0627\u064B \u062A\u0642\u0646\u064A\u0627\u064B\u061F", "Does the organization need a technical team?"),
        a: l("\u0644\u0627. [\u0627\u0634\u0631\u062D \u0645\u0627 \u062A\u062A\u0648\u0644\u0627\u0647 \u0643\u0644\u064A\u0631 \u0623\u0628 \u0645\u0646 \u0628\u0646\u0627\u0621 \u0648\u062A\u062F\u0631\u064A\u0628 \u0648\u062F\u0639\u0645]", "No. [Explain what Clear Up handles: building, training and support]")
      },
      {
        q: l("\u0647\u0644 \u064A\u0639\u0645\u0644 \u0627\u0644\u062D\u0644 \u0645\u0639 \u0636\u0639\u0641 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u064A \u063A\u0632\u0629\u061F", "Does the solution work with Gaza\u2019s weak internet?"),
        a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0641\u0639\u0644\u064A\u0629]", "[The actual answer]")
      }
    ],
    updatedAt: UPDATED
  },
  {
    slug: "finance",
    name: l("\u0627\u0644\u0645\u0627\u0644\u064A\u0629", "Finance"),
    h1: l("\u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629 \u0648\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u0630\u0643\u064A\u0629 \u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Financial management and smart reporting for non-profit organizations"),
    summary: l(
      "\u062D\u0644 \u0627\u0644\u0645\u0627\u0644\u064A\u0629 \u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u064A\u0633\u0627\u0639\u062F \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0641\u064A \u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0639\u0644\u0649 \u062A\u0648\u062B\u064A\u0642 \u0643\u0644 \u062F\u0648\u0644\u0627\u0631 \u0648\u0625\u0635\u062F\u0627\u0631 \u062A\u0642\u0627\u0631\u064A\u0631 \u0645\u0627\u0644\u064A\u0629 \u062F\u0642\u064A\u0642\u0629 \u0641\u064A \u0645\u0648\u0639\u062F\u0647\u0627 \u0644\u0644\u0645\u0645\u0648\u0644\u064A\u0646\u060C \u0639\u0628\u0631 \u0623\u0646\u0638\u0645\u0629 \u062A\u0642\u0627\u0631\u064A\u0631 \u0630\u0643\u064A\u0629 \u0648\u062D\u0648\u0643\u0645\u0629 \u0645\u0627\u0644\u064A\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",
      "Clear Up\u2019s finance solution helps non-profit organizations in Gaza and Palestine document every dollar and deliver accurate, on-time financial reports to funders, through smart reporting systems and AI-supported financial governance."
    ),
    before: l("\u062A\u0642\u0627\u0631\u064A\u0631 \u0645\u0627\u0644\u064A\u0629 \u062A\u064F\u062C\u0645\u0639 \u064A\u062F\u0648\u064A\u0627\u064B \u0645\u0646 \u062C\u062F\u0627\u0648\u0644 \u0645\u062A\u0641\u0631\u0642\u0629\u060C \u0648\u062A\u062A\u0623\u062E\u0631 \u0639\u0646 \u0645\u0648\u0639\u062F \u0627\u0644\u0645\u0645\u0648\u0644", "Financial reports pieced together by hand from scattered spreadsheets, and late for the funder\u2019s deadline"),
    after: l("\u0643\u0644 \u062F\u0648\u0644\u0627\u0631 \u0645\u0648\u062B\u0651\u0642 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0633\u0623\u0644 \u0627\u0644\u0645\u0645\u0648\u0644\u060C \u0648\u062A\u0642\u0627\u0631\u064A\u0631 \u062F\u0642\u064A\u0642\u0629 \u0641\u064A \u0645\u0648\u0639\u062F\u0647\u0627", "Every dollar documented before the funder asks, and accurate reports on time"),
    problems: [
      l("\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u062A\u064F\u062C\u0647\u064E\u0651\u0632 \u0641\u064A \u0627\u0644\u0644\u062D\u0638\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629", "Funder reports are prepared at the last minute"),
      l("\u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u0645\u0648\u0632\u0639\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0648\u062C\u062F\u0627\u0648\u0644 \u0644\u0627 \u062A\u062A\u0637\u0627\u0628\u0642", "Expenses are spread across files and spreadsheets that don\u2019t match"),
      l("\u0635\u0639\u0648\u0628\u0629 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0639\u0646 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062A\u062F\u0642\u064A\u0642", "It\u2019s hard to answer audit questions quickly"),
      l("\u0643\u0644 \u0645\u0645\u0648\u0644 \u064A\u0637\u0644\u0628 \u0635\u064A\u063A\u0629 \u062A\u0642\u0631\u064A\u0631 \u0645\u062E\u062A\u0644\u0641\u0629", "Every funder asks for a different report format")
    ],
    steps: [
      { t: l("\u062A\u0634\u062E\u064A\u0635", "Diagnosis"), d: l("\u0646\u0631\u0627\u062C\u0639 \u0645\u0633\u0627\u0631 \u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u0648\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u062D\u0627\u0644\u064A.", "We review how expenses and reports flow today.") },
      { t: l("\u062A\u0648\u062D\u064A\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", "Unifying the data"), d: l("\u0646\u062C\u0645\u0639 \u0627\u0644\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0645\u0627\u0644\u064A\u0629 \u0641\u064A \u0645\u0635\u062F\u0631 \u0648\u0627\u062D\u062F \u0645\u0648\u062B\u0651\u0642.", "We bring financial transactions into one documented source.") },
      { t: l("\u062A\u0642\u0627\u0631\u064A\u0631 \u0630\u0643\u064A\u0629", "Smart reports"), d: l("\u0646\u0624\u062A\u0645\u062A \u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u062D\u0633\u0628 \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0643\u0644 \u0645\u0645\u0648\u0644.", "We automate report templates to each funder\u2019s requirements.") },
      { t: l("\u062D\u0648\u0643\u0645\u0629 \u0648\u0645\u062A\u0627\u0628\u0639\u0629", "Governance and follow-up"), d: l("\u0646\u0636\u0639 \u0636\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0627\u062A \u0648\u0646\u062A\u0627\u0628\u0639 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.", "We set documentation and approval controls and follow their use.") }
    ],
    programs: [
      { name: l("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u0630\u0643\u064A\u0629", "Smart report management"), line: l("\u062A\u0642\u0627\u0631\u064A\u0631 \u062F\u0642\u064A\u0642\u0629 \u0641\u064A \u0645\u0648\u0639\u062F\u0647\u0627\u060C \u062A\u0628\u0646\u064A \u062B\u0642\u0629 \u0627\u0644\u0645\u0645\u0648\u0644.", "Accurate, on-time reports that build funder trust.") },
      { name: l("\u0627\u0644\u062D\u0648\u0643\u0645\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629 \u0627\u0644\u0630\u0643\u064A\u0629", "Smart financial governance"), line: l("\u0643\u0644 \u062F\u0648\u0644\u0627\u0631 \u0645\u0648\u062B\u0651\u0642\u060C \u0642\u0628\u0644 \u0623\u0646 \u064A\u0633\u0623\u0644 \u0627\u0644\u0645\u0645\u0648\u0644.", "Every dollar documented, before the funder asks.") }
    ],
    stat: { value: l("[\u0631\u0642\u0645]", "[Figure]"), label: l("[\u0646\u062A\u064A\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u064A\u0627\u0633]", "[A measurable result]"), source: l("[ ]", "[ ]") },
    faq: [
      { q: l("\u0645\u0627 \u0647\u064A \u0627\u0644\u062D\u0648\u0643\u0645\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629 \u0627\u0644\u0630\u0643\u064A\u0629\u061F", "What is smart financial governance?"), a: l("[\u062A\u0639\u0631\u064A\u0641 \u0641\u064A \u062C\u0645\u0644\u062A\u064A\u0646]", "[A two-sentence definition]") },
      { q: l("\u0643\u064A\u0641 \u062A\u0633\u0627\u0639\u062F \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u0630\u0643\u064A\u0629 \u0641\u064A \u0643\u0633\u0628 \u062B\u0642\u0629 \u0627\u0644\u0645\u0645\u0648\u0644\u061F", "How do smart reports help win funder trust?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0647\u0644 \u064A\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062D\u0644 \u0645\u0639 \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646\u061F", "Does the solution meet international funders\u2019 requirements?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0647\u0644 \u0646\u062D\u062A\u0627\u062C \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0645\u062D\u0627\u0633\u0628\u064A \u0627\u0644\u062D\u0627\u0644\u064A\u061F", "Do we need to change our current accounting system?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") }
    ],
    updatedAt: UPDATED
  },
  {
    slug: "monitoring-evaluation",
    name: l("\u0627\u0644\u0645\u0631\u0627\u0642\u0628\u0629 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645", "Monitoring & evaluation"),
    h1: l("\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0648\u0642\u064A\u0627\u0633 \u0627\u0644\u0623\u062B\u0631 \u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Monitoring, evaluation and impact measurement for non-profit organizations"),
    summary: l(
      "\u062D\u0644 \u0627\u0644\u0645\u0631\u0627\u0642\u0628\u0629 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u064A\u0633\u0627\u0639\u062F \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0641\u064A \u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0639\u0644\u0649 \u0642\u064A\u0627\u0633 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0627\u0644\u0630\u064A \u062A\u062D\u062F\u062B\u0647 \u0628\u0631\u0627\u0645\u062C\u0647\u0627\u060C \u0644\u0627 \u0639\u062F\u0651 \u0627\u0644\u0623\u0646\u0634\u0637\u0629 \u0641\u0642\u0637\u060C \u0648\u064A\u062F\u0639\u0645 \u0645\u062C\u0627\u0644\u0633 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0628\u0642\u0631\u0627\u0631\u0627\u062A \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A.",
      "Clear Up\u2019s monitoring and evaluation solution helps non-profit organizations in Gaza and Palestine measure the real change their programmes make, not just count activities, and supports boards with data-based decisions."
    ),
    before: l("\u0646\u0639\u062F\u0651 \u0627\u0644\u0623\u0646\u0634\u0637\u0629 \u0648\u0627\u0644\u0645\u0633\u062A\u0641\u064A\u062F\u064A\u0646\u060C \u0648\u0644\u0627 \u0646\u0645\u0644\u0643 \u062F\u0644\u064A\u0644\u0627\u064B \u0648\u0627\u0636\u062D\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631", "We count activities and beneficiaries, with no clear evidence of change"),
    after: l("\u0645\u0624\u0634\u0631\u0627\u062A \u0623\u062B\u0631 \u0648\u0627\u0636\u062D\u0629\u060C \u0648\u0642\u0631\u0627\u0631\u0627\u062A \u0645\u062C\u0644\u0633 \u0625\u062F\u0627\u0631\u0629 \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A", "Clear impact indicators, and board decisions built on data"),
    problems: [
      l("\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u062A\u0630\u0643\u0631 \u0639\u062F\u062F \u0627\u0644\u0623\u0646\u0634\u0637\u0629 \u0644\u0627 \u0623\u062B\u0631\u0647\u0627", "Reports list how many activities took place, not their impact"),
      l("\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u064A\u062F\u0627\u0646\u064A\u0629 \u062A\u064F\u062C\u0645\u0639 \u0648\u0631\u0642\u064A\u0627\u064B \u0648\u062A\u0635\u0644 \u0645\u062A\u0623\u062E\u0631\u0629", "Field data is collected on paper and arrives late"),
      l("\u0645\u062C\u0644\u0633 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u064A\u0642\u0631\u0631 \u0628\u0627\u0644\u062A\u0642\u062F\u064A\u0631 \u0644\u0627 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645", "The board decides by estimate, not by numbers"),
      l("\u0635\u0639\u0648\u0628\u0629 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u0623\u062B\u0631 \u0639\u0646\u062F \u0637\u0644\u0628 \u062A\u0645\u0648\u064A\u0644 \u062C\u062F\u064A\u062F", "Impact is hard to prove when applying for new funding")
    ],
    steps: [
      { t: l("\u062A\u0634\u062E\u064A\u0635", "Diagnosis"), d: l("\u0646\u0631\u0627\u062C\u0639 \u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0648\u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0644\u0644\u0628\u0631\u0627\u0645\u062C.", "We review the programmes\u2019 current goals and indicators.") },
      { t: l("\u0625\u0637\u0627\u0631 \u0642\u064A\u0627\u0633", "A measurement framework"), d: l("\u0646\u0628\u0646\u064A \u0645\u0624\u0634\u0631\u0627\u062A \u0623\u062B\u0631 \u0648\u0627\u0636\u062D\u0629 \u0648\u0623\u062F\u0648\u0627\u062A \u062C\u0645\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0631\u0642\u0645\u064A\u0629.", "We build clear impact indicators and digital data collection tools.") },
      { t: l("\u0644\u0648\u062D\u0627\u062A \u0645\u062A\u0627\u0628\u0639\u0629", "Dashboards"), d: l("\u0646\u062D\u0648\u0651\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0625\u0644\u0649 \u0644\u0648\u062D\u0627\u062A \u064A\u0641\u0647\u0645\u0647\u0627 \u0627\u0644\u0641\u0631\u064A\u0642 \u0648\u0627\u0644\u0645\u062C\u0644\u0633.", "We turn the data into dashboards the team and the board understand.") },
      { t: l("\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0648\u0631\u064A\u0629", "Regular review"), d: l("\u0646\u062A\u0627\u0628\u0639 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0648\u0646\u062D\u062F\u0651\u062B \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0645\u0639 \u0627\u0644\u0641\u0631\u064A\u0642.", "We follow the results and update the indicators with the team.") }
    ],
    programs: [
      { name: l("\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0648\u0642\u064A\u0627\u0633 \u0627\u0644\u0623\u062B\u0631", "Monitoring, evaluation & impact measurement"), line: l("\u0644\u0627 \u062A\u0643\u062A\u0641\u0650 \u0628\u0639\u062F\u0651 \u0627\u0644\u0623\u0646\u0634\u0637\u0629\u060C \u0628\u0644 \u0623\u062B\u0628\u062A \u0627\u0644\u062A\u063A\u064A\u064A\u0631.", "Don\u2019t just count activities \u2014 prove the change.") },
      { name: l("\u0627\u0644\u062D\u0648\u0643\u0645\u0629 \u0648\u062F\u0639\u0645 \u0645\u062C\u0644\u0633 \u0627\u0644\u0625\u062F\u0627\u0631\u0629", "Governance & board support"), line: l("\u062D\u0648\u0643\u0645\u0629 \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0644\u0627 \u0639\u0644\u0649 \u0627\u0644\u062A\u062E\u0645\u064A\u0646.", "Governance built on data, not guesswork.") }
    ],
    stat: { value: l("[\u0631\u0642\u0645]", "[Figure]"), label: l("[\u0646\u062A\u064A\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u064A\u0627\u0633]", "[A measurable result]"), source: l("[ ]", "[ ]") },
    faq: [
      { q: l("\u0645\u0627 \u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0648\u0642\u064A\u0627\u0633 \u0627\u0644\u0623\u062B\u0631\u061F", "What\u2019s the difference between monitoring, evaluation and impact measurement?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0645\u0627 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u064A\u0645\u0643\u0646 \u0642\u064A\u0627\u0633\u0647\u0627\u061F", "Which indicators can be measured?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0643\u064A\u0641 \u062A\u064F\u062C\u0645\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u064A\u062F\u0627\u0646\u064A\u0629\u061F", "How is field data collected?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0643\u064A\u0641 \u064A\u0633\u062A\u0641\u064A\u062F \u0645\u062C\u0644\u0633 \u0627\u0644\u0625\u062F\u0627\u0631\u0629\u061F", "How does the board benefit?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") }
    ],
    updatedAt: UPDATED
  },
  {
    slug: "donations",
    name: l("\u062C\u0630\u0628 \u0627\u0644\u062A\u0628\u0631\u0639\u0627\u062A", "Fundraising"),
    h1: l("\u062C\u0630\u0628 \u0627\u0644\u062A\u0628\u0631\u0639\u0627\u062A \u0648\u0625\u062F\u0627\u0631\u0629 \u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Fundraising and funder relationship management for non-profit organizations"),
    summary: l(
      "\u062D\u0644 \u062C\u0630\u0628 \u0627\u0644\u062A\u0628\u0631\u0639\u0627\u062A \u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u064A\u0633\u0627\u0639\u062F \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0641\u064A \u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0639\u0644\u0649 \u0628\u0646\u0627\u0621 \u0639\u0644\u0627\u0642\u0629 \u0645\u0633\u062A\u0645\u0631\u0629 \u0645\u0639 \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0648\u0627\u0644\u0645\u062A\u0628\u0631\u0639\u064A\u0646\u060C \u0648\u062A\u062D\u0648\u064A\u0644 \u0625\u0646\u062C\u0627\u0632\u0627\u062A\u0647\u0627 \u0625\u0644\u0649 \u0642\u0635\u0635 \u0623\u062B\u0631 \u0645\u0642\u0646\u0639\u0629 \u062A\u062D\u0645\u064A \u0633\u0645\u0639\u0629 \u0627\u0644\u0645\u0624\u0633\u0633\u0629.",
      "Clear Up\u2019s fundraising solution helps non-profit organizations in Gaza and Palestine build an ongoing relationship with funders and donors, and turn their achievements into persuasive impact stories that protect the organization\u2019s reputation."
    ),
    before: l("\u062A\u0648\u0627\u0635\u0644 \u0645\u0648\u0633\u0645\u064A \u0645\u0639 \u0627\u0644\u0645\u062A\u0628\u0631\u0639\u064A\u0646\u060C \u0648\u0625\u0646\u062C\u0627\u0632\u0627\u062A \u0644\u0627 \u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0642\u0635\u0635", "Seasonal contact with donors, and achievements that never become stories"),
    after: l("\u0639\u0644\u0627\u0642\u0629 \u0645\u0633\u062A\u0645\u0631\u0629 \u0645\u0639 \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646\u060C \u0648\u0642\u0635\u0635 \u0623\u062B\u0631 \u062A\u064F\u0642\u0646\u0639 \u0648\u062A\u062D\u0645\u064A \u0627\u0633\u0645 \u0627\u0644\u0645\u0624\u0633\u0633\u0629", "An ongoing relationship with funders, and impact stories that persuade and protect the organization\u2019s name"),
    problems: [
      l("\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u062A\u0628\u0631\u0639 \u064A\u0628\u062F\u0623 \u0648\u064A\u0646\u062A\u0647\u064A \u0645\u0639 \u0627\u0644\u062D\u0645\u0644\u0629", "Contact with donors starts and ends with the campaign"),
      l("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0645\u0648\u0632\u0639\u0629 \u0648\u0644\u0627 \u064A\u0648\u062C\u062F \u0633\u062C\u0644 \u0648\u0627\u0636\u062D \u0644\u0644\u062A\u0648\u0627\u0635\u0644", "Funder data is scattered, with no clear record of contact"),
      l("\u0625\u0646\u062C\u0627\u0632\u0627\u062A \u0643\u0628\u064A\u0631\u0629 \u0644\u0627 \u062A\u064F\u0631\u0648\u0649 \u0628\u0637\u0631\u064A\u0642\u0629 \u062A\u0642\u0646\u0639", "Big achievements aren\u2019t told in a persuasive way"),
      l("\u063A\u064A\u0627\u0628 \u062E\u0637\u0629 \u0644\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0633\u0645\u0639\u0629 \u0639\u0646\u062F \u0627\u0644\u0623\u0632\u0645\u0627\u062A", "There\u2019s no plan to protect the organization\u2019s reputation in a crisis")
    ],
    steps: [
      { t: l("\u062A\u0634\u062E\u064A\u0635", "Diagnosis"), d: l("\u0646\u0631\u0627\u062C\u0639 \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0645\u062A\u0628\u0631\u0639\u064A\u0646 \u0648\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u062D\u0627\u0644\u064A\u0629.", "We review your donor base and current communication channels.") },
      { t: l("\u0646\u0638\u0627\u0645 \u0639\u0644\u0627\u0642\u0627\u062A", "A relationship system"), d: l("\u0646\u0628\u0646\u064A \u0633\u062C\u0644\u0627\u064B \u0645\u0648\u062D\u062F\u0627\u064B \u0644\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0648\u0645\u0633\u0627\u0631 \u062A\u0648\u0627\u0635\u0644 \u0645\u0633\u062A\u0645\u0631.", "We build one funder record and an ongoing communication path.") },
      { t: l("\u0642\u0635\u0635 \u0627\u0644\u0623\u062B\u0631", "Impact stories"), d: l("\u0646\u062D\u0648\u0651\u0644 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0625\u0644\u0649 \u0642\u0635\u0635 \u0648\u0645\u062D\u062A\u0648\u0649 \u0645\u0642\u0646\u0639.", "We turn programme results into persuasive stories and content.") },
      { t: l("\u0645\u062A\u0627\u0628\u0639\u0629", "Follow-up"), d: l("\u0646\u0642\u064A\u0633 \u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0648\u0646\u062D\u062F\u0651\u062B \u0627\u0644\u062E\u0637\u0629 \u0645\u0639 \u0627\u0644\u0641\u0631\u064A\u0642.", "We measure engagement and update the plan with the team.") }
    ],
    programs: [
      { name: l("\u0625\u062F\u0627\u0631\u0629 \u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0645\u0648\u0644\u064A\u0646 \u0648\u0627\u0644\u0645\u062A\u0628\u0631\u0639\u064A\u0646", "Funder & donor relations management"), line: l("\u0639\u0644\u0627\u0642\u0629 \u0645\u0633\u062A\u0645\u0631\u0629\u060C \u0644\u0627 \u062A\u0648\u0627\u0635\u0644 \u0645\u0648\u0633\u0645\u064A.", "An ongoing relationship, not seasonal contact.") },
      { name: l("\u0642\u0635\u0635 \u0627\u0644\u0623\u062B\u0631 \u0648\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0633\u0645\u0639\u0629", "Impact stories & reputation protection"), line: l("\u062D\u0648\u0651\u0644 \u0625\u0646\u062C\u0627\u0632\u0627\u062A\u0643 \u0625\u0644\u0649 \u0642\u0635\u0635 \u062A\u064F\u0642\u0646\u0639\u060C \u0648\u0627\u062D\u0645\u0650 \u0627\u0633\u0645 \u0645\u0624\u0633\u0633\u062A\u0643.", "Turn your achievements into stories that persuade, and protect your organization\u2019s name.") }
    ],
    stat: { value: l("[\u0631\u0642\u0645]", "[Figure]"), label: l("[\u0646\u062A\u064A\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u064A\u0627\u0633]", "[A measurable result]"), source: l("[ ]", "[ ]") },
    faq: [
      { q: l("\u0643\u064A\u0641 \u062A\u062D\u0627\u0641\u0638 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0639\u0644\u0649 \u0639\u0644\u0627\u0642\u0629 \u0645\u0633\u062A\u0645\u0631\u0629 \u0645\u0639 \u0627\u0644\u0645\u062A\u0628\u0631\u0639\u064A\u0646\u061F", "How can an organization keep an ongoing relationship with donors?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0645\u0627 \u0647\u064A \u0642\u0635\u0629 \u0627\u0644\u0623\u062B\u0631\u061F \u0648\u0643\u064A\u0641 \u062A\u064F\u0643\u062A\u0628\u061F", "What is an impact story, and how is it written?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0647\u0644 \u062A\u0636\u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u062D\u0635\u0648\u0644 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0639\u0644\u0649 \u062A\u0628\u0631\u0639\u0627\u062A\u061F", "Does Clear Up guarantee the organization will receive donations?"), a: l("\u0644\u0627 \u064A\u0645\u0643\u0646 \u0636\u0645\u0627\u0646 \u0642\u0631\u0627\u0631 \u0627\u0644\u0645\u0645\u0648\u0644\u060C \u0644\u0643\u0646 [\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u062A\u062D\u0633\u0646 \u0641\u0639\u0644\u0627\u064B].", "No one can guarantee a funder\u2019s decision, but [what actually improves].") },
      { q: l("\u0643\u064A\u0641 \u062A\u064F\u062D\u0645\u0649 \u0633\u0645\u0639\u0629 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0641\u064A \u0627\u0644\u0623\u0632\u0645\u0627\u062A\u061F", "How is the organization\u2019s reputation protected in a crisis?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") }
    ],
    updatedAt: UPDATED
  },
  {
    slug: "funding-efficiency",
    name: l("\u0643\u0641\u0627\u0621\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", "Funding efficiency"),
    h1: l("\u062C\u0627\u0647\u0632\u064A\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0644\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Funding readiness and proposal writing for non-profit organizations"),
    summary: l(
      "\u062D\u0644 \u0643\u0641\u0627\u0621\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0645\u0646 \u0643\u0644\u064A\u0631 \u0623\u0628 \u064A\u0631\u0627\u0641\u0642 \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0641\u064A \u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0645\u0646 \u0631\u0635\u062F \u0641\u0631\u0635\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u062D\u062A\u0649 \u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u0645\u0646\u062D\u0629\u060C \u0639\u0628\u0631 \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0648\u0643\u062A\u0627\u0628\u0629 \u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0642\u0648\u064A\u0629 \u0628\u0645\u0633\u0627\u0639\u062F\u0629 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",
      "Clear Up\u2019s funding efficiency solution accompanies non-profit organizations in Gaza and Palestine from spotting a funding opportunity to signing the grant, by getting the organization ready and writing strong proposals with the help of AI."
    ),
    before: l("\u0641\u0631\u0635 \u062A\u0645\u0648\u064A\u0644 \u062A\u0641\u0648\u062A\u060C \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u062A\u064F\u0643\u062A\u0628 \u0639\u0644\u0649 \u0639\u062C\u0644 \u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", "Funding opportunities missed, and proposals rushed out before the deadline"),
    after: l("\u0645\u0633\u0627\u0631 \u0648\u0627\u0636\u062D \u0645\u0646 \u0631\u0635\u062F \u0627\u0644\u0641\u0631\u0635\u0629 \u062D\u062A\u0649 \u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u0645\u0646\u062D\u0629", "A clear path from spotting the opportunity to signing the grant"),
    problems: [
      l("\u0641\u0631\u0635 \u062A\u0645\u0648\u064A\u0644 \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0627 \u062A\u064F\u0643\u062A\u0634\u0641 \u0641\u064A \u0648\u0642\u062A\u0647\u0627", "Suitable funding opportunities aren\u2019t found in time"),
      l("\u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u062A\u064F\u0643\u062A\u0628 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629", "Proposals are written from scratch every time"),
      l("\u0648\u062B\u0627\u0626\u0642 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u063A\u064A\u0631 \u062C\u0627\u0647\u0632\u0629 \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628", "The organization\u2019s documents aren\u2019t ready when asked for"),
      l("\u0636\u0639\u0641 \u0631\u0628\u0637 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0628\u0623\u062B\u0631 \u0645\u062B\u0628\u062A", "Proposals are weakly linked to proven impact")
    ],
    steps: [
      { t: l("\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u062C\u0627\u0647\u0632\u064A\u0629", "Readiness diagnosis"), d: l("\u0646\u0642\u064A\u0651\u0645 \u0648\u062B\u0627\u0626\u0642 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0648\u062C\u0627\u0647\u0632\u064A\u062A\u0647\u0627 \u0644\u0644\u062A\u0645\u0648\u064A\u0644.", "We assess the organization\u2019s documents and readiness for funding.") },
      { t: l("\u0631\u0635\u062F \u0627\u0644\u0641\u0631\u0635", "Tracking opportunities"), d: l("\u0646\u062A\u0627\u0628\u0639 \u0641\u0631\u0635 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0624\u0633\u0633\u0629.", "We follow the funding opportunities that suit the organization\u2019s sector.") },
      { t: l("\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0642\u062A\u0631\u062D", "Writing the proposal"), d: l("\u0646\u0643\u062A\u0628 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0648\u0646\u0631\u0628\u0637\u0647 \u0628\u0623\u062B\u0631 \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629.", "We write the proposal and link it to real impact and data.") },
      { t: l("\u062D\u062A\u0649 \u0627\u0644\u062A\u0648\u0642\u064A\u0639", "Through to signing"), d: l("\u0646\u062A\u0627\u0628\u0639 \u0645\u0639 \u0627\u0644\u0645\u0645\u0648\u0644 \u062D\u062A\u0649 \u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u0645\u0646\u062D\u0629.", "We follow up with the funder until the grant is signed.") }
    ],
    programs: [
      { name: l("\u062C\u0627\u0647\u0632\u064A\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0627\u062A", "Funding readiness & proposal writing"), line: l("\u0645\u0646 \u0631\u0635\u062F \u0627\u0644\u0641\u0631\u0635\u0629 \u062D\u062A\u0649 \u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u0645\u0646\u062D\u0629.", "From spotting the opportunity to signing the grant.") }
    ],
    stat: { value: l("[\u0631\u0642\u0645]", "[Figure]"), label: l("[\u0646\u062A\u064A\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u064A\u0627\u0633\u060C \u0645\u062B\u0644 \u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0648\u0642\u0651\u0639\u0629]", "[A measurable result, such as the number of grants signed]"), source: l("[ ]", "[ ]") },
    faq: [
      { q: l("\u0645\u0627 \u0645\u0639\u0646\u0649 \u062C\u0627\u0647\u0632\u064A\u0629 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0644\u0644\u062A\u0645\u0648\u064A\u0644\u061F", "What does it mean for an organization to be funding-ready?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      { q: l("\u0643\u064A\u0641 \u064A\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0641\u064A \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0627\u062A\u061F", "How does AI help with writing proposals?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") },
      {
        q: l("\u0645\u0627 \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u0627\u0644\u0645\u0624\u0647\u0644\u0629 \u0644\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F", "Which organizations are eligible for the programme?"),
        a: l("\u0645\u0624\u0633\u0633\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u0639\u0645\u0631\u0647\u0627 \u0633\u0646\u062A\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0648\u062D\u0635\u0644\u062A \u0639\u0644\u0649 \u0645\u0646\u062D\u0629 \u062E\u0644\u0627\u0644 \u0622\u062E\u0631 \u0633\u0646\u062A\u064A\u0646. [\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0634\u0631\u0648\u0637]", "Registered organizations at least two years old that received a grant in the last two years. [Confirm the conditions]")
      },
      { q: l("\u0643\u0645 \u062A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u0645\u0631\u0627\u0641\u0642\u0629 \u062D\u062A\u0649 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u061F", "How long does the support take until signing?"), a: l("[\u0627\u0644\u0625\u062C\u0627\u0628\u0629]", "[The answer]") }
    ],
    updatedAt: UPDATED
  }
];
var DEPT_COPY = {
  home: l("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Home"),
  solutions: l("\u0627\u0644\u062D\u0644\u0648\u0644", "Solutions"),
  badge: l("\u0627\u0644\u0642\u0633\u0645", "Department"),
  summaryLabel: l("\u0627\u0644\u062E\u0644\u0627\u0635\u0629", "In short"),
  transform: l("\u062D\u0648\u0651\u0644 \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645", "Transform this department"),
  book: l("\u0627\u062D\u062C\u0632 \u062C\u0644\u0633\u0629 \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u0629", "Book the free diagnosis session"),
  byline: l("\u0625\u0639\u062F\u0627\u062F: \u0641\u0631\u064A\u0642 \u0643\u0644\u064A\u0631 \u0623\u0628 \xB7 \u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B:", "By the Clear Up team \xB7 Last updated:"),
  tabsLabel: l("\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u062D\u0644\u0648\u0644", "Solution departments"),
  hChange: l("\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u062A\u063A\u064A\u0631 \u0641\u064A \u0642\u0633\u0645 {name}\u061F", "What changes in {name}?"),
  before: l("\u0642\u0628\u0644", "Before"),
  after: l("\u0628\u0639\u062F (\u0645\u062E\u0631\u062C \u0645\u062A\u0648\u0642\u0639)", "After (expected output)"),
  hProblems: l("\u0645\u0627 \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0627\u0644\u062A\u064A \u064A\u062D\u0644\u0651\u0647\u0627 \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645\u061F", "What problem does this department solve?"),
  hSteps: l("\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0643\u0644\u064A\u0631 \u0623\u0628 \u0639\u0644\u0649 \u0642\u0633\u0645 {name}\u061F", "How does Clear Up work on {name}?"),
  hPrograms: l("\u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0642\u0633\u0645 {name}", "Programmes linked to {name}"),
  programCta: l("\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C", "Programme details"),
  hResults: l("\u0645\u0627 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629\u061F", "What results can you expect?"),
  source: l("\u0627\u0644\u0645\u0635\u062F\u0631:", "Source:"),
  hFit: l("\u0644\u0645\u0646 \u064A\u0646\u0627\u0633\u0628 \u0647\u0630\u0627 \u0627\u0644\u062D\u0644\u061F", "Who is this solution for?"),
  fit: l("\u064A\u0646\u0627\u0633\u0628 \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0641\u064A \u063A\u0632\u0629 \u0648\u0641\u0644\u0633\u0637\u064A\u0646 \u0627\u0644\u062A\u064A [\u0645\u0639\u064A\u0627\u0631 \u0648\u0627\u0636\u062D].", "It suits registered non-profit organizations in Gaza and Palestine that [a clear criterion]."),
  hFaq: l("\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629 \u0639\u0646 \u0642\u0633\u0645 {name}", "Frequently asked questions about {name}"),
  ctaTitle: l("\u0627\u0628\u062F\u0623 \u0628\u062A\u062D\u0648\u064A\u0644 \u0642\u0633\u0645 {name} \u0641\u064A \u0645\u0624\u0633\u0633\u062A\u0643", "Start transforming {name} in your organization"),
  ctaLead: l("\u062C\u0644\u0633\u0629 \u062A\u0634\u062E\u064A\u0635 \u0645\u062C\u0627\u0646\u064A\u0629 \u0646\u062D\u062F\u062F \u0641\u064A\u0647\u0627 \u0623\u064A\u0646 \u064A\u0636\u064A\u0639 \u0648\u0642\u062A \u0641\u0631\u064A\u0642\u0643 \u0648\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u0645\u0643\u0646 \u062A\u062D\u0633\u064A\u0646\u0647 \u0623\u0648\u0644\u0627\u064B.", "A free diagnosis session where we pinpoint where your team\u2019s time is lost and what can be improved first."),
  whatsapp: l("\u062A\u062D\u062F\u0651\u062B \u0645\u0639\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628", "Talk to us on WhatsApp"),
  readMore: l("\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0632\u064A\u062F \u0639\u0646 \u0642\u0633\u0645 {name}", "Read more about {name}"),
  brand: l("\u0643\u0644\u064A\u0631 \u0623\u0628", "Clear Up"),
  areaServed: l("\u063A\u0632\u0629\u060C \u0641\u0644\u0633\u0637\u064A\u0646", "Gaza, Palestine"),
  audience: l("\u0627\u0644\u0645\u0624\u0633\u0633\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0631\u0628\u062D\u064A\u0629", "Non-profit organizations")
};
var DEPT_SECTORS = [
  { slug: "development", name: l("\u0627\u0644\u062A\u0646\u0645\u0648\u064A\u0629", "Development") },
  { slug: "education", name: l("\u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0648\u0627\u0644\u0645\u062F\u0627\u0631\u0633", "Education & schools") },
  { slug: "relief", name: l("\u0627\u0644\u0625\u063A\u0627\u062B\u064A\u0629", "Relief") },
  { slug: "health", name: l("\u0627\u0644\u0635\u062D\u064A\u0629", "Health") }
];

// src/lib/dept-override.ts
var str = (v) => typeof v === "string" && v.trim() ? v : "";
var loc = (v, d) => ({ ar: str(v?.ar) || d.ar, en: str(v?.en) || d.en });
var blank = (v) => !str(v?.ar) && !str(v?.en);
function deptRow(d, rows) {
  return (rows ?? []).find((x) => x && x._type === "departmentPage" && x.anchor === d.slug && !x.hidden) ?? null;
}
var allDepartments = (all, rows) => all.map((d) => withOverride(d, rows));
function withOverride(d, rows) {
  const r = deptRow(d, rows);
  if (!r) return d;
  const list = (v, map, keep) => Array.isArray(v) ? v.filter(Boolean).map(map) : keep;
  const out = {
    ...d,
    updatedAt: /^\d{4}-\d{2}-\d{2}$/.test(str(r.updated)) ? str(r.updated) : d.updatedAt,
    name: loc(r.name, d.name),
    h1: loc(r.h1, d.h1),
    summary: loc(r.summary, d.summary),
    before: loc(r.before, d.before),
    after: loc(r.after, d.after),
    problems: list(r.problems, (x) => loc(x, { ar: "", en: "" }), d.problems).filter((x) => x.ar || x.en),
    steps: list(r.steps, (x) => ({ t: loc(x.t, { ar: "", en: "" }), d: loc(x.d, { ar: "", en: "" }) }), d.steps).filter((x) => x.t.ar || x.t.en),
    programs: list(r.programs, (x) => ({ name: loc(x.name, { ar: "", en: "" }), line: loc(x.line, { ar: "", en: "" }) }), d.programs).filter((x) => x.name.ar || x.name.en),
    faq: list(r.faq, (x) => ({ q: loc(x.q, { ar: "", en: "" }), a: loc(x.a, { ar: "", en: "" }) }), d.faq).filter((x) => x.q.ar || x.q.en)
  };
  const t2 = r.texts && typeof r.texts === "object" ? r.texts : null;
  if (t2) {
    const copy = {};
    for (const k of DEPT_COPY_EDITABLE) {
      const v = loc(t2[k], DEPT_COPY[k]);
      if (v.ar !== DEPT_COPY[k].ar || v.en !== DEPT_COPY[k].en) copy[k] = v;
    }
    if (Object.keys(copy).length) out.copy = copy;
  }
  const E = { ar: "", en: "" };
  if ("stat" in r) {
    const s2 = r.stat ?? {};
    if (blank(s2.value) && blank(s2.label) && blank(s2.source)) delete out.stat;
    else out.stat = { value: loc(s2.value, E), label: loc(s2.label, E), source: loc(s2.source, E) };
  }
  if ("quote" in r) {
    const q = r.quote ?? {};
    if (blank(q.text) && blank(q.name) && blank(q.role) && blank(q.org)) delete out.quote;
    else out.quote = { text: loc(q.text, E), name: loc(q.name, E), role: loc(q.role, E), org: loc(q.org, E) };
  }
  return out;
}

// src/lib/rules.ts
var PH = /\[[^\]]*\]/;
function scrub(v) {
  if (typeof v === "string") return PH.test(v) ? "" : v;
  if (Array.isArray(v)) {
    const out2 = v.map((x) => scrub(x));
    return v.every((x) => typeof x === "string") ? out2.filter((x) => typeof x === "string" && x.trim()) : out2;
  }
  if (!v || typeof v !== "object") return v;
  const out = {};
  for (const [k, x] of Object.entries(v)) out[k] = k.startsWith("_") ? x : scrub(x);
  return out;
}
var isSampleClient = (c) => {
  if (!c) return false;
  const logo = String(c.logo?.src || c.logo?.url || "");
  if (logo.includes("/stories-sample/")) return true;
  const items = Array.isArray(c.items) ? c.items : [];
  return items.length > 0 && items.every((it) => String(it?.image?.src || it?.image?.url || it?.video?.url || it?.video || "").includes("/stories-sample/"));
};
var mediaOf = (it) => !!it && !!(it.video?.url || typeof it.video === "string" && it.video || it.image?.src || it.image?.url || storyEmbed(it.link));
var storyWorks = (c) => Array.isArray(c?.items) ? c.items.filter(mediaOf).length : 0;
var STORIES_MIN_CLIENTS = 1;
var STORIES_MIN_WORKS = 1;
function storiesForVisitors(clients) {
  const real = (clients ?? []).filter((c) => c && !isSampleClient(c) && storyWorks(c) > 0);
  const ready = real.filter((c) => storyWorks(c) >= STORIES_MIN_WORKS).length;
  const show = ready >= STORIES_MIN_CLIENTS;
  return { show, clients: show ? real : [], ready };
}
function faqAnswer(a) {
  if (typeof a !== "string") return "";
  const lead = /^\s*\[[^\]]*\]/.test(a);
  let t2 = a.replace(/\[[^\]]*\]/g, " ");
  t2 = t2.replace(/\s+([،,.;:؛!?؟])/g, "$1").replace(/([،,.;:؛])(?:\s*[،,.;:؛])+/g, "$1").replace(/^[\s،,.;:؛\-—–]+/, "").replace(/\s{2,}/g, " ").trim();
  if (!/[\p{L}\p{N}]/u.test(t2)) return "";
  if (lead) t2 = t2.replace(/^و(?=ال)/, "").replace(/^and\s+/i, "");
  return t2.replace(/^[a-z]/, (c) => c.toUpperCase());
}
function sectionNumbers(sections2) {
  let n2 = 0;
  return sections2.map((s2) => {
    if (typeof s2.data?.index !== "string" || !s2.data.index.trim()) return null;
    n2 += 1;
    return String(n2).padStart(2, "0");
  });
}

// src/lib/view.ts
var seedContent = content_default;
function snapshotToRaw(c, source = "db") {
  return {
    settings: c.settings,
    page: { sections: c.sections.map((s2) => ({ ...s2.data, _type: s2.type, _key: s2.id, _page: s2.page || "home", hidden: s2.hidden })) },
    source
  };
}
function localize(v, lang) {
  if (Array.isArray(v)) return v.map((x) => localize(x, lang));
  if (!v || typeof v !== "object") return v;
  switch (v._type) {
    case "localeString":
    case "localeText": {
      const s2 = (v[lang] ?? "").toString();
      return s2.trim() ? s2 : v.ar ?? "";
    }
    case "localeBlock":
      return Array.isArray(v[lang]) && v[lang].length ? v[lang] : v.ar ?? [];
    case "color":
      return v.hex ?? "";
    case "image": {
      const src = v.url || v.localSrc || "";
      if (!src) return null;
      const img = { src, alt: localize(v.alt, lang) || "", caption: localize(v.caption, lang) || "" };
      if (v.width && v.height) {
        img.width = v.width;
        img.height = v.height;
      }
      return img;
    }
    case "file":
      return v.url || v.localSrc || null;
  }
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (k.startsWith("_") && k !== "_key" && k !== "_type") continue;
    out[k] = localize(x, lang);
  }
  return out;
}
var SECTION_KEY = {
  heroSection: "hero",
  clientsSection: "clients",
  problemSection: "pain",
  systemSection: "system",
  resultsSection: "results",
  servicesSection: "services",
  auditSection: "audit",
  ninetySection: "ninety",
  founderSection: "founder",
  testimonialsSection: "stories",
  faqSection: "faq",
  finalCtaSection: "final"
};
var waLink = (num) => "https://wa.me/" + String(num || "").replace(/\D/g, "");
function faqLocalized(data, pub) {
  if (!pub || !Array.isArray(data?.items)) return data;
  const seen = /* @__PURE__ */ new Set();
  const items = data.items.map((it) => it && typeof it === "object" ? { ...it, a: faqAnswer(it.a) } : it).filter((it) => {
    const q = typeof it?.q === "string" ? it.q.trim().replace(/\s+/g, " ") : "";
    if (!q) return true;
    if (seen.has(q)) return false;
    seen.add(q);
    return true;
  });
  return { ...data, items };
}
var SHARED = /* @__PURE__ */ new Set(["faqSection", "systemSection", "offeringsSection", "toolsSection", "processSection", "proofSection", "workStoriesSection"]);
var OWN = { proofSection: ["limit", "all", "allTestimonials"] };
var PLACEMENT = ["_key", "_type", "_page", "anchor", "hidden", "design", "compact", "more"];
var SHARED_TYPES = SHARED;
var V3_TYPES = /* @__PURE__ */ new Set(["landingHeadSection", "weightsSection", "departmentsSection", "cardsSection", "offerSection", "programsSection", "caseSpotlightSection", "assessmentSection", "formSection"]);
var ownKeys = (type) => [...PLACEMENT, ...OWN[type] ?? []];
function pickSource(item, all, kind) {
  const k = kind(item);
  if (!SHARED.has(k.type)) return null;
  const same = all.filter((y) => y && kind(y).type === k.type && !kind(y).compact);
  return same.find((y) => kind(y).page === "services" && !kind(y).hidden) ?? same.find((y) => !kind(y).hidden) ?? same[0] ?? null;
}
var rawKind = (x) => ({ type: x._type, page: typeof x._page === "string" && x._page ? x._page : "home", hidden: !!x.hidden, compact: !!x.compact });
function sharedSource(sec, all) {
  if (!SHARED.has(sec._type)) return sec;
  const pageOf2 = (x) => typeof x._page === "string" && x._page ? x._page : "home";
  const src = pickSource(sec, all, rawKind);
  const out = { ...src ?? sec };
  if (src && src !== sec) for (const k of [...PLACEMENT, ...OWN[sec._type] ?? []]) {
    if (k in sec) out[k] = sec[k];
    else delete out[k];
  }
  if (sec._type === "faqSection") delete out.limit;
  if (sec._type === "proofSection") {
    const home = all.find((y) => y && y._type === "proofSection" && pageOf2(y) === "home" && !y.hidden) ?? all.find((y) => y && y._type === "proofSection" && pageOf2(y) === "home");
    for (const k of ["order", "onHome"]) {
      if (home && k in home) out[k] = home[k];
      else delete out[k];
    }
  }
  return out;
}
function withoutHiddenItems(sec) {
  if (sec._type === "clientsSection" && Array.isArray(sec.names)) {
    return { ...sec, names: sec.names.filter((n2) => !(n2 && typeof n2 === "object" && n2.hidden === true)) };
  }
  if (sec._type === "offeringsSection" && Array.isArray(sec.items)) {
    return { ...sec, items: sec.items.map((it) => it && Array.isArray(it.videos) ? { ...it, videos: it.videos.filter((v) => !(v && v.hide === true)) } : it) };
  }
  return sec;
}
function buildView(raw, lang, slug = "home", opts = {}) {
  const fb = seedContent.settings;
  const pub = !opts.preview;
  const picked = (key2) => !!opts.editor && !!opts.showHidden && key2 === opts.showHidden;
  const clean = (v) => pub ? scrub(v) : v;
  const s2 = clean(localize({ ...fb, ...raw.settings ?? {} }, lang));
  const other = lang === "ar" ? "en" : "ar";
  const page = isPageId(slug) ? slug : "home";
  const all = (raw.page?.sections ?? []).filter(Boolean);
  const pageOfRaw = (x) => typeof x._page === "string" && x._page ? x._page : "home";
  const records = clientRecords(all, { showHidden: opts.showHidden });
  const cases = records.filter((r) => r.hasPage).map((r) => ({ key: r._key, slug: r.slug, href: pagePath(lang, "work", r.slug), data: clean(localize(r, lang)), ...r.hidden ? { hidden: true } : {} })).filter((c) => c.slug && (opts.preview || filled(c.data.client) || picked(c.key)));
  const clientHref = {};
  for (const c of cases) if (c.data.storyKey) clientHref[c.data.storyKey] = c.href;
  const caseView = opts.caseSlug ? cases.find((c) => c.slug === opts.caseSlug) ?? null : null;
  const path = caseView ? `work/${caseView.slug}/` : page === "home" ? "" : pagePath(lang, page).split("/").slice(2).join("/");
  const anchorsHere = all.filter((x) => pageOfRaw(x) === page).map((x) => String(x.anchor || "")).filter(Boolean);
  const href = (h) => resolveHref(h, lang, page, anchorsHere);
  const static_ = dicts[lang];
  const socials = (s2.socials ?? []).filter((x) => x?.url);
  const base = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    meta: { title: s2.metaTitle, description: s2.metaDescription },
    nav: {
      links: (s2.navLinks ?? []).map((l2) => ({
        href: href(l2.href),
        label: l2.label,
        page: hrefPage(l2.href),
        // a menu item's own sub-links (the dropdown under «القطاعات», Nov 24, 2026)
        ...Array.isArray(l2.children) && l2.children.length ? { children: l2.children.map((c) => ({ href: href(c.href), label: c.label })) } : {}
      })),
      cta: s2.cta,
      ctaShort: s2.ctaShort,
      ctaHref: s2.ctaHref ? href(s2.ctaHref) : "#book",
      switchLabel: s2.langSwitch || static_.nav.switchLabel,
      switchHref: `/${other}/${path}`,
      home: pagePath(lang, "home"),
      current: page
    },
    concept: pub ? "" : s2.concept,
    // the chip's wording never ships in the public page's data
    // the «Concept» chip and the footer's «design concept» line: admin preview only, never on the public site
    showConcept: !pub && s2.showConcept !== false,
    preview: !pub,
    footer: { line: s2.footerLine, tagline: s2.tagline, city: s2.city, email: s2.email, rights: s2.rights, concept: pub || s2.showConcept === false ? "" : s2.footerNote, book: s2.footerBook, wa: s2.footerWa, waShort: s2.footerWaShort, diag: s2.footerDiag },
    results: { srcSite: s2.srcSite, srcIg: s2.srcIg, ph: s2.ph },
    stats: [],
    site: {
      brandName: s2.brandName || "CLEAR UP",
      logo: s2.logo,
      heroLogo: s2.heroLogo ?? null,
      whatsapp: s2.whatsapp ? waLink(s2.whatsapp) : "",
      instagram: s2.instagram || socials.find((x) => /instagram/i.test(x.url))?.url || "",
      socials,
      email: s2.email
    }
  };
  const links = {
    home: pagePath(lang, "home"),
    services: pagePath(lang, "services"),
    work: pagePath(lang, "work"),
    about: pagePath(lang, "about"),
    contact: pagePath(lang, "contact"),
    book: base.nav.ctaHref,
    sectors: pagePath(lang, "sectors"),
    accelerator: pagePath(lang, "accelerator"),
    grant: pagePath(lang, "grant"),
    assessment: pagePath(lang, "assessment")
  };
  {
    const navLinks = base.nav.links;
    const deptKids = allDepartments(DEPARTMENTS, all).map((d) => ({ href: `/${lang}/programs/${d.slug}/`, label: d.name[lang] }));
    const prog = navLinks.find((l2) => l2.page === "services");
    if (prog) {
      if (!prog.children?.length) prog.children = deptKids;
    } else navLinks.splice(1, 0, { href: pagePath(lang, "services"), label: DEPT_COPY.solutions[lang], page: "services", children: deptKids });
  }
  if (links.book === links.contact) base.nav.ctaHref = links.book = links.contact + "#book";
  const bookingUrl = typeof s2.bookingUrl === "string" ? s2.bookingUrl.trim() : "";
  if (/^https:\/\/\S+$/i.test(bookingUrl)) base.nav.ctaHref = links.book = bookingUrl;
  base.links = links;
  const firstData = (type) => {
    const x = all.find((y) => y._type === type && !y.hidden) ?? all.find((y) => y._type === type);
    return x ? clean(localize(x, lang)) : null;
  };
  const storiesSrc = all.find((y) => y._type === "clientStoriesSection" && !y.hidden && !y.mirror) ?? all.find((y) => y._type === "clientStoriesSection" && !y.mirror);
  const offerRaw = all.find((y) => y._type === "offeringsSection" && !y.hidden && !y.compact) ?? all.find((y) => y._type === "offeringsSection" && !y.hidden);
  const offerings = offerRaw ? clean(localize(withoutHiddenItems(sharedSource(offerRaw, all)), lang)) : null;
  const ctx = { lang, page, cases, links, offerings, services: firstData("servicesSection"), system: firstData("systemSection"), preview: !!opts.preview, band: null, stories: storiesSrc ? clean(localize(storiesSrc, lang)) : null, clientHref };
  const storyRule = storiesForVisitors(ctx.stories?.clients);
  if (ctx.stories) ctx.stories = pub ? { ...ctx.stories, clients: storyRule.clients } : { ...ctx.stories, _rule: storyRule };
  const homeProof = all.find((y) => y._type === "proofSection" && pageOfRaw(y) === "home" && !y.hidden) ?? all.find((y) => y._type === "proofSection" && pageOfRaw(y) === "home") ?? all.find((y) => y._type === "proofSection");
  ctx.proof = homeProof ? { ...clean(localize(sharedSource(homeProof, all), lang)), _key: homeProof._key } : null;
  const sections2 = [];
  for (const sec of all) {
    if (caseView || pageOfRaw(sec) !== page || sec._type === CASE_TYPE) continue;
    if (sec.hidden && sec._key !== opts.showHidden) continue;
    const src = withoutHiddenItems(sharedSource(sec, all));
    const keepPh = V3_TYPES.has(sec._type);
    let data = sec._type === "faqSection" ? clean(faqLocalized(localize(src, lang), pub)) : keepPh ? localize(src, lang) : clean(localize(src, lang));
    if (sec._type === "clientStoriesSection") {
      const own = data.mirror ? ctx.stories?.clients ?? [] : data.clients ?? [];
      const rule = storiesForVisitors(own);
      const twice = page === "work" && all.some((y) => y._type === "workIndexSection" && pageOfRaw(y) === "work" && !y.hidden);
      if (pub && (!rule.show || twice)) {
        if (!picked(sec._key)) continue;
        sections2.push({ type: sec._type, key: sec._key, anchor: sec.anchor, d: base, data: { ...data, _rule: rule }, hidden: true });
        continue;
      }
      data = pub ? { ...data, clients: rule.clients, mirror: false } : { ...data, _rule: rule };
    }
    const k = SECTION_KEY[sec._type];
    let d = base;
    if (k === "hero") d = { ...base, hero: data, stats: data.stats ?? [] };
    else if (k === "results") d = { ...base, results: { ...base.results, ...data } };
    else if (k) d = { ...base, [k]: data };
    sections2.push({ type: sec._type, key: sec._key, anchor: sec.anchor, d, data, ...sec.hidden ? { hidden: true } : {} });
  }
  const nums = s2.showNumbers === true ? sectionNumbers(sections2) : sections2.map(() => "");
  nums.forEach((n2, i) => {
    const sv = sections2[i];
    if (n2 === null) return;
    const k = SECTION_KEY[sv.type];
    sv.data = { ...sv.data, index: n2 };
    if (k && sv.d[k]) sv.d = { ...sv.d, [k]: { ...sv.d[k], index: n2 } };
  });
  const colors = {};
  for (const [k, v] of Object.entries(s2.colors ?? {})) if (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v)) colors[k] = v;
  const st = raw.settings ?? {};
  if (caseView) {
    const b = all.find((x) => x._type === "ctaBandSection" && pageOfRaw(x) === "work" && !x.hidden) ?? all.find((x) => x._type === "ctaBandSection" && !x.hidden);
    if (b) ctx.band = { type: b._type, key: b._key, anchor: b.anchor, d: base, data: localize(b, lang) };
  }
  const navLabel = (p) => base.nav.links.find((l2) => l2.page === p)?.label || NEW_COPY.nav[p]?.[lang] || "";
  const pageTitle = caseView ? String(caseView.data.client || "") : navLabel(page);
  const navF = (p) => {
    const i = base.nav.links.findIndex((l2) => l2.page === p);
    return i >= 0 ? `s:navLinks.${i}.label` : void 0;
  };
  const crumbs = page === "home" && !caseView ? [] : [
    { label: navLabel("home") || s2.homeLabel || NEW_COPY.crumbsHome[lang], href: links.home, f: navF("home") ?? "s:homeLabel" },
    ...caseView ? [{ label: navLabel("work"), href: links.work, f: navF("work") }, { label: pageTitle, rec: caseView.key }] : page === "grant" ? [{ label: navLabel("accelerator"), href: links.accelerator, f: navF("accelerator") }, { label: pageTitle }] : [{ label: pageTitle, f: navF(page) }]
  ];
  const pm = (s2.pageMeta ?? {})[page] ?? {};
  const cs = caseView?.data?.seo ?? {};
  const seo = caseView ? { title: filled(cs.title) ? cs.title : pageTitle, description: filled(cs.description) ? cs.description : void 0, image: caseView.data.cover ?? null } : { title: filled(pm.title) ? pm.title : page === "home" ? void 0 : pageTitle, description: filled(pm.description) ? pm.description : void 0, image: pm.image ?? null };
  return {
    page,
    crumbs,
    pageTitle,
    seo,
    ctx,
    caseView,
    lang,
    settings: s2,
    base,
    sections: sections2,
    colors,
    fontAr: asFontChoice(st.fontAr ?? st.font, DEFAULT_AR),
    fontEn: asFontChoice(st.fontEn, DEFAULT_EN),
    motion: asMotion(st.motion),
    chatbot: chatView(st, lang, { whatsapp: base.site.whatsapp, bookHref: base.nav.ctaHref }),
    source: raw.source
  };
}

// src/lib/cms.ts
var CONTENT_TAG = "content";
async function loadContentFromDb() {
  const d = db();
  const [settingsRows, rows] = await Promise.all([
    d.select().from(schema_exports.siteSettings).limit(1),
    d.select().from(schema_exports.sections).orderBy(asc(schema_exports.sections.position))
  ]);
  if (!settingsRows.length && !rows.length) return loadLegacy();
  const times = rows.map((r) => r.updatedAt.getTime());
  return {
    settings: settingsRows[0]?.data ?? {},
    settingsUpdated: settingsRows[0]?.updatedAt.toISOString(),
    updatedAt: times.length ? new Date(Math.max(...times)).toISOString() : void 0,
    sections: rows.map((r) => ({ id: r.id, type: r.type, hidden: r.hidden, data: r.data, page: r.page })),
    pageUpdated: pageTimes(rows.map((r) => ({ page: r.page, type: r.type, slug: r.data?.slug, at: r.updatedAt.toISOString() })))
  };
}
async function loadLegacy() {
  const d = db();
  const [settingsRows, rows] = await Promise.all([
    d.select().from(schema_exports.legacySiteSettings).limit(1),
    d.select().from(schema_exports.legacySections).orderBy(asc(schema_exports.legacySections.position))
  ]);
  const legacy = { settings: settingsRows[0]?.data ?? {}, sections: rows.map((r) => ({ id: r.id, type: r.type, hidden: r.hidden, data: r.data })) };
  const c = rows.length ? fromLegacy(legacy) : fromLegacy(seedContent);
  return { ...c, settingsUpdated: settingsRows[0]?.updatedAt.toISOString(), fromLegacy: true };
}
function pageTimes(rows) {
  const out = {};
  for (const r of rows) {
    const k = r.type === CASE_TYPE ? `work/${String(r.slug ?? "")}` : r.page;
    if (!out[k] || out[k] < r.at) out[k] = r.at;
  }
  return out;
}
function dbScope() {
  try {
    const u = new URL(process.env.DATABASE_URL || "");
    const s2 = `${u.hostname.replace("-pooler", "")}${u.pathname}`;
    let h = 2166136261;
    for (let i = 0; i < s2.length; i++) h = Math.imul(h ^ s2.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
  } catch {
    return "nodb";
  }
}
var cachedContent = unstable_cache(loadContentFromDb, ["clearup-content-v3", dbScope(), process.env.DEPLOY_ID || process.env.VERCEL_DEPLOYMENT_ID || ""], { tags: [CONTENT_TAG], revalidate: 3600 });
async function snapshotContent() {
  const file = process.env.CONTENT_SNAPSHOT;
  if (!file) return null;
  const { readFile } = await import("node:fs/promises");
  return JSON.parse(await readFile(file, "utf8"));
}
async function fetchContent(fresh = false) {
  const snap = await snapshotContent();
  if (snap) return { ...snap, source: "db" };
  if (isDbConfigured()) {
    try {
      const c = process.env.STATIC_EXPORT === "1" || fresh ? await loadContentFromDb() : await cachedContent();
      if (c.sections.length || Object.keys(c.settings).length) return { ...isMultiPage(c) ? c : { ...c, ...fromLegacy(c) }, source: "db" };
    } catch (err) {
      console.warn("[cms] database read failed, using bundled content:", err.message);
    }
  }
  return { ...fromLegacy(seedContent), source: "fallback" };
}
async function fetchRaw(fresh = false) {
  const c = await fetchContent(fresh);
  return snapshotToRaw(c, c.source);
}
async function fetchSitemapData() {
  const c = await fetchContent();
  const t2 = c.pageUpdated ?? {};
  const pages = PAGE_IDS.filter((p) => p === "home" || c.sections.some((s2) => (s2.page || "home") === p && !s2.hidden)).map((p) => ({ slug: p === "home" ? "home" : PAGE_INFO[p].slug, updated: t2[p] ?? c.updatedAt }));
  const cases = caseSlugs(c).map((slug) => ({ slug: `work/${slug}`, updated: t2[`work/${slug}`] ?? c.updatedAt }));
  return { settingsUpdated: c.settingsUpdated, pages: [...pages, ...cases] };
}
function caseSlugs(c) {
  return clientRecords(rawSections(c.sections)).filter((r) => r.hasPage && !r.hidden && typeof r.client?.ar === "string" && r.client.ar.trim() && !/\[[^\]]*\]/.test(r.client.ar)).map((r) => r.slug);
}
export {
  CONTENT_TAG,
  SECTION_KEY,
  SHARED_TYPES,
  buildView,
  caseSlugs,
  fetchContent,
  fetchRaw,
  fetchSitemapData,
  loadContentFromDb,
  loadLegacy,
  localize,
  ownKeys,
  pickSource,
  seedContent,
  sharedSource,
  snapshotToRaw,
  waLink,
  withoutHiddenItems
};

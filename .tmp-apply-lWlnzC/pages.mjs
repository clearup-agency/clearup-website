// src/lib/stories-sample.ts
var ls = (ar, en) => ({ _type: "localeString", ar, en });
var lt = (ar, en) => ({ _type: "localeText", ar, en });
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
var ls2 = (ar, en) => ({ _type: "localeString", ar, en });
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
  ...TEAM_PLACEHOLDERS.map(([ar, en, toAr, toEn], i) => ({ type: "teamSection", page: "*", path: `members.*.name#${i + 1}`, ar: [[ar], toAr], en: [[en], toEn] }))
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
  for (const t of targets(obj, r.path)) {
    const v = t.parent[t.key];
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
        changes.push({ where, field: `${t.label}.${lang}`, from: cur, to: next });
        v[lang] = next;
        break;
      }
    }
  }
}
var OLD_STATS = ["100+", "28", "$4.7M+"];
function heroStat(sections, changes) {
  const hero = sections.find((s) => s.type === "heroSection" && (s.page || "home") === "home");
  const stats = hero?.data?.stats;
  if (!hero || !Array.isArray(stats) || stats.length !== 3) return;
  if (!stats.every((x, i) => x?.v?.ar === OLD_STATS[i] && x?.src === "site")) return;
  const noon = sections.find((s) => s.type === "caseStudy" && s.data?.slug === "al-noon-digital");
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
function homeOrder(sections, changes) {
  const on = (s) => (s.page || "home") === "home";
  let out = sections.slice();
  const teaser = out.find((s) => on(s) && s.type === "servicesTeaserSection");
  if (teaser && !teaser.hidden) {
    teaser.hidden = true;
    changes.push({ where: `home/servicesTeaserSection ${teaser.id}`, field: "hidden", from: false, to: true });
  }
  const idx = (pred) => out.findIndex(pred);
  const proofI = idx((s) => on(s) && s.type === "proofSection");
  const storiesI = idx((s) => on(s) && s.type === "clientStoriesSection");
  if (proofI >= 0 && storiesI > proofI) {
    const [st] = out.splice(storiesI, 1);
    out.splice(proofI, 0, st);
    changes.push({ where: `home/clientStoriesSection ${st.id}`, field: "position", from: "after the testimonials", to: "just before the testimonials" });
  }
  if (!out.some((s) => on(s) && s.type === "faqSection")) {
    const src = out.find((s) => s.page === "services" && s.type === "faqSection");
    const d = src?.data ?? {};
    if (Array.isArray(d.items) && d.items.length) {
      const faq = { id: HOME_FAQ_ID, page: "home", type: "faqSection", hidden: false, data: { ...clone(d), anchor: "faq" } };
      const proof = idx((s) => on(s) && s.type === "proofSection");
      const band = idx((s) => on(s) && s.type === "ctaBandSection");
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
  const sections = clone(c.sections ?? []);
  for (const r of SETTINGS_RULES) applyRule(settings, r, "settings", changes);
  for (const s of sections) {
    const page = s.page || "home";
    for (const r of COPY_RULES) {
      if (r.type !== s.type || r.page !== "*" && r.page !== page) continue;
      applyRule(s.data, r, `${page}/${s.type} ${s.id}`, changes);
    }
  }
  heroStat(sections, changes);
  const ordered = homeOrder(sections, changes);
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
var pageOf = (s) => s.page || "home";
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
  const s = v.trim();
  return !s || /\[[^\]]*\]/.test(s);
};
var filled = (v) => typeof v === "string" && !isPlaceholder(v);
function slugify(s) {
  return String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
var validSlug = (s) => typeof s === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 60;
function uniqueSlugs(rows) {
  const seen = /* @__PURE__ */ new Set();
  return rows.map((r) => {
    if (r.type !== CASE_TYPE) return r;
    const d = r.data;
    const base = validSlug(d.slug) ? d.slug : slugify(d.client?.en || "") || "case";
    let s = base, i = 2;
    while (seen.has(s)) s = `${base}-${i++}`;
    seen.add(s);
    return s === d.slug ? r : { ...r, data: { ...d, slug: s } };
  });
}
var n = 0;
var key = (p) => `k${p}${(++n).toString(16).padStart(4, "0")}`;
var ls3 = (ar, en) => ({ _type: "localeString", ar, en });
var lt2 = (ar, en) => ({ _type: "localeText", ar, en });
var lsk = (ar, en) => ({ ...ls3(ar, en), _key: key("s") });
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
function caseLabels(settings, lang) {
  const set = settings?.caseLabels ?? {};
  return Object.fromEntries(Object.entries(NEW_COPY.caseLabels).map(([k, v]) => {
    const own = set[k];
    const s = typeof own === "string" ? own : own?.[lang];
    return [k, typeof s === "string" && s.trim() ? s : v[lang]];
  }));
}
function fromLegacy(legacy) {
  n = 0;
  const src = (legacy.sections ?? []).filter((s) => pageOf(s) === "home");
  const by = (type) => src.find((s) => s.type === type);
  const data = (type) => clone2(by(type)?.data ?? {});
  const keep = (page, type, patch = {}) => {
    const s = by(type);
    if (!s) return [];
    return [{ id: s.id, page, type, hidden: !!s.hidden, data: { ...clone2(s.data), ...patch } }];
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
  const sections = [];
  sections.push(...keep("home", "heroSection"));
  sections.push(...keep("home", "clientsSection"));
  sections.push(...keep("home", "problemSection"));
  sections.push(...keep("home", "systemSection", { compact: true, more: ls3("\u0627\u0644\u0646\u0638\u0627\u0645 \u0643\u0627\u0645\u0644\u0627\u064B \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A", "The full system & services") }));
  sections.push(row("home", "proofSection", {
    eyebrow: clone2(results.eyebrow) ?? ls3("\u0627\u0644\u0646\u062A\u0627\u0626\u062C", "Results"),
    title: clone2(results.title) ?? ls3("\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u062F\u0639\u0627\u0621.", "Proof before promises."),
    lead: clone2(results.lead) ?? lt2("", ""),
    read: clone2(results.more) ?? ls3("\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629", "See the full story"),
    all: ls3("\u0643\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644", "All our work"),
    limit: 3
  }));
  sections.push(row("home", "clientStoriesSection", sampleClientStories(), "kstorieshome"));
  sections.push(row("home", "servicesTeaserSection", {
    eyebrow: clone2(services.eyebrow) ?? ls3("\u0627\u0644\u062E\u062F\u0645\u0627\u062A", "Services"),
    title: clone2(services.title) ?? ls3("", ""),
    more: ls3("\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0646\u0638\u0627\u0645", "All services & the system")
  }));
  sections.push(band("home"));
  sections.push(head("services", ls3("\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0646\u0638\u0627\u0645", "Services & System"), clone2(hero.system) ?? ls3("The Clear Up System\u2122", "The Clear Up System\u2122"), clone2(hero.lead) ?? lt2("", "")));
  sections.push(...keep("services", "systemSection").map((s) => ({ ...s, id: key("p") })));
  sections.push(...keep("services", "servicesSection"));
  sections.push(...keep("services", "ninetySection"));
  sections.push(...keep("services", "auditSection"));
  sections.push(...keep("services", "faqSection"));
  sections.push(band("services"));
  sections.push(head("work", ls3("\u0623\u0639\u0645\u0627\u0644\u0646\u0627", "Our work"), clone2(stories.title) ?? ls3("", ""), clone2(results.lead) ?? lt2("", "")));
  sections.push(row("work", "clientStoriesSection", { ...sampleClientStories(), clients: [], mirror: true, hint: ls3("", "") }, "kstorieswork"));
  sections.push(row("work", "workIndexSection", { read: clone2(results.more) ?? ls3("\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0635\u0629 \u0643\u0627\u0645\u0644\u0629", "See the full story"), empty: ls3("\u0642\u0635\u0635 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0642\u0631\u064A\u0628\u0627\u064B.", "Client stories coming soon.") }));
  sections.push(...keep("work", "clientsSection").map((s) => ({ ...s, id: key("p") })));
  sections.push(band("work"));
  const members = Array.isArray(founder.members) ? founder.members : [];
  sections.push(head("about", clone2(founder.eyebrow) ?? ls3("\u0645\u0646 \u0646\u062D\u0646", "About"), clone2(hero.kicker) ?? ls3("\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637", "For Courageous CEOs Only"), clone2(founder.body) ?? lt2("", "")));
  sections[sections.length - 1].data.facts = [{ ...ls3("\u0633\u062C\u0644 \u062A\u062C\u0627\u0631\u064A \u0631\u0642\u0645 60784", "Commercial Registration No. 60784"), _key: "kf0001" }, { ...ls3("\u062A\u0623\u0633\u0633\u062A 2023", "Founded 2023"), _key: "kf0002" }];
  sections.push(...keep("about", "founderSection", { members: [], team: ls3("", ""), teamNote: ls3("", "") }));
  sections.push(row("about", "teamSection", {
    eyebrow: clone2(founder.team) ?? ls3("\u0627\u0644\u0641\u0631\u064A\u0642", "Team"),
    title: ls3("\u0627\u0644\u0641\u0631\u064A\u0642", "The team"),
    note: clone2(founder.teamNote) ?? ls3("", ""),
    members: members.map((m) => {
      const [name, role] = String(m?.ar ?? m ?? "").split(/\s*·\s*/);
      const [nameEn, roleEn] = String(m?.en ?? "").split(/\s*·\s*/);
      return { _key: key("m"), _type: "member", name: ls3(name ?? "", nameEn ?? ""), role: ls3(role ?? "", roleEn ?? ""), photo: null };
    })
  }));
  sections.push(row("about", "manifestoSection", {
    kicker: clone2(hero.kicker) ?? ls3("\u0644\u0644\u0631\u0624\u0633\u0627\u0621 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u064A\u0646 \u0627\u0644\u0634\u062C\u0639\u0627\u0646 \u0641\u0642\u0637", "For Courageous CEOs Only"),
    lines: [
      ...Array.isArray(hero.title) ? hero.title.map((t) => ({ ...clone2(t), _key: key("l") })) : [],
      ...settings.footerLine ? [{ ...clone2(settings.footerLine), _key: key("l") }] : []
    ]
  }));
  sections.push(band("about"));
  const ft = Array.isArray(final.title) ? final.title : [];
  sections.push(head("contact", ls3("\u062A\u0648\u0627\u0635\u0644", "Contact"), ls3(ft.map((t) => t?.ar ?? "").join(" "), ft.map((t) => t?.en ?? "").join(" ")), clone2(hero.note) ?? lt2("", "")));
  sections.push(...keep("contact", "finalCtaSection"));
  sections.push(row("contact", "contactInfoSection", {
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
    sections.push(row(CASES, CASE_TYPE, {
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
  return polishContent({ settings, sections: uniqueSlugs(sections) }).content;
}
var isMultiPage = (c) => !!c?.sections?.some((s) => pageOf(s) !== "home" || s.type === CASE_TYPE);
export {
  CASES,
  CASE_TYPE,
  NEW_COPY,
  PAGE_IDS,
  PAGE_INFO,
  caseLabels,
  filled,
  fromLegacy,
  hrefPage,
  isMultiPage,
  isPageId,
  isPlaceholder,
  ls3 as ls,
  lt2 as lt,
  pageOf,
  pagePath,
  resolveHref,
  slugify,
  uniqueSlugs,
  validSlug
};

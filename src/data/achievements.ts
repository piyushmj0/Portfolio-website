export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  detail: string;
  badge?: string;
  url?: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: "codeslayer",
    title: "National Finalist, CodeSlayer2k25",
    category: "Hackathon",
    detail: "Ranked among the top 60 teams nationwide for Paryatak Suraksha, building a real-time tourist safety and threat mitigation platform.",
    badge: "Top 60 Pan-India",
    url: "https://github.com/piyushmj0/codeslayer"
  },
  {
    id: "internit",
    title: "Inter-NIT Table Tennis Athlete",
    category: "Sports",
    detail: "Represented National Institute of Technology Delhi at the prestigious Inter-NIT Sports Meet.",
    badge: "Institute Representative"
  },
  {
    id: "mst-gold",
    title: "Gold Medalist — MST Tournament",
    category: "Athletics",
    detail: "Clinched first place in competitive athletic tournament representing NIT Delhi.",
    badge: "Gold Medal"
  },
  {
    id: "leetcode",
    title: "Competitive Programming & Problem Solving",
    category: "Algorithms",
    detail: "Consistent problem solver on LeetCode focusing on Data Structures, Algorithms, Graphs, Dynamic Programming, and System Design.",
    badge: "Active Practice",
    url: "https://leetcode.com/u/xiaoyan2004/"
  }
];

export interface ProfileData {
  name: string;
  eyebrow: string;
  tagline: {
    prefix: string;
    accent: string;
    suffix: string;
  };
  rotatorRoles: string[];
  proofStrip: string[];
  about: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  resumeUrl: string;
  education: {
    institution: string;
    degree: string;
    expectedYear: string;
    cgpa: string;
  };
}

export const profileData: ProfileData = {
  name: "Piyush Majhi",
  eyebrow: "FINAL-YEAR B.TECH · ECE · NIT DELHI",
  tagline: {
    prefix: "I turn ",
    accent: "noise",
    suffix: " into reliable systems."
  },
  rotatorRoles: [
    "MERN apps",
    "SQL data warehouses",
    "scalable backends",
    "fast interfaces"
  ],
  proofStrip: [
    "TOP 60 · CODESLAYER2K25 · PAN-INDIA",
    "200+ USERS · PREPMIND",
    "+25% LIGHTHOUSE · CODTECH",
    "SQL SERVER · MEDALLION ARCH."
  ],
  about:
    "Final-year ECE student at NIT Delhi. Signals and systems taught me to find structure inside noisy things; I now do that with code: MERN products, SQL Server data warehouses, and the unglamorous parts that make software reliable: security, latency, error handling. Strong CS fundamentals (DSA, OS, DBMS, CN, system design), regular LeetCode practice.",
  email: "piyushmj58@gmail.com",
  githubUrl: "https://github.com/piyushmj0",
  linkedinUrl: "https://lnk.ink/Pmj0044",
  leetcodeUrl: "https://leetcode.com/u/xiaoyan2004/",
  resumeUrl: "https://drive.google.com/file/d/1_ClU0NInOT8a68TqcSTC-JiR-svFpaoe/view?usp=drive_link",
  education: {
    institution: "National Institute of Technology, Delhi",
    degree: "B.Tech, Electronics and Communication Engineering",
    expectedYear: "Expected Graduation: 2027",
    cgpa: "CGPA: 7.1"
  }
};

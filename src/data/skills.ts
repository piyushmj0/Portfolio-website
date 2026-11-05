export interface SkillLayer {
  layer: 'foundations' | 'build' | 'ship';
  layerTitle: string;
  stageMeaning: string;
  badgeTint: 'bronze' | 'silver' | 'gold';
  items: {
    category: string;
    skills: string[];
  }[];
}

export const skillLayers: SkillLayer[] = [
  {
    layer: 'foundations',
    layerTitle: 'Layer 1: Foundations',
    stageMeaning: 'Bronze Layer · Core CS & Principles',
    badgeTint: 'bronze',
    items: [
      {
        category: 'Languages',
        skills: ['C', 'C++', 'JavaScript', 'SQL']
      },
      {
        category: 'Core Fundamentals',
        skills: [
          'Data Structures & Algorithms',
          'System Design',
          'Operating Systems',
          'DBMS',
          'Computer Networks'
        ]
      }
    ]
  },
  {
    layer: 'build',
    layerTitle: 'Layer 2: Build',
    stageMeaning: 'Silver Layer · Full-Stack & Engineering',
    badgeTint: 'silver',
    items: [
      {
        category: 'Web & Backend',
        skills: ['HTML', 'CSS', 'ReactJS', 'ExpressJS', 'Node.js']
      },
      {
        category: 'Data Systems & Storage',
        skills: ['SQL Server', 'MongoDB', 'Redis']
      }
    ]
  },
  {
    layer: 'ship',
    layerTitle: 'Layer 3: Ship',
    stageMeaning: 'Gold Layer · Infrastructure & Delivery',
    badgeTint: 'gold',
    items: [
      {
        category: 'Cloud & DevOps',
        skills: ['AWS', 'Docker', 'Vercel']
      },
      {
        category: 'VCS & Automation',
        skills: ['Git', 'GitHub', 'GitHub Actions', 'VS Code']
      }
    ]
  }
];


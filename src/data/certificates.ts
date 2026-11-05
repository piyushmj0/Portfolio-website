export interface CertificateItem {
  id: string;
  title: string;
  date: string;
  issuer: string;
  imageUrl: string;
}

export const certificatesData: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Responsive Web Design",
    date: "Issued 2023",
    issuer: "freeCodeCamp / Certified Program",
    imageUrl: "https://i.postimg.cc/9Mcw8Qx0/Screenshot-2025-03-18-193238.png"
  },
  {
    id: "cert-2",
    title: "Web Development Training Completion",
    date: "Issued 2023",
    issuer: "Internshala Trainings",
    imageUrl: "https://i.postimg.cc/xTN8Pm0g/Screenshot-2025-03-18-193306.png"
  },
  {
    id: "cert-3",
    title: "SQL with AI Integration",
    date: "Issued June 2025",
    issuer: "AI For Techies",
    imageUrl: "https://i.postimg.cc/XJyNgSWq/Screenshot-2025-06-22-141018.png"
  },
  {
    id: "cert-4",
    title: "UI & UX Design Workshop",
    date: "Issued April 2025",
    issuer: "Design Sprint Community",
    imageUrl: "https://i.postimg.cc/nrJxYXTS/Whats-App-Image-2025-08-30-at-01-46-20-01e17b62.jpg"
  }
];


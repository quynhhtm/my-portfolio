export interface Project {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  teamSize: number;
  tags: string[];
  github: string;
  live: string;
  icon: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: "languages" | "frameworks" | "databases" | "testing";
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  project: string;
  projectDesc: string;
  responsibilities: string[];
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "social-network",
    title: "Social Networking Website",
    role: "Full Stack Developer",
    period: "Jan 2025 – Jun 2025",
    description:
      "Full-featured social media platform với posts, comments, groups, real-time messaging, video calls và livestreaming. Tích hợp AI kiểm duyệt nội dung và hệ thống gợi ý cá nhân hoá.",
    teamSize: 2,
    tags: ["Next.js", "NestJS", "MongoDB", "Socket.IO", "WebRTC", "Python", "Azure AI"],
    github: "https://gitlab.com/socialconnect2",
    live: "",
    icon: "🌐",
    featured: true,
  },
  {
    id: "shoe-ecommerce",
    title: "Shoe-Selling Application",
    role: "Full Stack Developer",
    period: "Mar 2024 – May 2024",
    description:
      "E-commerce platform cho phép người dùng duyệt sản phẩm giày, quản lý giỏ hàng và thanh toán. Tích hợp công cụ admin để quản lý khách hàng và sản phẩm hiệu quả.",
    teamSize: 3,
    tags: ["Java", "SQLite", "Firebase"],
    github: "https://github.com/quynhhtm/Shopping.git",
    live: "",
    icon: "👟",
    featured: true,
  },
  {
    id: "alo-hcmute",
    title: "AloHcmute Social Networking Site",
    role: "Full Stack Developer",
    period: "Oct 2023 – Dec 2023",
    description:
      "Mạng xã hội với đăng ký tài khoản, đăng bài, bình luận, tạo nhóm và nhắn tin. Công cụ admin quản lý nội dung vi phạm và tài khoản người dùng.",
    teamSize: 4,
    tags: ["Spring Boot", "Thymeleaf", "Bootstrap", "JPA", "SQL Server"],
    github: "https://github.com/quynhhtm/ALOHCMUTE.git",
    live: "",
    icon: "💬",
    featured: true,
  },
];

export const skills: Skill[] = [
  { name: "Java", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "TypeScript", category: "languages" },
  { name: "C#", category: "languages" },
  { name: "C/C++", category: "languages" },
  { name: "Spring Boot", category: "frameworks" },
  { name: "Next.js", category: "frameworks" },
  { name: "NestJS", category: "frameworks" },
  { name: ".NET", category: "frameworks" },
  { name: "SQL Server", category: "databases" },
  { name: "MySQL", category: "databases" },
  { name: "MongoDB", category: "databases" },
  { name: "PostgreSQL", category: "databases" },
  { name: "Firebase", category: "databases" },
  { name: "Manual Testing", category: "testing" },
  { name: "Test Case Design", category: "testing" },
  { name: "Jira", category: "testing" },
];

export const experiences: Experience[] = [
  {
    company: "VNA International Technology JSC",
    role: "Backend Developer Intern",
    period: "Jul 2024 – Sep 2024",
    project: "DTI Digital Conversion System",
    projectDesc:
      "Platform hỗ trợ chuyển đổi số cho tổ chức: quản lý người dùng, xác thực bảo mật và quản lý phòng ban theo cấp bậc.",
    responsibilities: [
      "Thiết kế và phát triển backend với NestJS theo kiến trúc module hoá.",
      "Triển khai xác thực OAuth (Google) và phân quyền RBAC.",
      "Tích hợp email service cho onboarding và khôi phục mật khẩu.",
      "Mô hình hoá PostgreSQL cho cấu trúc dữ liệu phân cấp tỉnh–tổ chức–phòng ban.",
    ],
    tags: ["NestJS", "PostgreSQL", "OAuth 2.0", "Email Integration"],
  },
];

export const education = {
  major: "Information Technology",
  gpa: "3.58 / 4.0",
  school: "HCMC University of Technology and Education",
  period: "Sep 2021 – Sep 2025",
};

export const personalInfo = {
  name: "Trinh Manh Quynh",
  role: "Software Engineer",
  bio: "Full-stack developer với kinh nghiệm xây dựng web application từ e-commerce đến mạng xã hội. Đam mê backend architecture, real-time systems và tích hợp AI.",
  email: "manhquynh999@gmail.com",
  phone: "(+84) 300 816 477",
  github: "https://github.com/quynhhtm",
  linkedin: "",
  stats: {
    projects: "3+",
    gpa: "3.58",
    experience: "3mo",
  },
};

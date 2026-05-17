export type Locale = "vi" | "en";

export const translations = {
  vi: {
    nav: {
      about: "giới thiệu",
      projects: "dự án",
      experience: "kinh nghiệm",
      skills: "kỹ năng",
      contact: "liên hệ",
      resume: "resume.pdf",
    },
    hero: {
      badge: "GPA",
      role: "KỸ SƯ PHẦN MỀM",
      bio: "Full-stack developer với kinh nghiệm xây dựng web application từ e-commerce đến mạng xã hội. Đam mê backend architecture, real-time systems và tích hợp AI.",
      viewProjects: "Xem Dự Án →",
      contact: "Liên hệ",
      statLabels: {
        projects: "DỰ ÁN",
        gpa: "GPA",
        experience: "THỰC TẬP",
      },
    },
    projects: {
      sectionTitle: "DỰ ÁN NỔI BẬT",
      total: "tổng cộng",
      role: "Vai trò",
      teamSize: "nhóm",
    },
    experience: {
      sectionTitle: "KINH NGHIỆM & HỌC VẤN",
      workTitle: "KINH NGHIỆM LÀM VIỆC",
      eduTitle: "HỌC VẤN",
      project: "Dự án",
      gpaLabel: "trên thang 4.0",
    },
    skills: {
      sectionTitle: "KỸ NĂNG KỸ THUẬT",
      categories: {
        languages: "Ngôn ngữ lập trình",
        frameworks: "Framework & Thư viện",
        databases: "Cơ sở dữ liệu",
        testing: "Kiểm thử & Công cụ",
      },
    },
    contact: {
      sectionTitle: "LIÊN HỆ",
      heading: "Hợp tác cùng nhau?",
      sub: "Sẵn sàng cho cơ hội full-time & freelance",
      builtWith: "được xây dựng với",
      deployedOn: "triển khai trên",
    },
    projects_data: {
      "social-network": {
        description:
          "Mạng xã hội đầy đủ tính năng với bài đăng, bình luận, nhóm, nhắn tin thời gian thực, gọi video và livestreaming. Tích hợp AI kiểm duyệt nội dung và hệ thống gợi ý cá nhân hoá.",
      },
      "shoe-ecommerce": {
        description:
          "Nền tảng thương mại điện tử cho phép người dùng duyệt sản phẩm giày, quản lý giỏ hàng và thanh toán. Tích hợp công cụ admin để quản lý khách hàng và sản phẩm hiệu quả.",
      },
      "alo-hcmute": {
        description:
          "Mạng xã hội với đăng ký tài khoản, đăng bài, bình luận, tạo nhóm và nhắn tin. Công cụ admin quản lý nội dung vi phạm và tài khoản người dùng.",
      },
    },
    experience_data: {
      role: "Thực tập sinh Backend Developer",
      projectDesc:
        "Nền tảng hỗ trợ chuyển đổi số cho tổ chức: quản lý người dùng, xác thực bảo mật và quản lý phòng ban theo cấp bậc.",
      responsibilities: [
        "Thiết kế và phát triển backend với NestJS theo kiến trúc module hoá.",
        "Triển khai xác thực OAuth (Google) và phân quyền RBAC.",
        "Tích hợp email service cho onboarding và khôi phục mật khẩu.",
        "Mô hình hoá PostgreSQL cho cấu trúc dữ liệu phân cấp tỉnh–tổ chức–phòng ban.",
      ],
    },
    education_data: {
      major: "Công nghệ Thông tin",
    },
  },
  en: {
    nav: {
      about: "about",
      projects: "projects",
      experience: "experience",
      skills: "skills",
      contact: "contact",
      resume: "resume.pdf",
    },
    hero: {
      badge: "GPA",
      role: "SOFTWARE ENGINEER",
      bio: "Full-stack developer experienced in building web applications from e-commerce to social networks. Passionate about backend architecture, real-time systems, and AI integration.",
      viewProjects: "View Projects →",
      contact: "Contact",
      statLabels: {
        projects: "PROJECTS",
        gpa: "GPA",
        experience: "INTERNSHIP",
      },
    },
    projects: {
      sectionTitle: "FEATURED PROJECTS",
      total: "total",
      role: "Role",
      teamSize: "team",
    },
    experience: {
      sectionTitle: "EXPERIENCE & EDUCATION",
      workTitle: "WORK EXPERIENCE",
      eduTitle: "EDUCATION",
      project: "Project",
      gpaLabel: "out of 4.0",
    },
    skills: {
      sectionTitle: "TECHNICAL SKILLS",
      categories: {
        languages: "Programming Languages",
        frameworks: "Frameworks & Libraries",
        databases: "Databases",
        testing: "Testing & Tools",
      },
    },
    contact: {
      sectionTitle: "CONTACT",
      heading: "Let's work together?",
      sub: "Open to full-time & freelance opportunities",
      builtWith: "built with",
      deployedOn: "deployed on",
    },
    projects_data: {
      "social-network": {
        description:
          "Full-featured social media platform with posts, comments, groups, real-time messaging, video calls and livestreaming. Integrated AI for content moderation and a personalized recommendation system.",
      },
      "shoe-ecommerce": {
        description:
          "E-commerce platform enabling users to browse shoe products, manage carts, and process payments. Implemented admin tools for efficient customer and product management.",
      },
      "alo-hcmute": {
        description:
          "Social networking platform with user registration, status posting, commenting, group creation, and messaging. Admin tools for managing reported content and accounts.",
      },
    },
    experience_data: {
      role: "Backend Developer Intern",
      projectDesc:
        "A platform designed to facilitate digital transformation for organizations by providing robust user management, secure authentication, and hierarchical department management.",
      responsibilities: [
        "Designed and developed the backend architecture using NestJS for a modular and efficient system.",
        "Implemented secure OAuth (Google) authentication and role-based access control (RBAC).",
        "Integrated email services for seamless user onboarding and password recovery workflows.",
        "Modeled and managed the PostgreSQL database to support complex hierarchical data structures.",
      ],
    },
    education_data: {
      major: "Information Technology",
    },
  },
} as const;

export type Translations = typeof translations.vi;

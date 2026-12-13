export type Locale = "vi" | "en";

export interface PortfolioContent {
  skipToContent: string;
  brandName: string;
  githubUrl: string;
  githubHandle: string;
  nav: {
    about: string;
    focus: string;
    projects: string;
    contact: string;
    githubLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    status: string;
    greeting: string;
    name: string;
    headline: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    snapshotTitle: string;
    snapshotGithubLabel: string;
    snapshot: {
      label: string;
      value: string;
    }[];
  };
  about: {
    index: string;
    label: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: {
      title: string;
      detail: string;
    }[];
  };
  focus: {
    index: string;
    label: string;
    title: string;
    areas: {
      number: string;
      title: string;
      detail: string;
    }[];
    stackTitle: string;
    stackRows: {
      group: string;
      tools: string[];
    }[];
  };
  projects: {
    index: string;
    label: string;
    title: string;
    intro: string;
    featured: {
      badge: string;
      name: string;
      tagline: string;
      summary: string;
      highlights: {
        title: string;
        detail: string;
      }[];
      expandLabel: string;
      collapseLabel: string;
      architectureTitle: string;
      architectureSteps: {
        step: string;
        title: string;
        detail: string;
      }[];
      stackLabel: string;
      stack: string[];
    };
    moreOnGithubLabel: string;
  };
  contact: {
    index: string;
    label: string;
    title: string;
    body: string;
    note: string;
    githubCta: string;
    copyCta: string;
    copiedCta: string;
    meta: {
      label: string;
      value: string;
    }[];
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Locale, PortfolioContent> = {
  vi: {
    skipToContent: "Chuyển tới nội dung chính",
    brandName: "Nguyễn Tấn Tài",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "Về tôi",
      focus: "Chuyên môn",
      projects: "Dự án",
      contact: "Liên hệ",
      githubLabel: "GitHub",
      menuOpen: "Mở menu điều hướng",
      menuClose: "Đóng menu điều hướng",
    },
    hero: {
      status: "TP. Hồ Chí Minh · Sẵn sàng cho cơ hội mới & hợp tác",
      greeting: "Xin chào, tôi là",
      name: "Nguyễn Tấn Tài.",
      headline:
        "Kỹ sư sản phẩm Full-Stack & AI-Native — tôi biến ý tưởng và bản mẫu thành ứng dụng web vận hành bền vững.",
      bio: "Hằng ngày tôi trực tiếp thiết kế kiến trúc và viết mã xuyên suốt từ giao diện, API đến cơ sở dữ liệu bằng Next.js, TypeScript, Node.js và PostgreSQL. Tôi vừa xây dựng sản phẩm web mới từ đầu, vừa chuẩn hóa các ứng dụng dựng nhanh bằng AI để sẵn sàng phục vụ người dùng thật.",
      primaryCta: "Đọc thêm về tôi",
      secondaryCta: "Xem GitHub",
      snapshotTitle: "Hồ sơ nhanh",
      snapshotGithubLabel: "GitHub",
      snapshot: [
        { label: "Vai trò", value: "Full-Stack & AI-Native Engineer" },
        { label: "Địa điểm", value: "TP. Hồ Chí Minh (GMT+7)" },
        { label: "Hợp tác", value: "Full-time Remote · Dự án sản phẩm" },
        { label: "Công nghệ chính", value: "Next.js · TypeScript · PostgreSQL" },
        { label: "Ngôn ngữ", value: "Tiếng Việt · English" },
      ],
    },
    about: {
      index: "01",
      label: "Về tôi",
      title: "Tôi là ai và đang tập trung vào điều gì",
      paragraphs: [
        "Tôi làm việc theo hướng kỹ sư sản phẩm toàn diện (end-to-end): từ lúc phác thảo luồng người dùng, thiết kế bảng dữ liệu cho tới khi đóng gói và đưa hệ thống lên server chạy ổn định. Điều tôi quan tâm nhất không phải là một bản demo nhìn bắt mắt trong vài phút, mà là ứng dụng có giữ được sự chính xác và tin cậy khi có người dùng và giao dịch thật hay không.",
        "Với sự hỗ trợ của các công cụ AI hiện nay, tốc độ dựng giao diện hay bản mẫu ban đầu đã nhanh hơn rất nhiều. Nhưng phần quyết định một sản phẩm có sống được ở môi trường production hay không vẫn nằm ở nền tảng kỹ thuật: ranh giới phân quyền dữ liệu, xử lý webhook thanh toán không trùng lặp, luồng tải tệp an toàn và bộ kiểm thử để tự tin thay đổi về sau.",
        "Hiện tôi sinh sống tại TP. Hồ Chí Minh, làm việc linh hoạt theo múi giờ Việt Nam và quốc tế. Tôi đang tìm kiếm cơ hội đồng hành dài hạn ở vị trí Full-Stack / Product Engineer (Remote hoặc tại TP. HCM), đồng thời nhận hợp tác phát triển MVP hoặc nâng cấp các codebase cần gia cố chuẩn production.",
      ],
      principlesTitle: "Cách tôi làm việc",
      principles: [
        {
          title: "Dữ liệu & bảo mật đi trước giao diện",
          detail:
            "Tôi luôn chốt cấu trúc PostgreSQL, ràng buộc giao dịch và phân quyền sở hữu dữ liệu (RLS/ownership checks) trước khi nối sâu vào tầng UI.",
        },
        {
          title: "Mã nguồn rõ ràng, dễ bàn giao",
          detail:
            "Tôi ưu tiên TypeScript chặt chẽ, tách biệt cấu trúc sạch sẽ và viết sẵn kiểm thử tự động (node:test, Playwright) để đội ngũ kế tiếp dễ tiếp quản.",
        },
        {
          title: "Tốc độ từ AI, kiểm chứng bằng kỹ thuật",
          detail:
            "Tôi tận dụng AI để tăng tốc triển khai các lát cắt tính năng, nhưng mọi quyết định về kiến trúc, bảo mật và hiệu năng đều được rà soát và kiểm chứng thủ công.",
        },
      ],
    },
    focus: {
      index: "02",
      label: "Chuyên môn",
      title: "Những bài toán tôi làm tốt nhất",
      areas: [
        {
          number: "01",
          title: "Xây dựng SaaS & Web App từ 0 đến Production",
          detail:
            "Tôi phụ trách trọn vẹn vòng đời phát triển một sản phẩm web: thiết kế kiến trúc Next.js App Router, React 19, TypeScript, API Node.js và cơ sở dữ liệu PostgreSQL hoặc Supabase cho đến lúc chạy thật.",
        },
        {
          number: "02",
          title: "Chuẩn hóa & gia cố mã nguồn dựng bằng AI",
          detail:
            "Tôi kiểm tra và tái cấu trúc các ứng dụng tạo nhanh từ Lovable, Bolt, Cursor hoặc Claude: rà soát bảo mật DB/RLS, vá lỗ hổng phân quyền API, xử lý race condition thanh toán, dọn sạch repo và cấu hình deploy ổn định.",
        },
        {
          number: "03",
          title: "Luồng nghiệp vụ phức tạp, thanh toán & vận hành",
          detail:
            "Tôi xử lý các bài toán thực tế như đối soát webhook Stripe và payOS VietQR an toàn, stream tệp và PDF dung lượng lớn, xây công cụ quản trị nội bộ, đóng gói Docker/Caddy, giám sát Sentry và kiểm thử Playwright/node:test.",
        },
      ],
      stackTitle: "Công nghệ sử dụng thường xuyên",
      stackRows: [
        {
          group: "Frontend",
          tools: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "PDF.js / Three.js",
          ],
        },
        {
          group: "Backend & Dữ liệu",
          tools: [
            "Node.js",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "REST APIs",
            "File Streams",
          ],
        },
        {
          group: "Xác thực & Thanh toán",
          tools: [
            "Stripe Webhooks",
            "payOS VietQR",
            "OTP Auth",
            "Cloudflare Turnstile",
            "OAuth / RBAC",
          ],
        },
        {
          group: "Hạ tầng & Kiểm thử",
          tools: [
            "Vercel",
            "Docker Compose",
            "Caddy HTTPS",
            "Playwright",
            "node:test",
            "Sentry",
          ],
        },
      ],
    },
    projects: {
      index: "03",
      label: "Dự án",
      title: "Sản phẩm thực tế tiêu biểu",
      intro:
        "Một dự án cụ thể thể hiện cách tôi giải quyết bài toán từ giao diện, dữ liệu đến thanh toán và triển khai.",
      featured: {
        badge: "Full-Stack SaaS · Tự thiết kế & xây dựng",
        name: "ChốtMẫu",
        tagline:
          "Hệ thống duyệt maket PDF, khóa bản in & thu cọc VietQR cho xưởng in ấn",
        summary:
          "Tôi xây dựng ChốtMẫu để giải quyết tình trạng sai sót tốn kém khi các xưởng in và làm bảng hiệu duyệt file qua tin nhắn rời rạc. Thay vì gửi ảnh qua lại, xưởng gửi một đường link để khách xem PDF nhiều trang, chạm ghim vị trí cần sửa, ký tay khóa phiên bản cuối và đặt cọc qua VietQR.",
        highlights: [
          {
            title: "Duyệt PDF & khóa bản in",
            detail:
              "Hiển thị PDF nhiều trang với pdfjs-dist, ghim tọa độ ghi chú trực tiếp, xem trước bề mặt bằng Three.js và ký tay khóa cứng revision trước khi in.",
          },
          {
            title: "Thanh toán & bảo mật",
            detail:
              "Tích hợp @payos/node VietQR webhook đối soát chống ghi nhận trùng, xác thực OTP kết hợp Cloudflare Turnstile và stream tệp có kiểm soát backpressure.",
          },
          {
            title: "Vận hành & kiểm thử",
            detail:
              "Lưu trữ PostgreSQL kèm script sao lưu, đóng gói Docker Compose với Caddy HTTPS, theo dõi lỗi qua Sentry và kiểm thử tự động bằng node:test cùng Playwright E2E.",
          },
        ],
        expandLabel: "Xem kiến trúc & công nghệ chi tiết",
        collapseLabel: "Thu gọn chi tiết kỹ thuật",
        architectureTitle: "Luồng kiến trúc hệ thống",
        architectureSteps: [
          {
            step: "01",
            title: "Giao diện duyệt",
            detail: "React 19 + Vite + pdfjs-dist + Three.js",
          },
          {
            step: "02",
            title: "API & Xác thực",
            detail: "Node.js TypeScript + OTP + Turnstile",
          },
          {
            step: "03",
            title: "PostgreSQL & Stream",
            detail: "PostgreSQL (pg) + file stream backpressure",
          },
          {
            step: "04",
            title: "payOS & Sentry",
            detail: "@payos/node VietQR webhook + Sentry",
          },
          {
            step: "05",
            title: "Docker, Caddy & QA",
            detail: "Docker Compose + Caddy HTTPS + Playwright & node:test",
          },
        ],
        stackLabel: "Công nghệ trong dự án",
        stack: [
          "React 19",
          "TypeScript",
          "Vite",
          "Node.js",
          "PostgreSQL",
          "@payos/node",
          "pdfjs-dist",
          "Three.js",
          "GSAP",
          "Cloudflare Turnstile",
          "Docker & Caddy",
          "Sentry",
          "Playwright & node:test",
        ],
      },
      moreOnGithubLabel: "Xem thêm mã nguồn và các dự án khác trên GitHub",
    },
    contact: {
      index: "04",
      label: "Liên hệ",
      title: "Kết nối cho công việc hoặc dự án mới",
      body: "Tôi luôn cởi mở trao đổi về các vị trí Full-Stack / Product Engineer (Remote hoặc TP. Hồ Chí Minh), cũng như hợp tác xây dựng MVP hoặc nâng cấp ứng dụng sẵn sàng chạy thật.",
      note: "Bạn có thể xem mã nguồn trực tiếp trên GitHub hoặc sao chép liên kết hồ sơ này để gửi nhanh cho đội ngũ của mình.",
      githubCta: "Mở GitHub",
      copyCta: "Sao chép link hồ sơ",
      copiedCta: "Đã sao chép link",
      meta: [
        { label: "Địa điểm", value: "TP. Hồ Chí Minh, Việt Nam" },
        { label: "Múi giờ", value: "GMT+7" },
        { label: "Trạng thái", value: "Sẵn sàng trao đổi" },
      ],
    },
    footer: {
      copyright: "Nguyễn Tấn Tài · Hồ sơ cá nhân",
      backToTop: "Lên đầu trang",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    brandName: "Nguyen Tan Tai",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "About",
      focus: "Focus",
      projects: "Projects",
      contact: "Contact",
      githubLabel: "GitHub",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    hero: {
      status: "Ho Chi Minh City · Open to roles & collaborations",
      greeting: "Hello, I'm",
      name: "Nguyen Tan Tai.",
      headline:
        "Full-Stack & AI-Native Product Engineer — I turn product ideas and prototypes into durable web software.",
      bio: "Every day I design architecture and write code end-to-end across UI, APIs, and databases using Next.js, TypeScript, Node.js, and PostgreSQL. I build new web products from scratch and harden AI-generated prototypes so they hold up in real production use.",
      primaryCta: "Read about me",
      secondaryCta: "View GitHub",
      snapshotTitle: "At a Glance",
      snapshotGithubLabel: "GitHub",
      snapshot: [
        { label: "Role", value: "Full-Stack & AI-Native Engineer" },
        { label: "Location", value: "Ho Chi Minh City (GMT+7)" },
        { label: "Availability", value: "Full-time Remote · Product Contracts" },
        { label: "Core Stack", value: "Next.js · TypeScript · PostgreSQL" },
        { label: "Languages", value: "Vietnamese · English" },
      ],
    },
    about: {
      index: "01",
      label: "About",
      title: "Who I am and what I focus on",
      paragraphs: [
        "I work as an end-to-end product engineer—moving from user flows and database schema design through API implementation, deployment, and production verification. What matters most to me isn't a quick surface demo, but software that stays accurate and dependable when real users and real transactions hit it.",
        "AI tooling has made drafting initial screens and prototypes dramatically faster. Even so, whether a product survives production still comes down to engineering fundamentals: strict data access boundaries, idempotent payment webhooks, backpressure-safe file handling, and a clean repository a team can maintain.",
        "I'm based in Ho Chi Minh City and collaborate across local and international timezones. I'm open to long-term Full-Stack / Product Engineer roles (Remote or Ho Chi Minh City) as well as focused partnerships to ship new MVPs or harden existing codebases.",
      ],
      principlesTitle: "How I work",
      principles: [
        {
          title: "Data & security before UI wiring",
          detail:
            "I define PostgreSQL schemas, transactional locks, and ownership boundaries (RLS and server-side checks) before building out interface layers.",
        },
        {
          title: "Handover-ready TypeScript & automated checks",
          detail:
            "I keep repositories strictly typed, modular, and backed by automated API and browser tests (node:test, Playwright) so any engineer can step in smoothly.",
        },
        {
          title: "AI-assisted speed paired with manual verification",
          detail:
            "I use AI to accelerate vertical slices while reviewing architecture, edge cases, secrets isolation, and performance constraints by hand.",
        },
      ],
    },
    focus: {
      index: "02",
      label: "Focus",
      title: "Where I contribute most",
      areas: [
        {
          number: "01",
          title: "0-to-1 SaaS & Web Applications",
          detail:
            "I take web products from early technical specs to live deployment using Next.js App Router, React 19, TypeScript, Node.js, and PostgreSQL or Supabase.",
        },
        {
          number: "02",
          title: "Hardening AI-Generated Codebases",
          detail:
            "I audit and stabilize applications drafted with Lovable, Bolt, Cursor, or Claude—fixing database RLS rules, API authorization gaps, billing race conditions, and deployment setups.",
        },
        {
          number: "03",
          title: "Complex Workflows, Billing & Production Ops",
          detail:
            "I build resilient Stripe and payOS VietQR webhook flows, streaming pipelines for large PDFs and media, internal admin tools, Docker/Caddy deployments, Sentry monitoring, and Playwright/node:test suites.",
        },
      ],
      stackTitle: "Core Technical Stack",
      stackRows: [
        {
          group: "Frontend",
          tools: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "PDF.js / Three.js",
          ],
        },
        {
          group: "Backend & Data",
          tools: [
            "Node.js",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "REST APIs",
            "File Streams",
          ],
        },
        {
          group: "Auth & Payments",
          tools: [
            "Stripe Webhooks",
            "payOS VietQR",
            "OTP Auth",
            "Cloudflare Turnstile",
            "OAuth / RBAC",
          ],
        },
        {
          group: "Infra & QA",
          tools: [
            "Vercel",
            "Docker Compose",
            "Caddy HTTPS",
            "Playwright",
            "node:test",
            "Sentry",
          ],
        },
      ],
    },
    projects: {
      index: "03",
      label: "Selected Work",
      title: "Representative Production Work",
      intro:
        "A concrete example of how I take a real workflow from UI and database design to billing and deployment.",
      featured: {
        badge: "Full-Stack SaaS · End-to-End Build",
        name: "ChốtMẫu",
        tagline:
          "Multi-page PDF proofing, revision lock & VietQR deposit SaaS for print studios",
        summary:
          "I built ChốtMẫu to eliminate costly misprints caused by scattered proof approvals in chat threads. Print shops share one link where clients inspect multi-page PDFs, pin exact edit coordinates, sign to freeze the final revision, and pay VietQR deposits.",
        highlights: [
          {
            title: "PDF proofing & revision lock",
            detail:
              "Multi-page PDF rendering via pdfjs-dist, coordinate-pinned feedback, Three.js preview surface, and hand-drawn sign-off that locks the print version.",
          },
          {
            title: "Billing & security",
            detail:
              "Idempotent @payos/node VietQR deposit webhooks, OTP verification paired with Cloudflare Turnstile, and backpressure-safe file streaming.",
          },
          {
            title: "Operations & testing",
            detail:
              "PostgreSQL persistence with backup scripts, Docker Compose behind Caddy HTTPS, Sentry error tracking, and automated node:test + Playwright E2E specs.",
          },
        ],
        expandLabel: "Inspect architecture & stack",
        collapseLabel: "Hide technical details",
        architectureTitle: "System Architecture",
        architectureSteps: [
          {
            step: "01",
            title: "Proof UI",
            detail: "React 19 + Vite + pdfjs-dist + Three.js",
          },
          {
            step: "02",
            title: "API & Auth",
            detail: "Node.js TypeScript + OTP + Turnstile",
          },
          {
            step: "03",
            title: "PostgreSQL & Streams",
            detail: "PostgreSQL (pg) + file stream backpressure",
          },
          {
            step: "04",
            title: "payOS & Sentry",
            detail: "@payos/node VietQR webhook + Sentry",
          },
          {
            step: "05",
            title: "Docker, Caddy & QA",
            detail: "Docker Compose + Caddy HTTPS + Playwright & node:test",
          },
        ],
        stackLabel: "Project Stack",
        stack: [
          "React 19",
          "TypeScript",
          "Vite",
          "Node.js",
          "PostgreSQL",
          "@payos/node",
          "pdfjs-dist",
          "Three.js",
          "GSAP",
          "Cloudflare Turnstile",
          "Docker & Caddy",
          "Sentry",
          "Playwright & node:test",
        ],
      },
      moreOnGithubLabel: "Explore more code and repositories on GitHub",
    },
    contact: {
      index: "04",
      label: "Contact",
      title: "Let's talk about a role or project",
      body: "I'm open to Full-Stack / Product Engineer roles (Remote or Ho Chi Minh City) as well as focused collaborations to build MVPs or harden production apps.",
      note: "Review my public repositories on GitHub or copy this portfolio link to share directly with your team.",
      githubCta: "Open GitHub",
      copyCta: "Copy Profile Link",
      copiedCta: "Profile Link Copied",
      meta: [
        { label: "Location", value: "Ho Chi Minh City, Vietnam" },
        { label: "Timezone", value: "GMT+7" },
        { label: "Status", value: "Open to opportunities" },
      ],
    },
    footer: {
      copyright: "Nguyen Tan Tai · Personal Portfolio",
      backToTop: "Back to top",
    },
  },
};

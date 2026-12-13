export type Locale = "en" | "vi";

export interface PinNote {
  id: number;
  xPercent: number;
  yPercent: number;
  label: string;
  author: string;
  note: string;
  status: string;
}

export interface PortfolioContent {
  skipToContent: string;
  brandName: string;
  githubUrl: string;
  nav: {
    caseStudy: string;
    services: string;
    workflow: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
    factStrip: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  inspector: {
    title: string;
    tabs: {
      id: "proof" | "security" | "ops";
      label: string;
    }[];
    proof: {
      badge: string;
      heading: string;
      steps: { label: string; detail: string; state: string }[];
      toggleAction: string;
      lockedMessage: string;
    };
    security: {
      badge: string;
      heading: string;
      checks: { label: string; detail: string }[];
    };
    ops: {
      badge: string;
      heading: string;
      items: { key: string; value: string }[];
    };
  };
  caseStudy: {
    eyebrow: string;
    title: string;
    summary: string;
    viewToggleLabel: string;
    views: {
      id: "proof" | "ops";
      label: string;
    }[];
    proofMock: {
      docTitle: string;
      versionTag: string;
      hint: string;
      pins: PinNote[];
      signLabel: string;
      signedLabel: string;
      signAction: string;
    };
    opsMock: {
      heading: string;
      rows: {
        orderCode: string;
        stage: string;
        payment: string;
        integrity: string;
      }[];
      streamNote: string;
    };
    pillars: {
      title: string;
      body: string;
      tag: string;
    }[];
    architectureTitle: string;
    architectureNodes: {
      step: string;
      title: string;
      detail: string;
    }[];
    stackLabel: string;
    stack: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      index: string;
      title: string;
      summary: string;
      deliverables: string[];
    }[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    steps: {
      number: string;
      title: string;
      detail: string;
    }[];
    stackTitle: string;
    stackGroups: {
      group: string;
      tools: string[];
    }[];
  };
  closing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    githubCta: string;
    copyCta: string;
    copiedCta: string;
  };
  footer: {
    name: string;
    role: string;
    location: string;
    githubLabel: string;
  };
}

export const CONTENT: Record<Locale, PortfolioContent> = {
  en: {
    skipToContent: "Skip to main content",
    brandName: "Nguyen Tan Tai",
    githubUrl: "https://github.com/giovotam2491",
    nav: {
      caseStudy: "Case Study",
      services: "Capabilities",
      workflow: "Workflow",
      cta: "View GitHub",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    hero: {
      eyebrow: "Full-Stack & AI-Native Product Engineer · Ho Chi Minh City",
      h1: "Production SaaS MVPs built with Next.js, TypeScript, and PostgreSQL.",
      subtitle:
        "I ship web applications from zero to live deployment and harden AI-generated prototypes so auth, database security, payments, and file pipelines hold up in real use.",
      factStrip: [
        "Next.js App Router",
        "React 19",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Stripe & payOS",
      ],
      primaryCta: "Inspect ChốtMẫu Case Study",
      secondaryCta: "Open GitHub Profile",
    },
    inspector: {
      title: "Production Readiness Checklist",
      tabs: [
        { id: "proof", label: "Proof Flow" },
        { id: "security", label: "Security & Data" },
        { id: "ops", label: "Production Ops" },
      ],
      proof: {
        badge: "ChốtMẫu Workflow",
        heading: "Single-link approval to locked print job",
        steps: [
          {
            label: "01. Pin & Annotate",
            detail: "Client taps PDF pages or artwork directly via share link",
            state: "Verified",
          },
          {
            label: "02. Signature Lock",
            detail: "Hand-drawn approval freezes revision hash before production",
            state: "Locked",
          },
          {
            label: "03. Deposit Webhook",
            detail: "payOS VietQR webhook reconciles deposit idempotently",
            state: "Paid",
          },
        ],
        toggleAction: "Simulate Lock Check",
        lockedMessage: "Revision locked & deposit state verified.",
      },
      security: {
        badge: "Hardening Layer",
        heading: "What changes after an AI prototype",
        checks: [
          {
            label: "Ownership & Access Boundaries",
            detail: "Strict tenant/upload ownership checks and PostgreSQL RLS rules",
          },
          {
            label: "OTP & Bot Protection",
            detail: "OTP verification paired with Cloudflare Turnstile on public routes",
          },
          {
            label: "Upload Backpressure",
            detail: "Streaming file responses and backpressure-safe media ingestion",
          },
          {
            label: "Server-Only Secrets",
            detail: "Payment keys and DB credentials isolated from client bundles",
          },
        ],
      },
      ops: {
        badge: "Deployment Stack",
        heading: "Containerized shipping & automated QA",
        items: [
          { key: "Runtime", value: "Node.js + TypeScript ESM" },
          { key: "Database", value: "PostgreSQL (pg) + snapshot backups" },
          { key: "Edge & TLS", value: "Docker Compose + Caddy HTTPS" },
          { key: "Verification", value: "node:test + Playwright E2E + Sentry" },
        ],
      },
    },
    caseStudy: {
      eyebrow: "Flagship Case Study",
      title: "ChốtMẫu — Proof Approval, Production Lock & VietQR Billing SaaS",
      summary:
        "Built for print and signage studios where costly misprints happen over messy chat threads. Shops send one proof link: customers pin edits on multi-page PDFs or artwork, sign to freeze the print revision, and pay VietQR deposits automatically.",
      viewToggleLabel: "Switch product view",
      views: [
        { id: "proof", label: "Client Proof Link" },
        { id: "ops", label: "Order & payOS Deposit" },
      ],
      proofMock: {
        docTitle: "STOREFRONT-SIGNAGE-V3.PDF",
        versionTag: "Rev 03 · 300 DPI",
        hint: "Select any pin on the proof sheet to inspect revision notes.",
        pins: [
          {
            id: 1,
            xPercent: 24,
            yPercent: 32,
            label: "Header Contrast",
            author: "Client Review",
            note: "Increase storefront logo contrast against brushed aluminum backing.",
            status: "Resolved in Rev 03",
          },
          {
            id: 2,
            xPercent: 68,
            yPercent: 48,
            label: "Dimension Spec",
            author: "Production Lead",
            note: "Confirmed 240cm x 90cm bleed margin before CNC cut.",
            status: "Approved",
          },
          {
            id: 3,
            xPercent: 46,
            yPercent: 74,
            label: "QR Placement",
            author: "Client Review",
            note: "Keep payment QR bottom-right with 12mm quiet zone.",
            status: "Locked for Print",
          },
        ],
        signLabel: "Awaiting customer signature",
        signedLabel: "Revision Rev 03 signed & locked",
        signAction: "Toggle Sign-off Preview",
      },
      opsMock: {
        heading: "Production Queue & Webhook Verification",
        rows: [
          {
            orderCode: "CM-2026-104",
            stage: "Revision Locked (Signed)",
            payment: "payOS VietQR · Settled",
            integrity: "Webhook verified",
          },
          {
            orderCode: "CM-2026-105",
            stage: "Multi-page PDF Proofing",
            payment: "Deposit Link Active",
            integrity: "Turnstile guarded",
          },
          {
            orderCode: "CM-2026-106",
            stage: "Artwork Streaming Ready",
            payment: "0 VND Receipt Issued",
            integrity: "Ownership checked",
          },
        ],
        streamNote:
          "Large PDFs and print assets stream with backpressure handling rather than buffering whole files in memory.",
      },
      pillars: [
        {
          title: "PDF & Artwork Proofing",
          body: "Interactive multi-page PDF inspection powered by pdfjs-dist, coordinate-pinned revision comments, Three.js preview surface, and signature lock before print.",
          tag: "React 19 · pdfjs-dist · Three.js",
        },
        {
          title: "Billing & Webhook Integrity",
          body: "Integrated @payos/node VietQR deposit checkout with signature validation, idempotent ledger updates, and printable 0 VND receipt records.",
          tag: "@payos/node · PostgreSQL",
        },
        {
          title: "Security & Streaming Uploads",
          body: "OTP authentication, admin access controls, Cloudflare Turnstile spam protection, upload ownership verification, and backpressure-safe file streaming.",
          tag: "Auth · Turnstile · Node Streams",
        },
        {
          title: "Operations & Automated Testing",
          body: "PostgreSQL backup script, Docker Compose with Caddy reverse proxy, Sentry error monitoring, node:test API suites, and Playwright browser specs.",
          tag: "Docker · Caddy · Playwright · Sentry",
        },
      ],
      architectureTitle: "System Architecture Flow",
      architectureNodes: [
        {
          step: "01",
          title: "Proof Client",
          detail: "React 19 + Vite UI + PDF.js canvas",
        },
        {
          step: "02",
          title: "API & Auth",
          detail: "Node.js TypeScript + OTP + Turnstile",
        },
        {
          step: "03",
          title: "Data & Streams",
          detail: "PostgreSQL (pg) + chunked file streams",
        },
        {
          step: "04",
          title: "Payments & Alerts",
          detail: "payOS VietQR webhooks + Sentry",
        },
        {
          step: "05",
          title: "Hosting & QA",
          detail: "Docker + Caddy + Playwright & node:test",
        },
      ],
      stackLabel: "Verified Stack in Production Codebase",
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
    services: {
      eyebrow: "Freelance & Contract Capabilities",
      title: "How I help founders and product teams ship",
      subtitle:
        "Focused engineering engagements with clear milestones, clean repositories you own completely, and production verification.",
      items: [
        {
          index: "01",
          title: "0-to-1 SaaS & Web App MVP",
          summary:
            "Take product specs from architecture to deployed MVP using Next.js App Router, React, TypeScript, and PostgreSQL/Supabase.",
          deliverables: [
            "Relational schema & strict auth boundaries",
            "Core workflows, dashboards & responsive UI",
            "Stripe / payOS billing & webhook handling",
          ],
        },
        {
          index: "02",
          title: "AI Prototype Rescue & Hardening",
          summary:
            "Audit and stabilize apps drafted in Lovable, Bolt, Cursor, or Claude so real users cannot break auth, leak data, or double-spend.",
          deliverables: [
            "Database security & RLS policy audit",
            "Race-condition & payment webhook fixes",
            "Clean GitHub repo + Vercel/Docker deploy",
          ],
        },
        {
          index: "03",
          title: "Admin CMS, APIs & Deployment",
          summary:
            "Build operator-friendly admin tools, bulk CSV pipelines, third-party API integrations, automated backups, and end-to-end test suites.",
          deliverables: [
            "Role-based admin panels & moderation queues",
            "Streaming media handling & PDF workflows",
            "Playwright / API tests + handover runbook",
          ],
        },
      ],
    },
    workflow: {
      eyebrow: "Execution & Tooling",
      title: "Structured delivery without agency overhead",
      steps: [
        {
          number: "01",
          title: "Scope & Code Audit",
          detail:
            "Map business requirements, inspect existing repos or DB schemas, and flag security or scaling risks before writing code.",
        },
        {
          number: "02",
          title: "Data & Security First",
          detail:
            "Design PostgreSQL tables, transactional locks, ownership checks, and environment isolation before wiring UI flows.",
        },
        {
          number: "03",
          title: "Iterative Live Builds",
          detail:
            "Ship working vertical slices to staging early using AI-assisted velocity paired with manual architectural review.",
        },
        {
          number: "04",
          title: "Tested Handover",
          detail:
            "Deliver automated API/browser checks, clean TypeScript builds, backup scripts, and full ownership of all accounts.",
        },
      ],
      stackTitle: "Core Technical Stack",
      stackGroups: [
        {
          group: "Frontend",
          tools: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Vite", "PDF.js / Three.js"],
        },
        {
          group: "Backend & Data",
          tools: ["Node.js", "PostgreSQL", "Supabase (Auth/RLS/Storage)", "REST APIs", "File Streams"],
        },
        {
          group: "Auth & Payments",
          tools: ["Stripe Webhooks", "payOS VietQR", "OTP Auth", "Cloudflare Turnstile", "OAuth / RBAC"],
        },
        {
          group: "Infra & QA",
          tools: ["Vercel", "Docker Compose", "Caddy HTTPS", "Playwright", "node:test", "Sentry"],
        },
      ],
    },
    closing: {
      eyebrow: "Available for Freelance & Contract Projects",
      title: "Need a production SaaS MVP or an AI-built codebase hardened?",
      subtitle:
        "Review my public codebase work on GitHub or share this portfolio link directly with your hiring brief.",
      githubCta: "Open GitHub Profile",
      copyCta: "Copy Portfolio Link",
      copiedCta: "Portfolio Link Copied",
    },
    footer: {
      name: "Nguyen Tan Tai",
      role: "Full-Stack & AI-Native Product Engineer",
      location: "Ho Chi Minh City, Vietnam · Remote Worldwide",
      githubLabel: "github.com/giovotam2491",
    },
  },
  vi: {
    skipToContent: "Chuyển tới nội dung chính",
    brandName: "Nguyễn Tấn Tài",
    githubUrl: "https://github.com/giovotam2491",
    nav: {
      caseStudy: "Dự án tiêu biểu",
      services: "Năng lực",
      workflow: "Quy trình",
      cta: "Xem GitHub",
      menuOpen: "Mở menu điều hướng",
      menuClose: "Đóng menu điều hướng",
    },
    hero: {
      eyebrow: "Kỹ sư Sản phẩm Full-Stack & AI-Native · TP. Hồ Chí Minh",
      h1: "Xây dựng SaaS MVP chuẩn Production với Next.js, TypeScript và PostgreSQL.",
      subtitle:
        "Phát triển ứng dụng web hoàn chỉnh từ ý tưởng đến triển khai thật, đồng thời chuẩn hóa bảo mật, thanh toán và dữ liệu cho các sản phẩm dựng bằng AI.",
      factStrip: [
        "Next.js App Router",
        "React 19",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Stripe & payOS",
      ],
      primaryCta: "Xem Case Study ChốtMẫu",
      secondaryCta: "Mở trang GitHub",
    },
    inspector: {
      title: "Kiểm soát chất lượng Production",
      tabs: [
        { id: "proof", label: "Luồng duyệt mẫu" },
        { id: "security", label: "Bảo mật & Dữ liệu" },
        { id: "ops", label: "Vận hành" },
      ],
      proof: {
        badge: "Luồng xử lý ChốtMẫu",
        heading: "Từ 1 đường link duyệt mẫu tới lệnh sản xuất khóa cứng",
        steps: [
          {
            label: "01. Ghim chỗ sửa",
            detail: "Khách mở link xem PDF nhiều trang hoặc ảnh và chạm ghim trực tiếp",
            state: "Đã xác nhận",
          },
          {
            label: "02. Ký khóa bản in",
            detail: "Chữ ký tay khóa phiên bản cuối trước khi xưởng xuống máy in",
            state: "Đã khóa",
          },
          {
            label: "03. Webhook đặt cọc",
            detail: "payOS VietQR đối soát giao dịch tự động, chống ghi nhận trùng",
            state: "Đã thanh toán",
          },
        ],
        toggleAction: "Kiểm tra trạng thái khóa",
        lockedMessage: "Phiên bản đã khóa & trạng thái cọc đã đối soát.",
      },
      security: {
        badge: "Chuẩn hóa mã nguồn AI",
        heading: "Những điểm xử lý sau bước tạo mẫu nhanh",
        checks: [
          {
            label: "Phân quyền & sở hữu dữ liệu",
            detail: "Kiểm tra quyền sở hữu upload/tenant chặt chẽ và rule PostgreSQL RLS",
          },
          {
            label: "OTP & chống spam form",
            detail: "Xác thực OTP kết hợp Cloudflare Turnstile trên các điểm vào công khai",
          },
          {
            label: "Upload có Backpressure",
            detail: "Stream file lớn theo luồng để không tràn RAM khi nhiều người tải lên",
          },
          {
            label: "Cô lập khóa bí mật",
            detail: "Khóa thanh toán và DB chỉ chạy phía server, không lộ ra client bundle",
          },
        ],
      },
      ops: {
        badge: "Hạ tầng triển khai",
        heading: "Đóng gói container & kiểm thử tự động",
        items: [
          { key: "Runtime", value: "Node.js + TypeScript ESM" },
          { key: "Cơ sở dữ liệu", value: "PostgreSQL (pg) + script backup" },
          { key: "Proxy & HTTPS", value: "Docker Compose + Caddy HTTPS" },
          { key: "Kiểm thử & Log", value: "node:test + Playwright E2E + Sentry" },
        ],
      },
    },
    caseStudy: {
      eyebrow: "Dự án hoàn chỉnh tiêu biểu",
      title: "ChốtMẫu — Hệ thống Duyệt Maket, Khóa Bản In & Thu Cọc VietQR",
      summary:
        "Giải quyết tình trạng sai đơn in ấn và bảng hiệu khi trao đổi rời rạc qua tin nhắn. Xưởng gửi một đường link duyệt mẫu: khách ghim sửa trực tiếp trên PDF nhiều trang hoặc ảnh, ký tay khóa bản in và thanh toán cọc qua VietQR.",
      viewToggleLabel: "Chuyển góc nhìn sản phẩm",
      views: [
        { id: "proof", label: "Link khách duyệt" },
        { id: "ops", label: "Đơn hàng & payOS" },
      ],
      proofMock: {
        docTitle: "BANG-HIEU-MAT-TIEN-V3.PDF",
        versionTag: "Bản 03 · 300 DPI",
        hint: "Bấm từng điểm ghim trên bản vẽ để xem ghi chú chỉnh sửa.",
        pins: [
          {
            id: 1,
            xPercent: 24,
            yPercent: 32,
            label: "Độ tương phản chữ",
            author: "Khách duyệt",
            note: "Tăng độ đậm logo mặt tiền trên nền alu xước để dễ đọc ban ngày.",
            status: "Đã sửa ở Bản 03",
          },
          {
            id: 2,
            xPercent: 68,
            yPercent: 48,
            label: "Kích thước cắt CNC",
            author: "Kỹ thuật xưởng",
            note: "Xác nhận kích thước 240cm x 90cm và chừa mép cắt 5mm.",
            status: "Đã duyệt",
          },
          {
            id: 3,
            xPercent: 46,
            yPercent: 74,
            label: "Vị trí mã QR",
            author: "Khách duyệt",
            note: "Đặt mã QR góc phải dưới và giữ vùng trống tối thiểu 12mm.",
            status: "Đã khóa bản in",
          },
        ],
        signLabel: "Chờ khách ký xác nhận",
        signedLabel: "Bản 03 đã ký tay & khóa sản xuất",
        signAction: "Thử trạng thái ký khóa",
      },
      opsMock: {
        heading: "Điều phối sản xuất & Đối soát Webhook",
        rows: [
          {
            orderCode: "CM-2026-104",
            stage: "Đã khóa bản in (Có chữ ký)",
            payment: "payOS VietQR · Đã nhận cọc",
            integrity: "Webhook hợp lệ",
          },
          {
            orderCode: "CM-2026-105",
            stage: "Đang duyệt PDF nhiều trang",
            payment: "Đang mở link thanh toán",
            integrity: "Có Turnstile bảo vệ",
          },
          {
            orderCode: "CM-2026-106",
            stage: "Sẵn sàng stream file gốc",
            payment: "Đã xuất phiếu thu 0đ",
            integrity: "Đã kiểm tra quyền sở hữu",
          },
        ],
        streamNote:
          "File thiết kế và PDF dung lượng lớn được stream trực tiếp kèm kiểm soát backpressure để giữ ổn định bộ nhớ server.",
      },
      pillars: [
        {
          title: "Duyệt PDF nhiều trang & Maket",
          body: "Tách và hiển thị PDF trực tiếp bằng pdfjs-dist, cho phép ghim tọa độ sửa lỗi, xem trước bề mặt với Three.js và ký tay khóa phiên bản.",
          tag: "React 19 · pdfjs-dist · Three.js",
        },
        {
          title: "Thanh toán VietQR & Toàn vẹn Webhook",
          body: "Tích hợp @payos/node tạo link cọc VietQR, kiểm tra chữ ký webhook, cập nhật sổ cái an toàn và xuất phiếu thu 0đ.",
          tag: "@payos/node · PostgreSQL",
        },
        {
          title: "Bảo mật & Stream File Backpressure",
          body: "Xác thực OTP, phân quyền quản trị, chặn spam Cloudflare Turnstile, kiểm tra quyền sở hữu tệp tải lên và stream dữ liệu chống nghẽn.",
          tag: "Auth · Turnstile · Node Streams",
        },
        {
          title: "Vận hành Docker & Kiểm thử Tự động",
          body: "Script backup PostgreSQL định kỳ, đóng gói Docker Compose + Caddy HTTPS, theo dõi lỗi bằng Sentry, test API (node:test) và E2E Playwright.",
          tag: "Docker · Caddy · Playwright · Sentry",
        },
      ],
      architectureTitle: "Sơ đồ luồng kiến trúc hệ thống",
      architectureNodes: [
        {
          step: "01",
          title: "Giao diện duyệt",
          detail: "React 19 + Vite + PDF.js",
        },
        {
          step: "02",
          title: "API & Xác thực",
          detail: "Node.js TypeScript + OTP + Turnstile",
        },
        {
          step: "03",
          title: "Dữ liệu & Stream",
          detail: "PostgreSQL (pg) + stream file",
        },
        {
          step: "04",
          title: "Thanh toán & Cảnh báo",
          detail: "payOS VietQR webhook + Sentry",
        },
        {
          step: "05",
          title: "Triển khai & QA",
          detail: "Docker + Caddy + Playwright & node:test",
        },
      ],
      stackLabel: "Công nghệ thực tế trong mã nguồn dự án",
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
    services: {
      eyebrow: "Dịch vụ Freelance & Hợp đồng",
      title: "Giải pháp kỹ thuật cho Startup và Doanh nghiệp",
      subtitle:
        "Triển khai theo từng mốc rõ ràng, bàn giao toàn bộ mã nguồn sạch trên GitHub của khách và kiểm thử trước khi lên production.",
      items: [
        {
          index: "01",
          title: "Xây dựng SaaS & Web App MVP từ 0 đến 1",
          summary:
            "Hoàn thiện sản phẩm từ bản đặc tả đến lúc chạy thật bằng Next.js App Router, React, TypeScript và PostgreSQL/Supabase.",
          deliverables: [
            "Thiết kế schema PostgreSQL & phân quyền rõ ràng",
            "Luồng nghiệp vụ cốt lõi, dashboard & UI responsive",
            "Tích hợp thanh toán Stripe / payOS & webhook chuẩn",
          ],
        },
        {
          index: "02",
          title: "Cứu & Chuẩn hóa Prototype AI (Vibe Code)",
          summary:
            "Kiểm tra, sửa lỗi và gia cố bảo mật cho sản phẩm dựng nhanh từ Lovable, Bolt, Cursor hoặc Claude để sẵn sàng đón người dùng thật.",
          deliverables: [
            "Rà soát bảo mật DB, RLS và quyền truy cập API",
            "Xử lý race condition, trừ credit và webhook trùng",
            "Dọn sạch repo GitHub + deploy lên Vercel hoặc Docker",
          ],
        },
        {
          index: "03",
          title: "Admin CMS, Tích hợp API & Triển khai",
          summary:
            "Xây dựng trang quản trị dễ dùng cho người không chuyên code, import dữ liệu lớn, xử lý PDF/file và bộ test tự động.",
          deliverables: [
            "Trang admin phân quyền, duyệt nội dung & CSV import",
            "Xử lý file stream, PDF nhiều trang & biểu mẫu bảo mật",
            "Bộ test Playwright/API + tài liệu hướng dẫn bàn giao",
          ],
        },
      ],
    },
    workflow: {
      eyebrow: "Quy trình làm việc & Công nghệ",
      title: "Tốc độ triển khai nhanh nhưng giữ chuẩn kỹ sư",
      steps: [
        {
          number: "01",
          title: "Khảo sát & Audit mã nguồn",
          detail:
            "Chốt bài toán nghiệp vụ, rà soát repo hoặc schema hiện có và chỉ ra các rủi ro bảo mật trước khi bắt tay vào sửa.",
        },
        {
          number: "02",
          title: "Ưu tiên dữ liệu & bảo mật",
          detail:
            "Thiết kế bảng PostgreSQL, transaction khóa dữ liệu, kiểm tra quyền sở hữu và tách biến môi trường ngay từ đầu.",
        },
        {
          number: "03",
          title: "Bàn giao từng phần chạy thật",
          detail:
            "Kết hợp tốc độ của công cụ AI với kiểm duyệt kiến trúc thủ công để đẩy bản staging chạy thật sớm theo từng tuần.",
        },
        {
          number: "04",
          title: "Kiểm thử & Chuyển giao",
          detail:
            "Chạy kiểm thử tự động API/trình duyệt, build sạch TypeScript, kèm script sao lưu và bàn giao toàn quyền sở hữu.",
        },
      ],
      stackTitle: "Bộ công nghệ sử dụng chính",
      stackGroups: [
        {
          group: "Frontend",
          tools: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Vite", "PDF.js / Three.js"],
        },
        {
          group: "Backend & Dữ liệu",
          tools: ["Node.js", "PostgreSQL", "Supabase (Auth/RLS/Storage)", "REST APIs", "File Streams"],
        },
        {
          group: "Xác thực & Thanh toán",
          tools: ["Stripe Webhooks", "payOS VietQR", "OTP Auth", "Cloudflare Turnstile", "OAuth / RBAC"],
        },
        {
          group: "Hạ tầng & Kiểm thử",
          tools: ["Vercel", "Docker Compose", "Caddy HTTPS", "Playwright", "node:test", "Sentry"],
        },
      ],
    },
    closing: {
      eyebrow: "Sẵn sàng nhận dự án Freelance & Remote",
      title: "Cần dựng MVP SaaS hoặc chuẩn hóa ứng dụng lên Production?",
      subtitle:
        "Xem trực tiếp hồ sơ kỹ thuật trên GitHub hoặc sao chép đường link portfolio này để đính kèm vào hồ sơ dự án.",
      githubCta: "Mở hồ sơ GitHub",
      copyCta: "Sao chép link Portfolio",
      copiedCta: "Đã sao chép link",
    },
    footer: {
      name: "Nguyễn Tấn Tài",
      role: "Full-Stack & AI-Native Product Engineer",
      location: "TP. Hồ Chí Minh, Việt Nam · Làm việc Remote toàn cầu",
      githubLabel: "github.com/giovotam2491",
    },
  },
};

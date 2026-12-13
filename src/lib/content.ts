export type Locale = "vi" | "en";

export interface PortfolioContent {
  skipToContent: string;
  pageTitle: string;
  brandName: string;
  email: string;
  emailHref: string;
  zaloDisplay: string;
  zaloHref: string;
  githubUrl: string;
  githubHandle: string;
  nav: {
    about: string;
    playground: string;
    focus: string;
    projects: string;
    contact: string;
    githubLabel: string;
    primaryAria: string;
    langSwitcherAria: string;
    quickSearchLabel: string;
  };
  hero: {
    status: string;
    name: string;
    headline: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    idCard: {
      badge: string;
      title: string;
      localTimeLabel: string;
      hint: string;
      fields: {
        label: string;
        value: string;
      }[];
      emailLabel: string;
      zaloLabel: string;
      githubLabel: string;
    };
  };
  about: {
    index: string;
    label: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principlesHint: string;
    principles: {
      id: string;
      index: string;
      title: string;
      summary: string;
      detail: string;
      proofTag: string;
    }[];
  };
  playground: {
    index: string;
    label: string;
    title: string;
    subtitle: string;
    welcomeLines: string[];
    placeholder: string;
    runLabel: string;
    clearLabel: string;
    jumpProjectLabel: string;
    quickCommands: (
      | "whoami"
      | "about"
      | "skills"
      | "principles"
      | "chotmau"
      | "contact"
      | "lang"
      | "clear"
    )[];
    responses: {
      help: string[];
      whoami: string[];
      about: string[];
      skills: string[];
      principles: string[];
      chotmau: string[];
      contact: string[];
      langSwitched: string[];
      unknown: string;
    };
  };
  focus: {
    index: string;
    label: string;
    title: string;
    areas: {
      number: string;
      title: string;
      detail: string;
      tag: string;
    }[];
    labTitle: string;
    labHint: string;
    categories: {
      id: string;
      label: string;
      tools: {
        name: string;
        summary: string;
        context: string;
      }[];
    }[];
  };
  projects: {
    index: string;
    label: string;
    title: string;
    intro: string;
    moreOnGithubLabel: string;
    featured: {
      tabs: {
        overview: string;
        architecture: string;
      };
      badge: string;
      name: string;
      tagline: string;
      summary: string;
      highlights: {
        title: string;
        detail: string;
      }[];
      architectureHint: string;
      architectureSteps: {
        step: string;
        title: string;
        short: string;
        detail: string;
        tech: string;
      }[];
      stackLabel: string;
      stackSummary: string;
      walkthroughCta: string;
      demoNote: string;
      preview: {
        badge: string;
        url: string;
        tablistLabel: string;
        tabs: {
          pins: string;
          lock: string;
          payment: string;
        };
        pagesLabel: string;
        pinHint: string;
        pinPrefix: string;
        lockedBadge: string;
        zoomBadge: string;
        resolvedLabel: string;
        pendingLabel: string;
        pages: {
          id: string;
          label: string;
          sheetTitle: string;
          spec: string;
          headline: string;
          subline: string;
          hotline: string;
          pins: {
            id: string;
            number: string;
            x: number;
            y: number;
            coords: string;
            note: string;
            author: string;
            resolved: boolean;
          }[];
        }[];
        lockPanel: {
          versionLabel: string;
          integrityLabel: string;
          snapshotLabel: string;
          version: string;
          hash: string;
          timestamp: string;
          signatureLabel: string;
          signaturePrompt: string;
          signerName: string;
          statusPending: string;
          statusLocked: string;
          detailPending: string;
          detailLocked: string;
          actionLock: string;
          actionReset: string;
          slideLabel: string;
          slideDoneLabel: string;
        };
        paymentPanel: {
          orderCode: string;
          amount: string;
          depositNote: string;
          providerLabel: string;
          qrCaption: string;
          statusPending: string;
          statusPaid: string;
          webhookPending: string;
          webhookPaid: string;
          actionSimulate: string;
          actionReset: string;
        };
      };
    };
  };
  contact: {
    index: string;
    label: string;
    title: string;
    body: string;
    note: string;
    emailCta: string;
    zaloCta: string;
    githubCta: string;
    copyCta: string;
    copiedCta: string;
    savePdfCta: string;
    qrTitle: string;
    qrAriaPrefix: string;
    meta: {
      label: string;
      value: string;
      href?: string;
      external?: boolean;
    }[];
  };
  dock: {
    ariaLabel: string;
    home: string;
    about: string;
    playground: string;
    focus: string;
    projects: string;
    contact: string;
    command: string;
  };
  palette: {
    title: string;
    placeholder: string;
    empty: string;
    closeLabel: string;
    effectsOn: string;
    effectsOff: string;
    switchLang: string;
    copyLink: string;
    copiedLink: string;
    printResume: string;
    sendEmail: string;
    openZalo: string;
    openGithub: string;
    sectionsGroup: string;
    actionsGroup: string;
  };
  footer: {
    copyright: string;
    effectsOnLabel: string;
    effectsOffLabel: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Locale, PortfolioContent> = {
  vi: {
    skipToContent: "Chuyển tới nội dung chính",
    pageTitle: "Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native",
    brandName: "Nguyễn Tấn Tài",
    email: "tainguyen6909@gmail.com",
    emailHref: "mailto:tainguyen6909@gmail.com",
    zaloDisplay: "0789 997 444",
    zaloHref: "https://zalo.me/0789997444",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "Về tôi",
      playground: "Terminal",
      focus: "Chuyên môn",
      projects: "Dự án",
      contact: "Liên hệ",
      githubLabel: "GitHub",
      primaryAria: "Điều hướng chính",
      langSwitcherAria: "Chuyển ngôn ngữ",
      quickSearchLabel: "Tìm nhanh...",
    },
    hero: {
      status: "TP. Hồ Chí Minh · Sẵn sàng cho cơ hội mới & hợp tác",
      name: "Nguyễn Tấn Tài",
      headline:
        "Kỹ sư sản phẩm Full-Stack & AI-Native — biến ý tưởng và bản mẫu thành ứng dụng web vận hành bền vững.",
      bio: "Tôi trực tiếp thiết kế kiến trúc và viết mã xuyên suốt từ giao diện, API đến cơ sở dữ liệu bằng Next.js, TypeScript, Node.js và PostgreSQL.",
      primaryCta: "Xem dự án tiêu biểu",
      secondaryCta: "Đặt lịch demo / Liên hệ",
      idCard: {
        badge: "Hồ sơ kỹ sư",
        title: "Thông số nhanh",
        localTimeLabel: "Giờ địa phương TP. Hồ Chí Minh",
        hint: "Di chuột để nghiêng thẻ 3D",
        fields: [
          { label: "Vai trò", value: "Full-Stack & AI-Native Engineer" },
          { label: "Địa điểm", value: "TP. Hồ Chí Minh (GMT+7)" },
          { label: "Hợp tác", value: "Full-time Remote · Dự án sản phẩm" },
          { label: "Thế mạnh", value: "SaaS 0→1 · Gia cố mã AI · Thanh toán" },
          { label: "Ngôn ngữ", value: "Tiếng Việt · English" },
        ],
        emailLabel: "Email",
        zaloLabel: "Zalo",
        githubLabel: "GitHub",
      },
    },
    about: {
      index: "02",
      label: "Về tôi",
      title: "Tôi là ai và đang tập trung vào điều gì",
      paragraphs: [
        "Tôi làm việc theo hướng kỹ sư sản phẩm toàn diện (end-to-end): từ lúc phác thảo luồng người dùng, thiết kế bảng dữ liệu cho tới khi đóng gói và đưa hệ thống lên server chạy ổn định. Điều tôi ưu tiên là sự chính xác và tin cậy khi ứng dụng đón người dùng và giao dịch thật.",
        "Công cụ AI giúp dựng bản mẫu ban đầu rất nhanh, nhưng độ bền ở môi trường production vẫn nằm ở nền tảng kỹ thuật: ranh giới phân quyền dữ liệu, webhook thanh toán chống trùng lặp, stream tệp an toàn và kiểm thử tự động.",
        "Tôi ưu tiên đồng hành dài hạn ở vị trí Full-Stack / Product Engineer (Remote hoặc làm việc trực tiếp), đồng thời nhận hợp tác xây dựng MVP từ đầu hoặc gia cố các codebase sẵn có.",
      ],
      principlesTitle: "Cách tôi làm việc",
      principlesHint: "3 nguyên tắc vận hành cốt lõi trong mọi dự án",
      principles: [
        {
          id: "data-first",
          index: "01",
          title: "Dữ liệu & bảo mật đi trước giao diện",
          summary: "Khóa chặt schema, giao dịch và quyền sở hữu ngay từ đầu",
          detail:
            "Chốt ràng buộc bảng PostgreSQL, khóa trạng thái trong transaction, cô lập bí mật phía server và kiểm tra quyền sở hữu ở mọi route trước khi nối UI.",
          proofTag: "PostgreSQL · RLS · Server Secrets",
        },
        {
          id: "handover",
          index: "02",
          title: "Mã nguồn rõ ràng, dễ bàn giao",
          summary: "TypeScript chặt chẽ kèm test tự động để team dễ tiếp quản",
          detail:
            "Tách lớp module độc lập, không dùng kiểu any lỏng lẻo và viết sẵn bộ kiểm thử API (node:test) cùng luồng trình duyệt (Playwright) trước khi bàn giao.",
          proofTag: "TypeScript · node:test · Playwright",
        },
        {
          id: "ai-rigor",
          index: "03",
          title: "Tốc độ từ AI, kiểm chứng bằng kỹ thuật",
          summary: "Dùng AI tăng tốc lát cắt, tự tay kiểm duyệt kiến trúc",
          detail:
            "Khai thác AI cho các lát cắt tính năng lặp lại, đồng thời rà soát thủ công hiệu năng truy vấn, race condition thanh toán và tương thích di động.",
          proofTag: "AI-Native · Architecture Audit",
        },
      ],
    },
    playground: {
      index: "04",
      label: "Tương tác",
      title: "Terminal cá nhân",
      subtitle:
        "Gõ lệnh hoặc chạm nhanh các nút bên dưới để khám phá hồ sơ theo cách của một kỹ sư.",
      welcomeLines: [
        "ntt-profile v2.0 — Hồ sơ tương tác của Nguyễn Tấn Tài.",
        "Gõ 'help' hoặc chạm các lệnh gợi ý bên dưới để xem chi tiết.",
      ],
      placeholder: "Nhập lệnh (vd: whoami, chotmau)",
      runLabel: "Chạy",
      clearLabel: "Xóa màn hình",
      jumpProjectLabel: "Đi tới mục Dự án ChốtMẫu",
      quickCommands: [
        "whoami",
        "about",
        "skills",
        "principles",
        "chotmau",
        "contact",
        "lang",
        "clear",
      ],
      responses: {
        help: [
          "Danh sách lệnh hợp lệ:",
          "  whoami     — Thông tin cơ bản, vai trò và địa điểm",
          "  about      — Định hướng công việc & góc nhìn kỹ thuật",
          "  skills     — Bộ công nghệ sử dụng hằng ngày",
          "  principles — 3 nguyên tắc làm việc cốt lõi",
          "  chotmau    — Tóm tắt sản phẩm SaaS thực tế ChốtMẫu",
          "  contact    — Kênh kết nối & trạng thái sẵn sàng",
          "  lang       — Chuyển nhanh ngôn ngữ VI <-> EN",
          "  clear      — Xóa log terminal",
        ],
        whoami: [
          "Nguyễn Tấn Tài · Kỹ sư Sản phẩm Full-Stack & AI-Native",
          "Địa điểm   : TP. Hồ Chí Minh, Việt Nam (GMT+7)",
          "Trạng thái : Sẵn sàng cho cơ hội Full-time Remote & dự án sản phẩm",
          "Email      : tainguyen6909@gmail.com",
          "Zalo       : 0789 997 444 (https://zalo.me/0789997444)",
          "GitHub     : https://github.com/giovotam2491",
        ],
        about: [
          "Tôi làm việc end-to-end từ giao diện, API đến cơ sở dữ liệu và triển khai.",
          "Trọng tâm của tôi là biến ý tưởng hoặc prototype AI thành phần mềm vận hành bền vững dưới giao dịch và người dùng thật.",
        ],
        skills: [
          "Frontend        : Next.js (App Router), React 19, TypeScript, Tailwind CSS, Vite 8, PDF.js / Three.js",
          "Backend & Data  : Node.js 26 (node:http), PostgreSQL 18 (pg-native), Supabase (Auth/RLS/Storage), File Streams",
          "Auth & Payments : Argon2id / TOTP 2FA / HMAC-SHA256, Email OTP (SMTP/Resend), Stripe, payOS VietQR, Turnstile",
          "Infra & QA      : Vercel, Docker Compose, Caddy 2 HTTPS, Playwright, node:test, Sentry",
        ],
        principles: [
          "01. Dữ liệu & bảo mật đi trước giao diện (PostgreSQL, RLS, ownership checks).",
          "02. Mã nguồn rõ ràng, dễ bàn giao (TypeScript chặt, node:test, Playwright).",
          "03. Tốc độ từ AI, kiểm chứng bằng kỹ thuật thủ công.",
        ],
        chotmau: [
          "ChốtMẫu — Hệ thống duyệt maket PDF, khóa bản in & thu cọc VietQR cho xưởng in ấn.",
          "  Frontend & Proofing : React 19, TypeScript 5.9, Vite 8 (Rolldown), pdfjs-dist, Three.js (WebGL), GSAP 3, HTML5 Canvas",
          "  Backend & Database  : Node.js 26 (node:http), PostgreSQL 18, pg + pg-native (libpq), Node Streams, SQL Migrations, pg_dump, Python Verifier",
          "  Security & Billing  : Argon2id/scrypt, TOTP 2FA (RFC 6238), HMAC-SHA256, Email OTP (SMTP/Resend), Cloudflare Turnstile, @payos/node",
          "  Infra & QA          : Docker (Alpine), Docker Compose, Caddy 2 (Auto HTTPS/zstd), @sentry/node, node:test, Playwright E2E",
        ],
        contact: [
          "Email      : tainguyen6909@gmail.com",
          "Zalo       : 0789 997 444 (https://zalo.me/0789997444)",
          "GitHub     : https://github.com/giovotam2491",
          "Địa điểm   : TP. Hồ Chí Minh, Việt Nam (GMT+7)",
          "Trạng thái : Sẵn sàng trao đổi cho vị trí Product/Full-Stack Engineer hoặc hợp tác MVP.",
        ],
        langSwitched: ["Đã chuyển giao diện sang Tiếng Anh (English)."],
        unknown:
          "Không tìm thấy lệnh. Hãy thử: whoami, about, skills, principles, chotmau, contact, lang, clear.",
      },
    },
    focus: {
      index: "03",
      label: "Chuyên môn",
      title: "Những bài toán tôi làm tốt nhất",
      areas: [
        {
          number: "01",
          title: "Xây dựng SaaS & Web App từ 0 đến Production",
          detail:
            "Tôi phụ trách trọn vẹn vòng đời phát triển một sản phẩm web: thiết kế kiến trúc giao diện, API và cơ sở dữ liệu quan hệ từ bản đặc tả đầu tiên cho đến khi vận hành ổn định.",
          tag: "0→1 Product Architecture",
        },
        {
          number: "02",
          title: "Chuẩn hóa & gia cố mã nguồn dựng bằng AI",
          detail:
            "Tôi kiểm tra và tái cấu trúc các ứng dụng tạo nhanh từ Lovable, Bolt, Cursor hoặc Claude: rà soát bảo mật DB/RLS, vá lỗ hổng phân quyền API, xử lý race condition thanh toán và chuẩn hóa deploy.",
          tag: "RLS Audit · Security · Refactor",
        },
        {
          number: "03",
          title: "Luồng nghiệp vụ phức tạp, thanh toán & vận hành",
          detail:
            "Tôi xây dựng luồng đối soát webhook thanh toán chống trùng lặp, xử lý stream tệp dung lượng lớn an toàn bộ nhớ, công cụ quản trị nội bộ, đóng gói container và bộ kiểm thử tự động.",
          tag: "Webhooks · Streams · QA & Ops",
        },
      ],
      labTitle: "Khám phá bộ công nghệ",
      labHint:
        "Chọn nhóm và bấm từng công nghệ để xem cách tôi áp dụng thực tế",
      categories: [
        {
          id: "frontend",
          label: "Frontend",
          tools: [
            {
              name: "Next.js (App Router)",
              summary:
                "Xây dựng ứng dụng web tối ưu SEO, SSR/SSG và cấu trúc route rõ ràng cho SaaS lẫn trang sản phẩm.",
              context: "Core Framework · Production Web",
            },
            {
              name: "React 19",
              summary:
                "Phát triển giao diện giàu tương tác, state dự đoán được và tương thích mượt trên thiết bị di động.",
              context: "UI Architecture · Interactive Views",
            },
            {
              name: "TypeScript",
              summary:
                "Định nghĩa kiểu dữ liệu chặt chẽ xuyên suốt từ schema DB, API contract đến giao diện.",
              context: "End-to-End Type Safety",
            },
            {
              name: "Tailwind CSS",
              summary:
                "Xây hệ thống thiết kế nhất quán, responsive từ 320px đến màn hình lớn không dư thừa CSS.",
              context: "Design System & Responsive UI",
            },
            {
              name: "Vite",
              summary:
                "Đóng gói nhanh các ứng dụng web client-side và dashboard chuyên sâu như ChốtMẫu.",
              context: "Fast Build Tooling",
            },
            {
              name: "PDF.js / Three.js",
              summary:
                "Xử lý hiển thị PDF nhiều trang trực tiếp trên trình duyệt kèm bề mặt xem trước 3D khi bài toán yêu cầu.",
              context: "Document Proofing & 3D Preview",
            },
          ],
        },
        {
          id: "backend",
          label: "Backend & Dữ liệu",
          tools: [
            {
              name: "Node.js 26 (node:http)",
              summary:
                "Viết API server TypeScript thuần ổn định, kiểm soát luồng bất đồng bộ và xử lý webhook tin cậy.",
              context: "Runtime & API Services",
            },
            {
              name: "PostgreSQL 18 (pg-native)",
              summary:
                "Thiết kế quan hệ dữ liệu chuẩn hóa, khóa trạng thái trong transaction, migration SQL theo phiên bản và backup pg_dump.",
              context: "Primary Relational Database",
            },
            {
              name: "Supabase",
              summary:
                "Triển khai Auth, Storage và đặc biệt rà soát kỹ luật Row-Level Security (RLS) tránh lộ dữ liệu tenant.",
              context: "Auth · RLS · Storage",
            },
            {
              name: "REST APIs",
              summary:
                "Thiết kế endpoint rõ ràng, validate input chặt chẽ, kiểm tra quyền sở hữu tài nguyên ở mọi route.",
              context: "Contract & Ownership Guards",
            },
            {
              name: "File Streams",
              summary:
                "Stream tệp thiết kế và PDF dung lượng lớn theo luồng kèm backpressure để không tràn RAM server.",
              context: "Backpressure-Safe Ingestion",
            },
          ],
        },
        {
          id: "auth",
          label: "Xác thực & Thanh toán",
          tools: [
            {
              name: "Stripe Webhooks",
              summary:
                "Xác thực chữ ký webhook, xử lý idempotent để không ghi nhận trùng giao dịch hoặc cộng sai credit.",
              context: "Global Billing & Subscriptions",
            },
            {
              name: "payOS VietQR",
              summary:
                "Tích hợp thu cọc chuyển khoản QR tự động tại Việt Nam qua @payos/node kèm đối soát sổ cái an toàn.",
              context: "Vietnam QR Checkout & Ledger",
            },
            {
              name: "Email OTP & TOTP 2FA",
              summary:
                "Xác thực OTP qua TLS SMTP/Resend cho khách duyệt mẫu và bảo vệ tài khoản quản trị bằng TOTP 2FA (RFC 6238).",
              context: "Frictionless Auth & 2FA",
            },
            {
              name: "Cloudflare Turnstile",
              summary:
                "Chặn spam và bot tự động trên các endpoint công khai, link duyệt mẫu và biểu mẫu xác thực.",
              context: "Bot & Abuse Protection",
            },
            {
              name: "Argon2id · HMAC · RBAC",
              summary:
                "Băm mật khẩu chuẩn OWASP Argon2id/scrypt, ký phiên HMAC-SHA256, phân quyền theo vai trò và cô lập khóa bí mật ở server.",
              context: "Cryptography & Access Control",
            },
          ],
        },
        {
          id: "infra",
          label: "Hạ tầng & Kiểm thử",
          tools: [
            {
              name: "Vercel",
              summary:
                "Triển khai tự động ứng dụng Next.js gắn liền với quy trình Git và kiểm tra build sạch.",
              context: "Zero-Config Edge Hosting",
            },
            {
              name: "Docker Compose",
              summary:
                "Đóng gói đồng bộ ứng dụng Node.js và PostgreSQL để chạy nhất quán từ máy dev tới VPS.",
              context: "Containerized Deployment",
            },
            {
              name: "Caddy HTTPS",
              summary:
                "Cấu hình reverse proxy tự động cấp và gia hạn chứng chỉ TLS/HTTPS gọn nhẹ trên production.",
              context: "Reverse Proxy & Automatic TLS",
            },
            {
              name: "Playwright",
              summary:
                "Viết kịch bản kiểm thử trình duyệt E2E cho các luồng nghiệp vụ quan trọng trước khi phát hành.",
              context: "End-to-End Browser QA",
            },
            {
              name: "node:test",
              summary:
                "Chạy bộ test API và logic nghiệp vụ gốc của Node.js nhanh gọn, không phụ thuộc nặng nề.",
              context: "Native API & Logic Suites",
            },
            {
              name: "Sentry",
              summary:
                "Giám sát ngoại lệ và truy vết lỗi runtime theo thời gian thực khi sản phẩm vận hành.",
              context: "Production Error Telemetry",
            },
          ],
        },
      ],
    },
    projects: {
      index: "01",
      label: "Dự án",
      title: "Sản phẩm thực tế tiêu biểu",
      intro:
        "Một dự án cụ thể thể hiện cách tôi giải quyết bài toán từ giao diện, dữ liệu đến thanh toán và triển khai.",
      moreOnGithubLabel: "Xem thêm mã nguồn và các dự án khác trên GitHub",
      featured: {
        tabs: {
          overview: "Tổng quan",
          architecture: "Kiến trúc 5 bước",
        },
        badge: "Full-Stack SaaS · Tự thiết kế & xây dựng",
        name: "ChốtMẫu",
        tagline:
          "Hệ thống duyệt maket PDF, khóa bản in & thu cọc VietQR cho xưởng in ấn",
        summary:
          "Tôi xây dựng ChốtMẫu để giải quyết tình trạng sai sót tốn kém khi các xưởng in và làm bảng hiệu duyệt file qua tin nhắn rời rạc. Thay vì gửi ảnh qua lại, xưởng gửi một đường link để khách xem PDF nhiều trang, chạm ghim vị trí cần sửa, ký tay khóa phiên bản cuối và đặt cọc qua VietQR.",
        highlights: [
          {
            title: "Chốt maket trực quan, giảm sai đơn in",
            detail:
              "Khách mở một đường link xem từng trang PDF, chạm ghim đúng vị trí cần sửa, xem trước bố cục và ký tay khóa cứng bản cuối trước khi xưởng xuống máy.",
          },
          {
            title: "Thu cọc tự động & bảo vệ dữ liệu xưởng",
            detail:
              "Tạo mã VietQR ngay khi duyệt mẫu, tự đối soát giao dịch chống ghi nhận trùng, chặn spam link công khai và chống tràn bộ nhớ khi tải file thiết kế lớn.",
          },
          {
            title: "Tự vận hành ổn định, dễ bảo trì",
            detail:
              "Tách container ứng dụng và cơ sở dữ liệu có sao lưu định kỳ, tự động cấp HTTPS, cảnh báo lỗi thời gian thực và kiểm thử tự động trước mỗi lần phát hành.",
          },
        ],
        architectureHint: "Chạm từng bước để xem chi tiết luồng xử lý",
        architectureSteps: [
          {
            step: "01",
            title: "Proof UI",
            short: "PDF.js & WebGL",
            detail:
              "Khách mở link trực tiếp trên trình duyệt, xem từng trang PDF qua pdfjs-dist, vẽ ghim/chữ ký trên HTML5 Canvas, kết hợp bề mặt 3D Three.js (WebGL) và chuyển động GSAP 3.",
            tech: "React 19 · Vite 8 (Rolldown) · pdfjs-dist · Three.js · GSAP 3 · HTML5 Canvas",
          },
          {
            step: "02",
            title: "API & Bảo mật",
            short: "Argon2id & 2FA",
            detail:
              "Máy chủ Node.js 26 (node:http) thuần kiểm soát quyền sở hữu, băm mật khẩu Argon2id/scrypt, phiên HMAC-SHA256, TOTP 2FA, Email OTP (TLS SMTP/Resend), Turnstile và Rate Limiting.",
            tech: "Node.js 26 (node:http) · Argon2id / scrypt · TOTP 2FA · HMAC-SHA256 · Email OTP (SMTP/Resend) · Cloudflare Turnstile",
          },
          {
            step: "03",
            title: "Dữ liệu & Stream",
            short: "PG 18 & Streams",
            detail:
              "Lưu khóa bản in bằng transaction trên PostgreSQL 18 (pg & pg-native), migration SQL theo phiên bản, stream tệp lớn chống nghẽn, sao lưu pg_dump và đối soát snapshot bằng Python.",
            tech: "PostgreSQL 18 · pg + pg-native · SQL Migrations · Node Streams · pg_dump · Python Verify",
          },
          {
            step: "04",
            title: "Thanh toán & Lỗi",
            short: "VietQR & Sentry",
            detail:
              "Tạo link đặt cọc VietQR qua @payos/node, kiểm tra chữ ký webhook HMAC chống ghi nhận trùng, xuất phiếu thu 0đ và theo dõi ngoại lệ qua @sentry/node.",
            tech: "@payos/node (VietQR) · Webhook HMAC Verification · 0 VND Receipts · @sentry/node",
          },
          {
            step: "05",
            title: "Hạ tầng & QA",
            short: "Docker, Caddy & QA",
            detail:
              "Đóng gói Docker (Alpine) + Docker Compose chạy sau Caddy 2 (tự động HTTPS, nén zstd/gzip), kèm kiểm thử API bằng node:test và trình duyệt Playwright E2E.",
            tech: "Docker (Alpine) · Docker Compose · Caddy 2 (HTTPS/zstd) · node:test · Playwright E2E",
          },
        ],
        stackLabel: "Nền tảng chính (xem chi tiết từng tầng ở tab Kiến trúc 5 bước)",
        stackSummary:
          "React 19 · Vite 8 · PDF.js / Three.js · Node.js 26 · PostgreSQL 18 · payOS VietQR · Docker & Caddy 2",
        walkthroughCta: "Đặt lịch xem demo trực tiếp",
        demoNote:
          "Mã nguồn riêng tư · Sẵn sàng demo trực tiếp qua Email hoặc Zalo",
        preview: {
          badge: "Xem trước tương tác",
          url: "chotmau.vn/proof/bhm-0418",
          tablistLabel: "Chế độ xem thử ChốtMẫu",
          tabs: {
            pins: "1. Ghim PDF",
            lock: "2. Khóa bản in",
            payment: "3. Thu cọc VietQR",
          },
          pagesLabel: "Trang maket",
          pinHint: "Chạm từng ghim trên bản vẽ để xem ghi chú sửa theo tọa độ",
          pinPrefix: "Ghim #",
          lockedBadge: "Đã khóa REV-03 · Chỉ đọc",
          zoomBadge: "100% · CMYK",
          resolvedLabel: "Đã xử lý",
          pendingLabel: "Chờ xác nhận",
          pages: [
            {
              id: "page-1",
              label: "Trang 1 · Mặt tiền",
              sheetTitle: "Mặt tiền bảng hiệu Alu",
              spec: "3200 × 1100 mm · CMYK 300dpi · Bleed 5 mm",
              headline: "XƯỞNG IN MINH KHANG",
              subline: "In UV · Hộp đèn LED · Cắt CNC lấy liền",
              hotline: "0908 412 889",
              pins: [
                {
                  id: "p1-1",
                  number: "1",
                  x: 18,
                  y: 24,
                  coords: "X 18% · Y 24%",
                  note: "Đổi mã màu nền sang xanh navy #0F172A cho nổi chữ trắng",
                  author: "Khách hàng · Anh Minh",
                  resolved: true,
                },
                {
                  id: "p1-2",
                  number: "2",
                  x: 82,
                  y: 76,
                  coords: "X 82% · Y 76%",
                  note: "Tăng cỡ chữ số hotline thêm 15% để dễ đọc từ ngoài đường",
                  author: "Thiết kế xưởng · Đã cập nhật v3",
                  resolved: false,
                },
              ],
            },
            {
              id: "page-2",
              label: "Trang 2 · Hộp đèn",
              sheetTitle: "Hông hộp đèn LED 2 mặt",
              spec: "1200 × 600 mm · CMYK 300dpi · Mica 3 mm",
              headline: "MINH KHANG SIGNAGE",
              subline: "Thiết kế · Gia công · Lắp đặt tận nơi",
              hotline: "0908 412 889",
              pins: [
                {
                  id: "p2-1",
                  number: "1",
                  x: 20,
                  y: 24,
                  coords: "X 20% · Y 24%",
                  note: "Canh giữa logo so với viền mica chừa lề 30 mm",
                  author: "Khách hàng · Anh Minh",
                  resolved: true,
                },
                {
                  id: "p2-2",
                  number: "2",
                  x: 80,
                  y: 76,
                  coords: "X 80% · Y 76%",
                  note: "Xác nhận thông số led hắt sáng 6500K trước khi xuất file CNC",
                  author: "Kỹ thuật xưởng · Chờ chốt",
                  resolved: false,
                },
              ],
            },
          ],
          lockPanel: {
            versionLabel: "Phiên bản",
            integrityLabel: "Mã kiểm tra",
            snapshotLabel: "Thời điểm",
            version: "REV-03",
            hash: "SHA-256: 9f4c…e21a",
            timestamp: "19:20 GMT+7",
            signatureLabel: "Chữ ký khách hàng trên Canvas",
            signaturePrompt: "Chưa ký — bấm nút bên dưới để chốt bản in",
            signerName: "Trần Quang Minh",
            statusPending: "Bản vẽ đang mở duyệt (REV-03)",
            statusLocked: "Đã khóa bản in không thể chỉnh sửa",
            detailPending:
              "Khi khách bấm ký duyệt, hệ thống ghi khóa trạng thái bằng transaction PostgreSQL để xưởng xuống máy đúng phiên bản.",
            detailLocked:
              "Bản in REV-03 đã đóng băng kèm mã băm đối chiếu, tự động khóa toàn bộ thao tác thêm ghim sửa mới.",
            actionLock: "Ký & khóa bản in REV-03",
            actionReset: "Mở lại trạng thái duyệt",
            slideLabel: "Trượt để khóa REV-03",
            slideDoneLabel: "Đã khóa REV-03",
          },
          paymentPanel: {
            orderCode: "CM-2026-0418",
            amount: "3.500.000 đ",
            depositNote: "Cọc 50% sản xuất sau khi chốt bản vẽ REV-03",
            providerLabel: "payOS VietQR · Webhook HMAC",
            qrCaption: "VietQR · payOS",
            statusPending: "Đang chờ chuyển khoản cọc",
            statusPaid: "Đã ghi nhận cọc (Idempotent)",
            webhookPending: "webhook: chờ sự kiện PAID · chữ ký HMAC-SHA256",
            webhookPaid:
              "webhook: 200 OK · đối soát CM-2026-0418 · chống ghi trùng",
            actionSimulate: "Giả lập webhook đã cọc",
            actionReset: "Đặt lại trạng thái chờ",
          },
        },
      },
    },
    contact: {
      index: "05",
      label: "Liên hệ",
      title: "Kết nối cho công việc hoặc dự án mới",
      body: "Tôi sẵn sàng trao đổi về vai trò Full-Stack / Product Engineer toàn thời gian hoặc đồng hành phát triển MVP và nâng cấp ứng dụng chạy thật.",
      note: "Bạn có thể nhắn trực tiếp qua Email, Zalo hoặc xem mã nguồn trên GitHub.",
      emailCta: "Gửi Email",
      zaloCta: "Nhắn Zalo",
      githubCta: "Mở GitHub",
      copyCta: "Sao chép link hồ sơ",
      copiedCta: "Đã sao chép link",
      savePdfCta: "Lưu PDF / In hồ sơ",
      qrTitle: "Quét mở hồ sơ trên điện thoại",
      qrAriaPrefix: "Mã QR mở hồ sơ",
      meta: [
        {
          label: "Email",
          value: "tainguyen6909@gmail.com",
          href: "mailto:tainguyen6909@gmail.com",
        },
        {
          label: "Zalo",
          value: "0789 997 444",
          href: "https://zalo.me/0789997444",
          external: true,
        },
        {
          label: "GitHub",
          value: "github.com/giovotam2491",
          href: "https://github.com/giovotam2491",
          external: true,
        },
        { label: "Địa điểm", value: "TP. Hồ Chí Minh · GMT+7" },
      ],
    },
    dock: {
      ariaLabel: "Thanh điều hướng nhanh",
      home: "Đầu trang",
      about: "Về tôi",
      playground: "Terminal",
      focus: "Chuyên môn",
      projects: "Dự án",
      contact: "Liên hệ",
      command: "Bảng lệnh (⌘K)",
    },
    palette: {
      title: "Bảng điều khiển nhanh",
      placeholder: "Tìm mục hoặc hành động",
      empty: "Không có kết quả phù hợp",
      closeLabel: "Đóng",
      effectsOn: "Hiệu ứng nền tương tác: Đang bật (bấm để tắt)",
      effectsOff: "Hiệu ứng nền tương tác: Đang tắt (bấm để bật)",
      switchLang: "Chuyển ngôn ngữ sang English (EN)",
      copyLink: "Sao chép liên kết hồ sơ",
      copiedLink: "Đã sao chép liên kết",
      printResume: "Lưu PDF / In hồ sơ",
      sendEmail: "Gửi Email (tainguyen6909@gmail.com)",
      openZalo: "Nhắn Zalo (0789 997 444)",
      openGithub: "Mở GitHub (github.com/giovotam2491)",
      sectionsGroup: "Điều hướng nhanh",
      actionsGroup: "Hành động",
    },
    footer: {
      copyright: "Nguyễn Tấn Tài · Hồ sơ cá nhân",
      effectsOnLabel: "Nền tương tác: Bật",
      effectsOffLabel: "Nền tương tác: Tắt",
      backToTop: "Lên đầu trang",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    pageTitle: "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer",
    brandName: "Nguyen Tan Tai",
    email: "tainguyen6909@gmail.com",
    emailHref: "mailto:tainguyen6909@gmail.com",
    zaloDisplay: "0789 997 444",
    zaloHref: "https://zalo.me/0789997444",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "About",
      playground: "Terminal",
      focus: "Focus",
      projects: "Projects",
      contact: "Contact",
      githubLabel: "GitHub",
      primaryAria: "Primary navigation",
      langSwitcherAria: "Language switcher",
      quickSearchLabel: "Quick search...",
    },
    hero: {
      status: "Ho Chi Minh City · Open to roles & collaborations",
      name: "Nguyen Tan Tai",
      headline:
        "Full-Stack & AI-Native Product Engineer — turning product ideas and prototypes into durable web software.",
      bio: "I design architecture and write code end-to-end across UI, APIs, and databases using Next.js, TypeScript, Node.js, and PostgreSQL.",
      primaryCta: "View Selected Work",
      secondaryCta: "Book a Walkthrough",
      idCard: {
        badge: "Engineer profile",
        title: "Quick Telemetry",
        localTimeLabel: "Ho Chi Minh City local time",
        hint: "Move pointer to tilt in 3D",
        fields: [
          { label: "Role", value: "Full-Stack & AI-Native Engineer" },
          { label: "Location", value: "Ho Chi Minh City (GMT+7)" },
          { label: "Availability", value: "Full-time Remote · Product Contracts" },
          { label: "Specialty", value: "0→1 SaaS · AI Code Hardening · Billing" },
          { label: "Languages", value: "Vietnamese · English" },
        ],
        emailLabel: "Email",
        zaloLabel: "Zalo",
        githubLabel: "GitHub",
      },
    },
    about: {
      index: "02",
      label: "About",
      title: "Who I am and what I focus on",
      paragraphs: [
        "I work as an end-to-end product engineer—moving from user flows and database schema design through API implementation, deployment, and production verification. My priority is software that stays accurate and dependable when real users and transactions hit it.",
        "AI tools make initial screen drafts far faster, yet production durability still relies on engineering fundamentals: strict data access boundaries, idempotent payment webhooks, backpressure-safe file handling, and automated test suites.",
        "I'm open to long-term Full-Stack / Product Engineer roles (Remote or on-site) as well as focused engagements to ship new MVPs or stabilize existing codebases.",
      ],
      principlesTitle: "How I work",
      principlesHint: "Three core operating principles applied across projects",
      principles: [
        {
          id: "data-first",
          index: "01",
          title: "Data & security before UI wiring",
          summary: "Lock down schema, transactions, and ownership boundaries first",
          detail:
            "Model PostgreSQL foreign keys and state locks inside transactions, keep keys strictly server-only, and enforce resource ownership checks on every endpoint before building UI.",
          proofTag: "PostgreSQL · RLS · Server Secrets",
        },
        {
          id: "handover",
          index: "02",
          title: "Handover-ready TypeScript & automated checks",
          summary: "Strict typing and automated tests built for maintainability",
          detail:
            "Organize focused typed modules without loose escapes and ship native API suites (node:test) alongside end-to-end Playwright specs so teams inherit clean code.",
          proofTag: "TypeScript · node:test · Playwright",
        },
        {
          id: "ai-rigor",
          index: "03",
          title: "AI-assisted speed paired with manual verification",
          summary: "Move fast with AI slices while auditing architecture by hand",
          detail:
            "Accelerate repetitive feature slices with AI while personally auditing query performance, webhook race conditions, and mobile touch behavior.",
          proofTag: "AI-Native · Architecture Audit",
        },
      ],
    },
    playground: {
      index: "04",
      label: "Interactive",
      title: "Personal Terminal",
      subtitle:
        "Type a command or tap any quick command below to inspect my profile interactively.",
      welcomeLines: [
        "ntt-profile v2.0 — Interactive engineering profile for Nguyen Tan Tai.",
        "Type 'help' or tap any quick command below to inspect details.",
      ],
      placeholder: "Type a command (e.g. whoami, chotmau)",
      runLabel: "Run",
      clearLabel: "Clear log",
      jumpProjectLabel: "Jump to ChốtMẫu Project",
      quickCommands: [
        "whoami",
        "about",
        "skills",
        "principles",
        "chotmau",
        "contact",
        "lang",
        "clear",
      ],
      responses: {
        help: [
          "Available commands:",
          "  whoami     — Role, location, and GitHub profile",
          "  about      — Engineering approach and focus",
          "  skills     — Production stack across frontend, data & infra",
          "  principles — Three core working principles",
          "  chotmau    — Representative production SaaS summary",
          "  contact    — Availability and links",
          "  lang       — Toggle VI <-> EN live",
          "  clear      — Clear terminal output",
        ],
        whoami: [
          "Nguyen Tan Tai · Full-Stack & AI-Native Product Engineer",
          "Location : Ho Chi Minh City, Vietnam (GMT+7)",
          "Status   : Open to Full-time Remote roles & product collaborations",
          "Email    : tainguyen6909@gmail.com",
          "Zalo     : 0789 997 444 (https://zalo.me/0789997444)",
          "GitHub   : https://github.com/giovotam2491",
        ],
        about: [
          "I work end-to-end across UI, APIs, databases, and production deployment.",
          "My focus is turning early ideas or AI prototypes into reliable software that holds up under real users and real transactions.",
        ],
        skills: [
          "Frontend        : Next.js (App Router), React 19, TypeScript, Tailwind CSS, Vite 8, PDF.js / Three.js",
          "Backend & Data  : Node.js 26 (node:http), PostgreSQL 18 (pg-native), Supabase (Auth/RLS/Storage), File Streams",
          "Auth & Payments : Argon2id / TOTP 2FA / HMAC-SHA256, Email OTP (SMTP/Resend), Stripe, payOS VietQR, Turnstile",
          "Infra & QA      : Vercel, Docker Compose, Caddy 2 HTTPS, Playwright, node:test, Sentry",
        ],
        principles: [
          "01. Data & security before UI wiring (PostgreSQL, RLS, ownership checks).",
          "02. Handover-ready TypeScript & automated checks (node:test, Playwright).",
          "03. AI-assisted speed paired with manual engineering verification.",
        ],
        chotmau: [
          "ChốtMẫu — Multi-page PDF proofing, revision lock & VietQR deposit SaaS for print studios.",
          "  Frontend & Proofing : React 19, TypeScript 5.9, Vite 8 (Rolldown), pdfjs-dist, Three.js (WebGL), GSAP 3, HTML5 Canvas",
          "  Backend & Database  : Node.js 26 (node:http), PostgreSQL 18, pg + pg-native (libpq), Node Streams, SQL Migrations, pg_dump, Python Verifier",
          "  Security & Billing  : Argon2id/scrypt, TOTP 2FA (RFC 6238), HMAC-SHA256, Email OTP (SMTP/Resend), Cloudflare Turnstile, @payos/node",
          "  Infra & QA          : Docker (Alpine), Docker Compose, Caddy 2 (Auto HTTPS/zstd), @sentry/node, node:test, Playwright E2E",
        ],
        contact: [
          "Email    : tainguyen6909@gmail.com",
          "Zalo     : 0789 997 444 (https://zalo.me/0789997444)",
          "GitHub   : https://github.com/giovotam2491",
          "Location : Ho Chi Minh City, Vietnam (GMT+7)",
          "Status   : Open to Full-Stack / Product Engineer roles or MVP engagements.",
        ],
        langSwitched: ["Switched interface language to Vietnamese (Tiếng Việt)."],
        unknown:
          "Command not found. Try: whoami, about, skills, principles, chotmau, contact, lang, clear.",
      },
    },
    focus: {
      index: "03",
      label: "Focus",
      title: "Where I contribute most",
      areas: [
        {
          number: "01",
          title: "0-to-1 SaaS & Web Applications",
          detail:
            "I take web products from early technical specs through frontend architecture, API design, and relational database modeling to reliable live deployment.",
          tag: "0→1 Product Architecture",
        },
        {
          number: "02",
          title: "Hardening AI-Generated Codebases",
          detail:
            "I audit and stabilize applications drafted with Lovable, Bolt, Cursor, or Claude—fixing database RLS rules, API authorization gaps, billing race conditions, and deployment setups.",
          tag: "RLS Audit · Security · Refactor",
        },
        {
          number: "03",
          title: "Complex Workflows, Billing & Production Ops",
          detail:
            "I build idempotent payment webhook reconciliation, backpressure-safe large file pipelines, internal admin tooling, containerized deployments, and automated release checks.",
          tag: "Webhooks · Streams · QA & Ops",
        },
      ],
      labTitle: "Interactive Stack Explorer",
      labHint:
        "Pick a category and tap any tool to see how I apply it in production",
      categories: [
        {
          id: "frontend",
          label: "Frontend",
          tools: [
            {
              name: "Next.js (App Router)",
              summary:
                "Build SEO-ready web apps and SaaS platforms with SSR/SSG and clear App Router boundaries.",
              context: "Core Framework · Production Web",
            },
            {
              name: "React 19",
              summary:
                "Craft responsive, state-predictable interfaces that feel crisp across mobile and desktop.",
              context: "UI Architecture · Interactive Views",
            },
            {
              name: "TypeScript",
              summary:
                "Enforce strict end-to-end type safety across database models, API handlers, and UI state.",
              context: "End-to-End Type Safety",
            },
            {
              name: "Tailwind CSS",
              summary:
                "Ship cohesive dark and light design systems from 320px viewports up without CSS bloat.",
              context: "Design System & Responsive UI",
            },
            {
              name: "Vite",
              summary:
                "Power fast client-side bundles and specialized operational tooling like ChốtMẫu.",
              context: "Fast Build Tooling",
            },
            {
              name: "PDF.js / Three.js",
              summary:
                "Render multi-page PDF proofing canvases alongside lightweight 3D preview surfaces.",
              context: "Document Proofing & 3D Preview",
            },
          ],
        },
        {
          id: "backend",
          label: "Backend & Data",
          tools: [
            {
              name: "Node.js 26 (node:http)",
              summary:
                "Run dependable native TypeScript APIs with clean async control and verified webhook processing.",
              context: "Runtime & API Services",
            },
            {
              name: "PostgreSQL 18 (pg-native)",
              summary:
                "Model relational data with transactional locks, versioned SQL migrations, and pg_dump backup scripts.",
              context: "Primary Relational Database",
            },
            {
              name: "Supabase",
              summary:
                "Implement Auth, Storage, and strict Row-Level Security (RLS) rules to isolate tenant data.",
              context: "Auth · RLS · Storage",
            },
            {
              name: "REST APIs",
              summary:
                "Design predictable endpoints with input validation and strict resource ownership checks.",
              context: "Contract & Ownership Guards",
            },
            {
              name: "File Streams",
              summary:
                "Stream large PDFs and artwork with backpressure handling instead of buffering in RAM.",
              context: "Backpressure-Safe Ingestion",
            },
          ],
        },
        {
          id: "auth",
          label: "Auth & Payments",
          tools: [
            {
              name: "Stripe Webhooks",
              summary:
                "Verify webhook signatures and guard ledger updates idempotently against duplicate events.",
              context: "Global Billing & Subscriptions",
            },
            {
              name: "payOS VietQR",
              summary:
                "Integrate automated Vietnam QR deposit checkout via @payos/node with reconciled receipts.",
              context: "Vietnam QR Checkout & Ledger",
            },
            {
              name: "Email OTP & TOTP 2FA",
              summary:
                "Send verification OTPs over TLS SMTP/Resend for end clients and secure admin access with RFC 6238 TOTP 2FA.",
              context: "Frictionless Auth & 2FA",
            },
            {
              name: "Cloudflare Turnstile",
              summary:
                "Protect public routes, proof links, and auth forms from automated bot abuse.",
              context: "Bot & Abuse Protection",
            },
            {
              name: "Argon2id · HMAC · RBAC",
              summary:
                "Hash credentials with OWASP Argon2id/scrypt, sign sessions with HMAC-SHA256, and isolate server-only secrets.",
              context: "Cryptography & Access Control",
            },
          ],
        },
        {
          id: "infra",
          label: "Infra & QA",
          tools: [
            {
              name: "Vercel",
              summary:
                "Deploy Next.js builds automatically from Git with clean typechecks and edge routing.",
              context: "Zero-Config Edge Hosting",
            },
            {
              name: "Docker Compose",
              summary:
                "Containerize Node.js and PostgreSQL services for reproducible staging and VPS production.",
              context: "Containerized Deployment",
            },
            {
              name: "Caddy HTTPS",
              summary:
                "Serve production apps behind Caddy reverse proxy with automated TLS certificates.",
              context: "Reverse Proxy & Automatic TLS",
            },
            {
              name: "Playwright",
              summary:
                "Verify critical browser journeys end-to-end before shipping changes.",
              context: "End-to-End Browser QA",
            },
            {
              name: "node:test",
              summary:
                "Run fast native Node.js API and business-logic test suites with zero heavy runner overhead.",
              context: "Native API & Logic Suites",
            },
            {
              name: "Sentry",
              summary:
                "Capture runtime exceptions and trace production issues quickly after launch.",
              context: "Production Error Telemetry",
            },
          ],
        },
      ],
    },
    projects: {
      index: "01",
      label: "Selected Work",
      title: "Representative Production Work",
      intro:
        "A concrete example of how I take a real workflow from UI and database design to billing and deployment.",
      moreOnGithubLabel: "Explore more code and repositories on GitHub",
      featured: {
        tabs: {
          overview: "Overview",
          architecture: "5-Step Architecture",
        },
        badge: "Full-Stack SaaS · End-to-End Build",
        name: "ChốtMẫu",
        tagline:
          "Multi-page PDF proofing, revision lock & VietQR deposit SaaS for print studios",
        summary:
          "I built ChốtMẫu to eliminate costly misprints caused by scattered proof approvals in chat threads. Print shops share one link where clients inspect multi-page PDFs, pin exact edit coordinates, sign to freeze the final revision, and pay VietQR deposits.",
        highlights: [
          {
            title: "Visual proofing, fewer costly misprints",
            detail:
              "Clients open one link to inspect every PDF page, pin exact edit coordinates, preview artwork, and sign off to lock the print version before production.",
          },
          {
            title: "Automated deposits & shop data safety",
            detail:
              "Issues VietQR deposit links upon approval, reconciles webhooks idempotently, guards public links from bots, and streams large design files without memory spikes.",
          },
          {
            title: "Self-hosted reliability & maintainability",
            detail:
              "Runs cleanly in isolated app/database containers with scheduled backups, automatic HTTPS, live error alerts, and automated tests before every release.",
          },
        ],
        architectureHint: "Tap any stage to inspect the data flow",
        architectureSteps: [
          {
            step: "01",
            title: "Proof UI",
            short: "PDF.js & WebGL",
            detail:
              "Clients inspect multi-page PDFs rendered via pdfjs-dist, annotate and hand-sign on HTML5 Canvas, and preview signage surfaces with Three.js (WebGL) and GSAP 3.",
            tech: "React 19 · Vite 8 (Rolldown) · pdfjs-dist · Three.js · GSAP 3 · HTML5 Canvas",
          },
          {
            step: "02",
            title: "API & Security",
            short: "Argon2id & 2FA",
            detail:
              "Native Node.js 26 (node:http) endpoints enforce ownership checks, Argon2id/scrypt hashing, HMAC-SHA256 sessions, TOTP 2FA, Email OTP (TLS SMTP/Resend), Turnstile, and rate limits.",
            tech: "Node.js 26 (node:http) · Argon2id / scrypt · TOTP 2FA · HMAC-SHA256 · Email OTP (SMTP/Resend) · Cloudflare Turnstile",
          },
          {
            step: "03",
            title: "Data & Streams",
            short: "PG 18 & Streams",
            detail:
              "Transactional sign-off locks on PostgreSQL 18 (pg & pg-native), versioned SQL migrations, backpressure-safe Node file streams, pg_dump backups, and Python snapshot verification.",
            tech: "PostgreSQL 18 · pg + pg-native · SQL Migrations · Node Streams · pg_dump · Python Verify",
          },
          {
            step: "04",
            title: "Billing & Telemetry",
            short: "VietQR & Sentry",
            detail:
              "@payos/node issues VietQR deposit links, validates HMAC webhook signatures idempotently, generates 0 VND receipts, and ships runtime faults to @sentry/node.",
            tech: "@payos/node (VietQR) · Webhook HMAC Verification · 0 VND Receipts · @sentry/node",
          },
          {
            step: "05",
            title: "Infra & QA",
            short: "Docker, Caddy & QA",
            detail:
              "Multi-stage Docker (Alpine) + Docker Compose behind Caddy 2 (auto HTTPS & zstd/gzip compression), backed by node:test API suites and Playwright E2E checks.",
            tech: "Docker (Alpine) · Docker Compose · Caddy 2 (HTTPS/zstd) · node:test · Playwright E2E",
          },
        ],
        stackLabel: "Core stack (inspect each layer in 5-Step Architecture)",
        stackSummary:
          "React 19 · Vite 8 · PDF.js / Three.js · Node.js 26 · PostgreSQL 18 · payOS VietQR · Docker & Caddy 2",
        walkthroughCta: "Request live walkthrough",
        demoNote:
          "Private production codebase · Live walkthrough available via Email or Zalo",
        preview: {
          badge: "Interactive walkthrough",
          url: "chotmau.vn/proof/bhm-0418",
          tablistLabel: "ChốtMẫu interactive workflow preview",
          tabs: {
            pins: "1. PDF Pins",
            lock: "2. Print Lock",
            payment: "3. VietQR Deposit",
          },
          pagesLabel: "Proof sheet",
          pinHint: "Tap any pin on the proof sheet to inspect coordinate notes",
          pinPrefix: "Pin #",
          lockedBadge: "REV-03 Locked · Read-only",
          zoomBadge: "100% · CMYK",
          resolvedLabel: "Resolved",
          pendingLabel: "Awaiting confirm",
          pages: [
            {
              id: "page-1",
              label: "Page 1 · Front Fascia",
              sheetTitle: "Front Alu Signage Fascia",
              spec: "3200 × 1100 mm · CMYK 300dpi · Bleed 5 mm",
              headline: "MINH KHANG PRINT",
              subline: "UV Print · LED Lightbox · Same-day CNC",
              hotline: "0908 412 889",
              pins: [
                {
                  id: "p1-1",
                  number: "1",
                  x: 18,
                  y: 24,
                  coords: "X 18% · Y 24%",
                  note: "Switch background to deep navy #0F172A for crisp white text contrast",
                  author: "Client · Mr. Minh",
                  resolved: true,
                },
                {
                  id: "p1-2",
                  number: "2",
                  x: 82,
                  y: 76,
                  coords: "X 82% · Y 76%",
                  note: "Increase hotline font size by 15% for street-level legibility",
                  author: "Studio Designer · Updated v3",
                  resolved: false,
                },
              ],
            },
            {
              id: "page-2",
              label: "Page 2 · Side Box",
              sheetTitle: "Double-Sided LED Lightbox",
              spec: "1200 × 600 mm · CMYK 300dpi · Acrylic 3 mm",
              headline: "MINH KHANG SIGNAGE",
              subline: "Design · Fabrication · On-site Install",
              hotline: "0908 412 889",
              pins: [
                {
                  id: "p2-1",
                  number: "1",
                  x: 20,
                  y: 24,
                  coords: "X 20% · Y 24%",
                  note: "Center the emblem with a 30 mm safe margin from the frame edge",
                  author: "Client · Mr. Minh",
                  resolved: true,
                },
                {
                  id: "p2-2",
                  number: "2",
                  x: 80,
                  y: 76,
                  coords: "X 80% · Y 76%",
                  note: "Confirm 6500K LED backlight spec prior to exporting CNC cut paths",
                  author: "Production Lead · Pending sign-off",
                  resolved: false,
                },
              ],
            },
          ],
          lockPanel: {
            versionLabel: "Revision",
            integrityLabel: "Integrity",
            snapshotLabel: "Snapshot",
            version: "REV-03",
            hash: "SHA-256: 9f4c…e21a",
            timestamp: "19:20 GMT+7",
            signatureLabel: "Client HTML5 Canvas signature",
            signaturePrompt: "Unsigned — tap below to lock final proof",
            signerName: "Tran Quang Minh",
            statusPending: "Open for client review (REV-03)",
            statusLocked: "Final print version locked",
            detailPending:
              "Signing off writes a transactional PostgreSQL lock so the print floor produces only the approved file.",
            detailLocked:
              "Revision REV-03 is frozen with a verification hash, blocking any further edit pins.",
            actionLock: "Sign & lock REV-03",
            actionReset: "Reset review state",
            slideLabel: "Slide to lock REV-03",
            slideDoneLabel: "REV-03 Locked",
          },
          paymentPanel: {
            orderCode: "CM-2026-0418",
            amount: "3,500,000 VND",
            depositNote: "50% production deposit after REV-03 approval",
            providerLabel: "payOS VietQR · HMAC Webhook",
            qrCaption: "VietQR · payOS",
            statusPending: "Awaiting QR deposit transfer",
            statusPaid: "Deposit reconciled (Idempotent)",
            webhookPending: "webhook: awaiting PAID event · HMAC-SHA256 guard",
            webhookPaid:
              "webhook: 200 OK · reconciled CM-2026-0418 · duplicate-safe",
            actionSimulate: "Trigger paid webhook",
            actionReset: "Reset to pending",
          },
        },
      },
    },
    contact: {
      index: "05",
      label: "Contact",
      title: "Let's talk about a role or project",
      body: "I'm open to full-time Full-Stack / Product Engineer roles as well as focused partnerships to build MVPs or harden production applications.",
      note: "Reach out directly via Email or Zalo, or inspect my public code on GitHub.",
      emailCta: "Send Email",
      zaloCta: "Chat on Zalo",
      githubCta: "Open GitHub",
      copyCta: "Copy Profile Link",
      copiedCta: "Profile Link Copied",
      savePdfCta: "Save as PDF",
      qrTitle: "Scan to open on mobile",
      qrAriaPrefix: "QR code for portfolio",
      meta: [
        {
          label: "Email",
          value: "tainguyen6909@gmail.com",
          href: "mailto:tainguyen6909@gmail.com",
        },
        {
          label: "Zalo",
          value: "0789 997 444",
          href: "https://zalo.me/0789997444",
          external: true,
        },
        {
          label: "GitHub",
          value: "github.com/giovotam2491",
          href: "https://github.com/giovotam2491",
          external: true,
        },
        { label: "Location", value: "Ho Chi Minh City · GMT+7" },
      ],
    },
    dock: {
      ariaLabel: "Quick navigation dock",
      home: "Top",
      about: "About",
      playground: "Terminal",
      focus: "Focus",
      projects: "Projects",
      contact: "Contact",
      command: "Command Palette (⌘K)",
    },
    palette: {
      title: "Quick Command Palette",
      placeholder: "Jump to section or action",
      empty: "No matching commands",
      closeLabel: "Close",
      effectsOn: "Interactive canvas background: On (tap to disable)",
      effectsOff: "Interactive canvas background: Off (tap to enable)",
      switchLang: "Switch language to Tiếng Việt (VI)",
      copyLink: "Copy portfolio link",
      copiedLink: "Portfolio link copied",
      printResume: "Save / Print Resume (PDF)",
      sendEmail: "Send Email (tainguyen6909@gmail.com)",
      openZalo: "Chat on Zalo (0789 997 444)",
      openGithub: "Open GitHub (github.com/giovotam2491)",
      sectionsGroup: "Sections",
      actionsGroup: "Actions",
    },
    footer: {
      copyright: "Nguyen Tan Tai · Personal Portfolio",
      effectsOnLabel: "Interactive BG: On",
      effectsOffLabel: "Interactive BG: Off",
      backToTop: "Back to top",
    },
  },
};

export type Locale = "vi" | "en";

export interface TerminalCommandId {
  id:
    | "help"
    | "whoami"
    | "about"
    | "skills"
    | "principles"
    | "chotmau"
    | "contact"
    | "lang"
    | "clear";
}

export interface PortfolioContent {
  skipToContent: string;
  brandName: string;
  githubUrl: string;
  githubHandle: string;
  nav: {
    about: string;
    playground: string;
    focus: string;
    projects: string;
    contact: string;
    githubLabel: string;
    cmdLabel: string;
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
    idCard: {
      badge: string;
      title: string;
      localTimeLabel: string;
      hint: string;
      fields: {
        label: string;
        value: string;
      }[];
      githubLabel: string;
    };
  };
  about: {
    index: string;
    label: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    flipHint: string;
    backHint: string;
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
      stackGroups: {
        group: string;
        items: string[];
      }[];
    };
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
  dock: {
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
    brandName: "Nguyễn Tấn Tài",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "Về tôi",
      playground: "Terminal",
      focus: "Chuyên môn",
      projects: "Dự án",
      contact: "Liên hệ",
      githubLabel: "GitHub",
      cmdLabel: "Lệnh",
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
      primaryCta: "Về tôi & Tư duy",
      secondaryCta: "Thử Terminal",
      idCard: {
        badge: "HỒ SƠ KỸ SƯ",
        title: "Thông số nhanh",
        localTimeLabel: "Giờ địa phương",
        hint: "Chạm hoặc nghiêng thẻ để xem hiệu ứng 3D",
        fields: [
          { label: "Vai trò", value: "Full-Stack & AI-Native Engineer" },
          { label: "Địa điểm", value: "TP. Hồ Chí Minh (GMT+7)" },
          { label: "Hợp tác", value: "Full-time Remote · Dự án sản phẩm" },
          { label: "Công nghệ chính", value: "Next.js · TypeScript · PostgreSQL" },
          { label: "Ngôn ngữ", value: "Tiếng Việt · English" },
        ],
        githubLabel: "GitHub",
      },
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
      principlesTitle: "Cách tôi làm việc (Chạm từng thẻ để lật xem chi tiết)",
      flipHint: "Chạm để lật",
      backHint: "Chạm để quay lại",
      principles: [
        {
          id: "data-first",
          index: "01",
          title: "Dữ liệu & bảo mật đi trước giao diện",
          summary: "Khóa chặt schema, giao dịch và quyền sở hữu ngay từ đầu.",
          detail:
            "Tôi luôn chốt cấu trúc PostgreSQL, ràng buộc giao dịch và phân quyền sở hữu dữ liệu (RLS/ownership checks) trước khi nối sâu vào tầng UI.",
          proofTag: "PostgreSQL · RLS · Server Secrets",
        },
        {
          id: "handover",
          index: "02",
          title: "Mã nguồn rõ ràng, dễ bàn giao",
          summary: "TypeScript chặt chẽ kèm test tự động để team dễ tiếp quản.",
          detail:
            "Tôi ưu tiên TypeScript chặt chẽ, tách biệt cấu trúc sạch sẽ và viết sẵn kiểm thử tự động (node:test, Playwright) để đội ngũ kế tiếp dễ tiếp quản.",
          proofTag: "TypeScript · node:test · Playwright",
        },
        {
          id: "ai-rigor",
          index: "03",
          title: "Tốc độ từ AI, kiểm chứng bằng kỹ thuật",
          summary: "Dùng AI tăng tốc lát cắt, tự tay kiểm duyệt kiến trúc.",
          detail:
            "Tôi tận dụng AI để tăng tốc triển khai các lát cắt tính năng, nhưng mọi quyết định về kiến trúc, bảo mật và hiệu năng đều được rà soát và kiểm chứng thủ công.",
          proofTag: "AI-Native · Architecture Audit",
        },
      ],
    },
    playground: {
      index: "02",
      label: "Tương tác",
      title: "Terminal cá nhân",
      subtitle:
        "Gõ lệnh hoặc chạm nhanh các nút bên dưới để khám phá hồ sơ theo cách của một kỹ sư.",
      welcomeLines: [
        "ntt-profile v2.0 — Đang chạy trên môi trường hồ sơ cá nhân của Nguyễn Tấn Tài.",
        "Gõ 'help' hoặc chạm các lệnh gợi ý bên dưới để xem thông tin chi tiết.",
      ],
      placeholder: "Nhập lệnh (vd: whoami, skills, chotmau)...",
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
          "GitHub     : https://github.com/giovotam2491",
        ],
        about: [
          "Tôi làm việc end-to-end từ giao diện, API đến cơ sở dữ liệu và triển khai.",
          "Trọng tâm của tôi là biến ý tưởng hoặc prototype AI thành phần mềm vận hành bền vững dưới giao dịch và người dùng thật.",
        ],
        skills: [
          "Frontend        : Next.js (App Router), React 19, TypeScript, Tailwind CSS, Vite, PDF.js / Three.js",
          "Backend & Data  : Node.js, PostgreSQL, Supabase (Auth/RLS/Storage), REST APIs, File Streams",
          "Auth & Payments : Stripe Webhooks, payOS VietQR, OTP Auth, Cloudflare Turnstile, OAuth / RBAC",
          "Infra & QA      : Vercel, Docker Compose, Caddy HTTPS, Playwright, node:test, Sentry",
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
            "Tôi phụ trách trọn vẹn vòng đời phát triển một sản phẩm web: thiết kế kiến trúc Next.js App Router, React 19, TypeScript, API Node.js và cơ sở dữ liệu PostgreSQL hoặc Supabase cho đến lúc chạy thật.",
          tag: "Next.js · TypeScript · PostgreSQL",
        },
        {
          number: "02",
          title: "Chuẩn hóa & gia cố mã nguồn dựng bằng AI",
          detail:
            "Tôi kiểm tra và tái cấu trúc các ứng dụng tạo nhanh từ Lovable, Bolt, Cursor hoặc Claude: rà soát bảo mật DB/RLS, vá lỗ hổng phân quyền API, xử lý race condition thanh toán, dọn sạch repo và cấu hình deploy ổn định.",
          tag: "RLS Audit · Security · Refactor",
        },
        {
          number: "03",
          title: "Luồng nghiệp vụ phức tạp, thanh toán & vận hành",
          detail:
            "Tôi xử lý các bài toán thực tế như đối soát webhook Stripe và payOS VietQR an toàn, stream tệp và PDF dung lượng lớn, xây công cụ quản trị nội bộ, đóng gói Docker/Caddy, giám sát Sentry và kiểm thử Playwright/node:test.",
          tag: "Webhooks · Streams · Docker & QA",
        },
      ],
      labTitle: "Khám phá bộ công nghệ",
      labHint:
        "Chọn nhóm và bấm từng công nghệ để xem cách tôi áp dụng thực tế.",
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
              name: "Node.js",
              summary:
                "Viết API server TypeScript ổn định, kiểm soát luồng bất đồng bộ và xử lý webhook tin cậy.",
              context: "Runtime & API Services",
            },
            {
              name: "PostgreSQL",
              summary:
                "Thiết kế quan hệ dữ liệu chuẩn hóa, transaction khóa bản ghi và script sao lưu định kỳ.",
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
              name: "OTP Auth",
              summary:
                "Thiết kế luồng đăng nhập và xác nhận thao tác qua OTP gọn nhẹ cho khách hàng không rành công nghệ.",
              context: "Frictionless Verification",
            },
            {
              name: "Cloudflare Turnstile",
              summary:
                "Chặn spam và bot tự động trên các endpoint công khai, link duyệt mẫu và biểu mẫu xác thực.",
              context: "Bot & Abuse Protection",
            },
            {
              name: "OAuth / RBAC",
              summary:
                "Phân quyền theo vai trò cho admin, nhân sự vận hành và người dùng cuối, cô lập khóa bí mật ở server.",
              context: "Access Control & Secrets Isolation",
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
      index: "04",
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
        stackLabel: "Công nghệ thực tế trong mã nguồn ChốtMẫu",
        stackGroups: [
          {
            group: "Giao diện & Duyệt bản in",
            items: [
              "React 19",
              "TypeScript 5.9",
              "Vite 8 (Rolldown)",
              "pdfjs-dist",
              "Three.js (WebGL)",
              "GSAP 3",
              "HTML5 Canvas",
            ],
          },
          {
            group: "Backend & Cơ sở dữ liệu",
            items: [
              "Node.js 26 (node:http)",
              "PostgreSQL 18",
              "pg & pg-native (libpq)",
              "Node Streams (Backpressure)",
              "Versioned SQL Migrations",
              "pg_dump Backups",
              "Python Snapshot Verifier",
            ],
          },
          {
            group: "Bảo mật, Xác thực & Thanh toán",
            items: [
              "Argon2id / scrypt",
              "TOTP 2FA (RFC 6238)",
              "HMAC-SHA256 Sessions",
              "Email OTP (TLS SMTP / Resend)",
              "Cloudflare Turnstile",
              "Rate Limiting",
              "@payos/node (VietQR)",
            ],
          },
          {
            group: "Hạ tầng, Giám sát & Kiểm thử",
            items: [
              "Docker (Alpine)",
              "Docker Compose",
              "Caddy 2 (Auto HTTPS · zstd/gzip)",
              "@sentry/node",
              "node:test",
              "Playwright E2E",
            ],
          },
        ],
      },
    },
    contact: {
      index: "05",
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
    dock: {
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
      placeholder: "Tìm mục hoặc hành động...",
      empty: "Không có kết quả phù hợp.",
      closeLabel: "Đóng",
      effectsOn: "Hiệu ứng nền tương tác: Đang bật (bấm để tắt)",
      effectsOff: "Hiệu ứng nền tương tác: Đang tắt (bấm để bật)",
      switchLang: "Chuyển ngôn ngữ sang English (EN)",
      copyLink: "Sao chép liên kết hồ sơ",
      copiedLink: "Đã sao chép liên kết!",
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
    brandName: "Nguyen Tan Tai",
    githubUrl: "https://github.com/giovotam2491",
    githubHandle: "github.com/giovotam2491",
    nav: {
      about: "About",
      playground: "Terminal",
      focus: "Focus",
      projects: "Projects",
      contact: "Contact",
      githubLabel: "GitHub",
      cmdLabel: "Cmd",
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
      primaryCta: "About & Mindset",
      secondaryCta: "Try Terminal",
      idCard: {
        badge: "ENGINEER PROFILE",
        title: "Quick Telemetry",
        localTimeLabel: "Local time",
        hint: "Move pointer or tap to tilt in 3D",
        fields: [
          { label: "Role", value: "Full-Stack & AI-Native Engineer" },
          { label: "Location", value: "Ho Chi Minh City (GMT+7)" },
          { label: "Availability", value: "Full-time Remote · Product Contracts" },
          { label: "Core Stack", value: "Next.js · TypeScript · PostgreSQL" },
          { label: "Languages", value: "Vietnamese · English" },
        ],
        githubLabel: "GitHub",
      },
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
      principlesTitle: "How I work (Tap any card to flip)",
      flipHint: "Tap to flip",
      backHint: "Tap to flip back",
      principles: [
        {
          id: "data-first",
          index: "01",
          title: "Data & security before UI wiring",
          summary: "Lock down schema, transactions, and ownership boundaries first.",
          detail:
            "I define PostgreSQL schemas, transactional locks, and ownership boundaries (RLS and server-side checks) before building out interface layers.",
          proofTag: "PostgreSQL · RLS · Server Secrets",
        },
        {
          id: "handover",
          index: "02",
          title: "Handover-ready TypeScript & automated checks",
          summary: "Strict typing and automated tests built for maintainability.",
          detail:
            "I keep repositories strictly typed, modular, and backed by automated API and browser tests (node:test, Playwright) so any engineer can step in smoothly.",
          proofTag: "TypeScript · node:test · Playwright",
        },
        {
          id: "ai-rigor",
          index: "03",
          title: "AI-assisted speed paired with manual verification",
          summary: "Move fast with AI slices while auditing architecture by hand.",
          detail:
            "I use AI to accelerate vertical slices while reviewing architecture, edge cases, secrets isolation, and performance constraints by hand.",
          proofTag: "AI-Native · Architecture Audit",
        },
      ],
    },
    playground: {
      index: "02",
      label: "Interactive",
      title: "Personal Terminal",
      subtitle:
        "Type a command or tap any quick command below to inspect my profile interactively.",
      welcomeLines: [
        "ntt-profile v2.0 — Interactive engineering profile for Nguyen Tan Tai.",
        "Type 'help' or tap any quick command below to inspect details.",
      ],
      placeholder: "Type a command (e.g. whoami, skills, chotmau)...",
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
          "GitHub   : https://github.com/giovotam2491",
        ],
        about: [
          "I work end-to-end across UI, APIs, databases, and production deployment.",
          "My focus is turning early ideas or AI prototypes into reliable software that holds up under real users and real transactions.",
        ],
        skills: [
          "Frontend        : Next.js (App Router), React 19, TypeScript, Tailwind CSS, Vite, PDF.js / Three.js",
          "Backend & Data  : Node.js, PostgreSQL, Supabase (Auth/RLS/Storage), REST APIs, File Streams",
          "Auth & Payments : Stripe Webhooks, payOS VietQR, OTP Auth, Cloudflare Turnstile, OAuth / RBAC",
          "Infra & QA      : Vercel, Docker Compose, Caddy HTTPS, Playwright, node:test, Sentry",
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
            "I take web products from early technical specs to live deployment using Next.js App Router, React 19, TypeScript, Node.js, and PostgreSQL or Supabase.",
          tag: "Next.js · TypeScript · PostgreSQL",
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
            "I build resilient Stripe and payOS VietQR webhook flows, streaming pipelines for large PDFs and media, internal admin tools, Docker/Caddy deployments, Sentry monitoring, and Playwright/node:test suites.",
          tag: "Webhooks · Streams · Docker & QA",
        },
      ],
      labTitle: "Interactive Stack Explorer",
      labHint:
        "Pick a category and tap any tool to see how I apply it in production.",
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
              name: "Node.js",
              summary:
                "Run dependable TypeScript APIs with clean async control and verified webhook processing.",
              context: "Runtime & API Services",
            },
            {
              name: "PostgreSQL",
              summary:
                "Model relational data with transactional locks, integrity constraints, and backup scripts.",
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
              name: "OTP Auth",
              summary:
                "Deliver frictionless OTP verification flows tailored for non-technical end customers.",
              context: "Frictionless Verification",
            },
            {
              name: "Cloudflare Turnstile",
              summary:
                "Protect public routes, proof links, and auth forms from automated bot abuse.",
              context: "Bot & Abuse Protection",
            },
            {
              name: "OAuth / RBAC",
              summary:
                "Isolate admin, operator, and client roles while keeping sensitive keys server-only.",
              context: "Access Control & Secrets Isolation",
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
      index: "04",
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
        stackLabel: "Verified Production Stack in ChốtMẫu",
        stackGroups: [
          {
            group: "Frontend & Proofing",
            items: [
              "React 19",
              "TypeScript 5.9",
              "Vite 8 (Rolldown)",
              "pdfjs-dist",
              "Three.js (WebGL)",
              "GSAP 3",
              "HTML5 Canvas",
            ],
          },
          {
            group: "Backend & Database",
            items: [
              "Node.js 26 (node:http)",
              "PostgreSQL 18",
              "pg & pg-native (libpq)",
              "Node Streams (Backpressure)",
              "Versioned SQL Migrations",
              "pg_dump Backups",
              "Python Snapshot Verifier",
            ],
          },
          {
            group: "Security, Auth & Billing",
            items: [
              "Argon2id / scrypt",
              "TOTP 2FA (RFC 6238)",
              "HMAC-SHA256 Sessions",
              "Email OTP (TLS SMTP / Resend)",
              "Cloudflare Turnstile",
              "Rate Limiting",
              "@payos/node (VietQR)",
            ],
          },
          {
            group: "Infra, Telemetry & QA",
            items: [
              "Docker (Alpine)",
              "Docker Compose",
              "Caddy 2 (Auto HTTPS · zstd/gzip)",
              "@sentry/node",
              "node:test",
              "Playwright E2E",
            ],
          },
        ],
      },
    },
    contact: {
      index: "05",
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
    dock: {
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
      placeholder: "Jump to section or run an action...",
      empty: "No matching commands.",
      closeLabel: "Close",
      effectsOn: "Interactive canvas background: On (tap to disable)",
      effectsOff: "Interactive canvas background: Off (tap to enable)",
      switchLang: "Switch language to Tiếng Việt (VI)",
      copyLink: "Copy portfolio link",
      copiedLink: "Portfolio link copied!",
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

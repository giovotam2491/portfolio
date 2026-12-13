export type Locale = "vi" | "en";
export type PerspectiveId = "overview" | "recruiter" | "founder";
export type FocusTrackId = "mvp" | "ai-rescue" | "ops";
export type TerminalCommandKey =
  | "whoami"
  | "now"
  | "stack"
  | "principles"
  | "chotmau"
  | "contact"
  | "help";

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
  theme: {
    lightLabel: string;
    darkLabel: string;
    toggleToDark: string;
    toggleToLight: string;
    switchedToDark: string;
    switchedToLight: string;
  };
  commandPalette: {
    triggerLabel: string;
    shortcutHint: string;
    placeholder: string;
    emptyMessage: string;
    closeLabel: string;
    groups: {
      navigation: string;
      actions: string;
    };
    actions: {
      toggleTheme: string;
      toggleLocale: string;
      copyUrl: string;
      openGithub: string;
      focusTerminal: string;
    };
  };
  hero: {
    status: string;
    timeLabel: string;
    greeting: string;
    name: string;
    perspectiveLabel: string;
    perspectives: {
      id: PerspectiveId;
      label: string;
      headline: string;
      bio: string;
      highlights: string[];
    }[];
    primaryCta: string;
    secondaryCta: string;
    terminal: {
      title: string;
      promptPlaceholder: string;
      runLabel: string;
      clearLabel: string;
      helperHint: string;
      actionLabels: {
        github: string;
        copy: string;
        projects: string;
      };
      quickCommands: {
        cmd: TerminalCommandKey;
        label: string;
      }[];
      outputs: Record<
        TerminalCommandKey,
        {
          heading: string;
          lines: string[];
          action?: "github" | "copy" | "projects";
        }
      >;
      themeCmdNote: string;
      langCmdNote: string;
      unknownCommand: string;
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
      tag: string;
      title: string;
      detail: string;
      practices: string[];
    }[];
  };
  focus: {
    index: string;
    label: string;
    title: string;
    filterHint: string;
    clearFilterLabel: string;
    areas: {
      id: FocusTrackId;
      number: string;
      title: string;
      detail: string;
      relatedTools: string[];
    }[];
    stackTitle: string;
    allCategoryLabel: string;
    toolHint: string;
    stackRows: {
      group: string;
      tools: string[];
    }[];
    toolNotes: Record<string, string>;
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
      traceStartLabel: string;
      traceStopLabel: string;
      activeStepLabel: string;
      architectureSteps: {
        step: string;
        title: string;
        detail: string;
        flowDetail: string;
        relatedStack: string[];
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
    paletteHint: string;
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
    theme: {
      lightLabel: "Sáng",
      darkLabel: "Tối",
      toggleToDark: "Chuyển sang giao diện tối",
      toggleToLight: "Chuyển sang giao diện sáng",
      switchedToDark: "Đã chuyển sang giao diện tối",
      switchedToLight: "Đã chuyển sang giao diện sáng",
    },
    commandPalette: {
      triggerLabel: "Lệnh nhanh",
      shortcutHint: "⌘K",
      placeholder: "Gõ tên mục, lệnh hoặc hành động...",
      emptyMessage: "Không tìm thấy lệnh phù hợp.",
      closeLabel: "Đóng bảng lệnh",
      groups: {
        navigation: "Đi tới phần",
        actions: "Hành động nhanh",
      },
      actions: {
        toggleTheme: "Đổi giao diện Sáng / Tối",
        toggleLocale: "Chuyển ngôn ngữ (VI / EN)",
        copyUrl: "Sao chép link hồ sơ hiện tại",
        openGithub: "Mở GitHub cá nhân",
        focusTerminal: "Nhập lệnh vào Terminal hồ sơ",
      },
    },
    hero: {
      status: "TP. Hồ Chí Minh · Sẵn sàng cho cơ hội mới & hợp tác",
      timeLabel: "Giờ địa phương",
      greeting: "Xin chào, tôi là",
      name: "Nguyễn Tấn Tài.",
      perspectiveLabel: "Góc nhìn:",
      perspectives: [
        {
          id: "overview",
          label: "Tổng quan",
          headline:
            "Kỹ sư sản phẩm Full-Stack & AI-Native — tôi biến ý tưởng và bản mẫu thành ứng dụng web vận hành bền vững.",
          bio: "Hằng ngày tôi trực tiếp thiết kế kiến trúc và viết mã xuyên suốt từ giao diện, API đến cơ sở dữ liệu bằng Next.js, TypeScript, Node.js và PostgreSQL. Tôi vừa xây dựng sản phẩm web mới từ đầu, vừa chuẩn hóa các ứng dụng dựng nhanh bằng AI để sẵn sàng phục vụ người dùng thật.",
          highlights: [
            "End-to-end: UI → API → PostgreSQL → Deploy",
            "Next.js · React 19 · TypeScript · Node.js",
            "TP. Hồ Chí Minh (GMT+7) · Tiếng Việt & English",
          ],
        },
        {
          id: "recruiter",
          label: "Nhà tuyển dụng",
          headline:
            "Kỹ sư Full-Stack độc lập, tự chủ từ thiết kế schema, viết kiểm thử đến đưa sản phẩm lên production.",
          bio: "Tôi phù hợp với các đội ngũ cần người cầm trọn một luồng tính năng từ đặc tả đến lúc chạy ổn định. Tôi chú trọng TypeScript chặt chẽ, ranh giới phân quyền PostgreSQL/RLS, xử lý webhook an toàn và bộ test tự động (node:test, Playwright) để bàn giao sạch sẽ cho team.",
          highlights: [
            "Sẵn sàng: Full-time Remote hoặc tại TP. Hồ Chí Minh",
            "Tập trung độ tin cậy: RLS, transaction lock, E2E QA",
            "Giao tiếp & tài liệu rõ ràng bằng Tiếng Việt và English",
          ],
        },
        {
          id: "founder",
          label: "Founder / Dự án",
          headline:
            "Đưa MVP từ 0 đến người dùng thật, hoặc gia cố ứng dụng AI prototype để chạy ổn định khi có giao dịch.",
          bio: "Nếu bạn đã có bản mẫu từ Lovable, Bolt, Cursor, Claude hoặc cần dựng MVP mới, tôi giúp rà soát lại phân quyền DB, tách khóa bí mật về server, xử lý thanh toán Stripe / payOS VietQR chống trùng lặp và đóng gói Docker/Vercel gọn gàng.",
          highlights: [
            "0-to-1 SaaS MVP hoặc Rescue code dựng bằng AI",
            "Thanh toán Stripe / payOS VietQR & webhook idempotent",
            "Bàn giao toàn quyền repo GitHub & tài khoản hạ tầng",
          ],
        },
      ],
      primaryCta: "Khám phá chuyên môn",
      secondaryCta: "Xem GitHub",
      terminal: {
        title: "ntt-profile — bash",
        promptPlaceholder: "Gõ lệnh (vd: now, stack, chotmau, theme)...",
        runLabel: "Chạy",
        clearLabel: "Xóa log",
        helperHint:
          "Chạm một lệnh có sẵn hoặc gõ `theme`, `lang`, `clear`, `help`.",
        actionLabels: {
          github: "Mở GitHub",
          copy: "Sao chép link hồ sơ",
          projects: "Xem dự án ChốtMẫu",
        },
        quickCommands: [
          { cmd: "whoami", label: "whoami" },
          { cmd: "now", label: "now" },
          { cmd: "stack", label: "stack" },
          { cmd: "principles", label: "principles" },
          { cmd: "chotmau", label: "chotmau" },
          { cmd: "contact", label: "contact" },
          { cmd: "help", label: "help" },
        ],
        outputs: {
          whoami: {
            heading: "Nguyễn Tấn Tài · Full-Stack & AI-Native Product Engineer",
            lines: [
              "Địa điểm  : TP. Hồ Chí Minh, Việt Nam (GMT+7)",
              "Vai trò   : Xây dựng web app trọn vẹn từ UI đến DB & hạ tầng",
              "Ngôn ngữ  : Tiếng Việt · English",
              "GitHub    : github.com/giovotam2491",
            ],
            action: "github",
          },
          now: {
            heading: "Định hướng & Trạng thái hiện tại",
            lines: [
              "• Sẵn sàng cho vị trí Full-time Remote / TP. HCM (Product Engineer)",
              "• Nhận hợp tác dựng SaaS MVP từ 0 hoặc gia cố codebase dựng bằng AI",
              "• Tập trung vào Next.js, TypeScript, Node.js, PostgreSQL & thanh toán thực tế",
            ],
          },
          stack: {
            heading: "Công nghệ sử dụng hằng ngày",
            lines: [
              "Frontend  : Next.js App Router, React 19, TypeScript, Tailwind CSS, Vite",
              "Backend   : Node.js, PostgreSQL, Supabase (Auth/RLS/Storage), Streams",
              "Payments  : Stripe Webhooks, payOS VietQR, OTP Auth, Turnstile",
              "Infra/QA  : Vercel, Docker Compose, Caddy HTTPS, Playwright, node:test, Sentry",
            ],
          },
          principles: {
            heading: "3 nguyên tắc làm việc cốt lõi",
            lines: [
              "01. Dữ liệu & bảo mật đi trước: chốt schema, transaction & RLS trước UI.",
              "02. Mã nguồn dễ bàn giao: TypeScript chặt chẽ + node:test & Playwright.",
              "03. Tốc độ từ AI, kiểm chứng thủ công về kiến trúc, quyền truy cập & hiệu năng.",
            ],
          },
          chotmau: {
            heading: "ChốtMẫu — Dự án tiêu biểu",
            lines: [
              "Bài toán  : Xưởng in duyệt file qua chat rời rạc dễ gây sai đơn.",
              "Giải pháp : Link duyệt PDF nhiều trang (pdfjs-dist), ghim tọa độ, ký khóa bản in.",
              "Hệ thống  : @payos/node VietQR webhook, OTP + Turnstile, file stream backpressure.",
            ],
            action: "projects",
          },
          contact: {
            heading: "Kênh kết nối công khai",
            lines: [
              "GitHub    : https://github.com/giovotam2491",
              "Múi giờ   : GMT+7 (TP. Hồ Chí Minh)",
              "Gợi ý     : Mở GitHub hoặc sao chép link hồ sơ này để chia sẻ nhanh.",
            ],
            action: "copy",
          },
          help: {
            heading: "Danh sách lệnh hỗ trợ",
            lines: [
              "whoami · now · stack · principles · chotmau · contact",
              "theme (đổi Sáng/Tối) · lang (đổi VI/EN) · clear (xóa terminal)",
            ],
          },
        },
        themeCmdNote: "Đã đổi giao diện hiển thị.",
        langCmdNote: "Đã chuyển đổi ngôn ngữ.",
        unknownCommand:
          "Lệnh không tồn tại. Gõ `help` hoặc chạm một thẻ lệnh bên trên.",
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
      principlesTitle: "Cách tôi làm việc",
      principlesHint: "Chọn từng nguyên tắc để xem cách tôi áp dụng vào code",
      principles: [
        {
          tag: "01 · BẢO MẬT & DỮ LIỆU",
          title: "Dữ liệu & bảo mật đi trước giao diện",
          detail:
            "Tôi luôn chốt cấu trúc PostgreSQL, ràng buộc giao dịch và phân quyền sở hữu dữ liệu (RLS/ownership checks) trước khi nối sâu vào tầng UI.",
          practices: [
            "Tách khóa thanh toán, DB credentials và logic nhạy cảm hoàn toàn khỏi client bundle.",
            "Kiểm tra quyền sở hữu tài nguyên theo từng user/tenant và cấu hình PostgreSQL RLS.",
            "Thiết kế transaction lock và đối soát idempotent cho các thao tác tiền tệ hoặc khóa trạng thái.",
          ],
        },
        {
          tag: "02 · BÀN GIAO SẠCH",
          title: "Mã nguồn rõ ràng, dễ bàn giao",
          detail:
            "Tôi ưu tiên TypeScript chặt chẽ, tách biệt cấu trúc sạch sẽ và viết sẵn kiểm thử tự động (node:test, Playwright) để đội ngũ kế tiếp dễ tiếp quản.",
          practices: [
            "Tổ chức module rõ ràng theo chức năng với TypeScript kiểm tra kiểu chặt ở cả frontend và API.",
            "Viết kiểm thử API (node:test) và luồng trình duyệt quan trọng (Playwright E2E) trước khi deploy.",
            "Đóng gói môi trường chạy thống nhất bằng Docker Compose hoặc Vercel kèm script sao lưu dữ liệu.",
          ],
        },
        {
          tag: "03 · AI CÓ KIỂM SOÁT",
          title: "Tốc độ từ AI, kiểm chứng bằng kỹ thuật",
          detail:
            "Tôi tận dụng AI để tăng tốc triển khai các lát cắt tính năng, nhưng mọi quyết định về kiến trúc, bảo mật và hiệu năng đều được rà soát và kiểm chứng thủ công.",
          practices: [
            "Rà soát các điểm AI thường bỏ sót: race condition, lộ API route công khai và spam form.",
            "Thay thế cơ chế đọc toàn bộ file vào RAM bằng stream có kiểm soát backpressure khi tải tệp lớn.",
            "Gắn Sentry theo dõi lỗi thực tế ngay từ bản chạy đầu tiên để xử lý nhanh bất thường.",
          ],
        },
      ],
    },
    focus: {
      index: "02",
      label: "Chuyên môn",
      title: "Những bài toán tôi làm tốt nhất",
      filterHint:
        "Chọn một hướng chuyên môn để lọc & tô sáng công nghệ liên quan",
      clearFilterLabel: "Bỏ lọc chuyên môn",
      areas: [
        {
          id: "mvp",
          number: "01",
          title: "Xây dựng SaaS & Web App từ 0 đến Production",
          detail:
            "Tôi phụ trách trọn vẹn vòng đời phát triển một sản phẩm web: thiết kế kiến trúc Next.js App Router, React 19, TypeScript, API Node.js và cơ sở dữ liệu PostgreSQL hoặc Supabase cho đến lúc chạy thật.",
          relatedTools: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "REST APIs",
            "Vercel",
          ],
        },
        {
          id: "ai-rescue",
          number: "02",
          title: "Chuẩn hóa & gia cố mã nguồn dựng bằng AI",
          detail:
            "Tôi kiểm tra và tái cấu trúc các ứng dụng tạo nhanh từ Lovable, Bolt, Cursor hoặc Claude: rà soát bảo mật DB/RLS, vá lỗ hổng phân quyền API, xử lý race condition thanh toán, dọn sạch repo và cấu hình deploy ổn định.",
          relatedTools: [
            "TypeScript",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "OAuth / RBAC",
            "Stripe Webhooks",
            "payOS VietQR",
            "Cloudflare Turnstile",
            "node:test",
            "Playwright",
          ],
        },
        {
          id: "ops",
          number: "03",
          title: "Luồng nghiệp vụ phức tạp, thanh toán & vận hành",
          detail:
            "Tôi xử lý các bài toán thực tế như đối soát webhook Stripe và payOS VietQR an toàn, stream tệp và PDF dung lượng lớn, xây công cụ quản trị nội bộ, đóng gói Docker/Caddy, giám sát Sentry và kiểm thử Playwright/node:test.",
          relatedTools: [
            "Node.js",
            "File Streams",
            "PDF.js / Three.js",
            "Stripe Webhooks",
            "payOS VietQR",
            "OTP Auth",
            "Docker Compose",
            "Caddy HTTPS",
            "Playwright",
            "node:test",
            "Sentry",
          ],
        },
      ],
      stackTitle: "Bảng công nghệ tương tác",
      allCategoryLabel: "Tất cả",
      toolHint: "Chạm vào từng công nghệ để xem cách tôi áp dụng thực tế",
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
      toolNotes: {
        "Next.js (App Router)":
          "Khung chính cho các ứng dụng web & SaaS mới: tách rõ Server/Client Component, SEO metadata và tối ưu tốc độ tải trang.",
        "React 19":
          "Xây dựng giao diện tương tác mượt, quản lý state rõ ràng cho form phức tạp, dashboard và trình duyệt tài liệu.",
        TypeScript:
          "Kiểm soát kiểu dữ liệu xuyên suốt từ schema DB, payload API tới UI để giảm lỗi runtime khi mở rộng sản phẩm.",
        "Tailwind CSS":
          "Thiết kế hệ thống giao diện gọn, nhất quán token màu Sáng/Tối và responsive tốt từ màn hình 320px.",
        Vite:
          "Dùng khi xây dựng SPA hoặc công cụ web cần bundle nhanh và cấu hình nhẹ như giao diện duyệt mẫu ChốtMẫu.",
        "PDF.js / Three.js":
          "Render PDF nhiều trang trực tiếp trên trình duyệt (pdfjs-dist) kết hợp không gian xem trước 3D với Three.js.",
        "Node.js":
          "Xây dựng backend API, xử lý luồng nghiệp vụ, xác thực webhook và quản lý I/O bất đồng bộ.",
        PostgreSQL:
          "Thiết kế bảng quan hệ, khóa giao dịch (transaction lock), RLS và script sao lưu định kỳ cho dữ liệu quan trọng.",
        "Supabase (Auth/RLS/Storage)":
          "Triển khai nhanh Auth, phân quyền theo dòng (RLS) và lưu trữ tệp bảo mật cho các MVP cần ra mắt sớm.",
        "REST APIs":
          "Thiết kế endpoint rõ ràng, kiểm tra quyền sở hữu chặt chẽ và xử lý lỗi nhất quán giữa client và server.",
        "File Streams":
          "Truyền tải tệp thiết kế và PDF dung lượng lớn theo luồng kèm kiểm soát backpressure để tránh tràn RAM server.",
        "Stripe Webhooks":
          "Xác minh chữ ký webhook và xử lý idempotent khi cập nhật trạng thái thanh toán hoặc gói thuê bao.",
        "payOS VietQR":
          "Tích hợp thanh toán cọc và đối soát giao dịch VietQR tự động cho thị trường Việt Nam qua @payos/node.",
        "OTP Auth":
          "Xác thực người dùng bằng mã OTP kết hợp kiểm soát tần suất gọi và hết hạn phiên an toàn.",
        "Cloudflare Turnstile":
          "Chặn bot và spam tại các điểm truy cập công khai hoặc link gửi biểu mẫu mà không làm phiền người dùng thật.",
        "OAuth / RBAC":
          "Phân tách quyền quản trị viên, nhân sự vận hành và khách hàng theo từng phạm vi dữ liệu cụ thể.",
        Vercel:
          "Triển khai nhanh các dự án Next.js với preview deploy tự động theo từng nhánh Git.",
        "Docker Compose":
          "Đóng gói đồng bộ ứng dụng, PostgreSQL và dịch vụ phụ trợ để chạy ổn định trên VPS hoặc môi trường tự chủ.",
        "Caddy HTTPS":
          "Làm reverse proxy cấp chứng chỉ HTTPS tự động và định tuyến lưu lượng gọn nhẹ trước container Node.js.",
        Playwright:
          "Viết kiểm thử end-to-end mô phỏng thao tác thật trên trình duyệt cho các luồng đăng nhập, duyệt và thanh toán.",
        "node:test":
          "Chạy bộ kiểm thử API và logic nghiệp vụ bằng test runner tích hợp sẵn của Node.js, không rườm rà phụ thuộc.",
        Sentry:
          "Ghi nhận và cảnh báo lỗi phát sinh ở cả frontend lẫn backend ngay khi sản phẩm vận hành thực tế.",
      },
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
        expandLabel: "Khám phá kiến trúc & mô phỏng luồng",
        collapseLabel: "Thu gọn chi tiết kỹ thuật",
        architectureTitle: "Luồng kiến trúc tương tác",
        traceStartLabel: "Chạy mô phỏng luồng",
        traceStopLabel: "Dừng mô phỏng",
        activeStepLabel: "Chi tiết lớp đang chọn",
        architectureSteps: [
          {
            step: "01",
            title: "Giao diện duyệt",
            detail: "React 19 + Vite + pdfjs-dist + Three.js",
            flowDetail:
              "Khách mở link duy nhất để xem PDF nhiều trang bằng pdfjs-dist, xoay/xem bề mặt với Three.js, chạm ghim tọa độ sửa và ký tay xác nhận.",
            relatedStack: [
              "React 19",
              "TypeScript",
              "Vite",
              "pdfjs-dist",
              "Three.js",
              "GSAP",
            ],
          },
          {
            step: "02",
            title: "API & Xác thực",
            detail: "Node.js TypeScript + OTP + Turnstile",
            flowDetail:
              "Backend Node.js TypeScript xác minh token Cloudflare Turnstile, kiểm tra phiên OTP và đối chiếu quyền sở hữu trước khi cho phép tải hay khóa bản in.",
            relatedStack: ["Node.js", "TypeScript", "Cloudflare Turnstile"],
          },
          {
            step: "03",
            title: "PostgreSQL & Stream",
            detail: "PostgreSQL (pg) + file stream backpressure",
            flowDetail:
              "Trạng thái revision khóa cứng được lưu an toàn trong PostgreSQL, còn file thiết kế dung lượng lớn được truyền theo luồng có kiểm soát backpressure.",
            relatedStack: ["PostgreSQL", "Node.js"],
          },
          {
            step: "04",
            title: "payOS & Sentry",
            detail: "@payos/node VietQR webhook + Sentry",
            flowDetail:
              "Khi khách quét mã VietQR đặt cọc, webhook @payos/node xác thực chữ ký và ghi sổ cái chống trùng lặp; mọi ngoại lệ được đẩy ngay về Sentry.",
            relatedStack: ["@payos/node", "Sentry", "PostgreSQL"],
          },
          {
            step: "05",
            title: "Docker, Caddy & QA",
            detail: "Docker Compose + Caddy HTTPS + Playwright & node:test",
            flowDetail:
              "Toàn bộ dịch vụ chạy sau Caddy HTTPS trong Docker Compose, đi kèm script backup PostgreSQL và bộ kiểm thử API node:test + Playwright E2E.",
            relatedStack: [
              "Docker & Caddy",
              "Playwright & node:test",
              "Sentry",
            ],
          },
        ],
        stackLabel: "Công nghệ trong dự án (highlight theo node)",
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
      paletteHint: "Mẹo: nhấn ⌘K (hoặc nút Lệnh nhanh trên thanh tiêu đề) để điều hướng và thử giao diện.",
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
    theme: {
      lightLabel: "Light",
      darkLabel: "Dark",
      toggleToDark: "Switch to dark theme",
      toggleToLight: "Switch to light theme",
      switchedToDark: "Switched to dark theme",
      switchedToLight: "Switched to light theme",
    },
    commandPalette: {
      triggerLabel: "Command",
      shortcutHint: "⌘K",
      placeholder: "Jump to a section or run a quick action...",
      emptyMessage: "No matching commands found.",
      closeLabel: "Close command palette",
      groups: {
        navigation: "Sections",
        actions: "Quick Actions",
      },
      actions: {
        toggleTheme: "Toggle Light / Dark theme",
        toggleLocale: "Switch language (VI / EN)",
        copyUrl: "Copy current profile link",
        openGithub: "Open GitHub profile",
        focusTerminal: "Focus interactive bio terminal",
      },
    },
    hero: {
      status: "Ho Chi Minh City · Open to roles & collaborations",
      timeLabel: "Local time",
      greeting: "Hello, I'm",
      name: "Nguyen Tan Tai.",
      perspectiveLabel: "View as:",
      perspectives: [
        {
          id: "overview",
          label: "Overview",
          headline:
            "Full-Stack & AI-Native Product Engineer — I turn product ideas and prototypes into durable web software.",
          bio: "Every day I design architecture and write code end-to-end across UI, APIs, and databases using Next.js, TypeScript, Node.js, and PostgreSQL. I build new web products from scratch and harden AI-generated prototypes so they hold up in real production use.",
          highlights: [
            "End-to-end: UI → API → PostgreSQL → Deploy",
            "Next.js · React 19 · TypeScript · Node.js",
            "Ho Chi Minh City (GMT+7) · Vietnamese & English",
          ],
        },
        {
          id: "recruiter",
          label: "Recruiter",
          headline:
            "Autonomous Full-Stack Engineer owning schema design, API security, automated QA, and production delivery.",
          bio: "I fit product teams looking for an engineer who can own a feature slice from technical spec to live deployment. I care deeply about strict TypeScript contracts, PostgreSQL/RLS boundaries, idempotent webhooks, and node:test + Playwright verification for smooth team handover.",
          highlights: [
            "Open to: Full-time Remote or Ho Chi Minh City",
            "Reliability first: RLS, transaction locks, E2E checks",
            "Clear written communication in Vietnamese & English",
          ],
        },
        {
          id: "founder",
          label: "Founder / Client",
          headline:
            "Ship a production SaaS MVP from zero, or harden an AI-built prototype before real users and payments arrive.",
          bio: "Whether you have an early build from Lovable, Bolt, Cursor, or Claude or are starting fresh, I lock down database access, isolate server-only secrets, wire idempotent Stripe / payOS VietQR billing, and hand over a clean Docker or Vercel deployment.",
          highlights: [
            "0-to-1 SaaS MVP builds & AI prototype rescue",
            "Stripe / payOS VietQR billing & idempotent webhooks",
            "Full GitHub repo & infrastructure ownership handover",
          ],
        },
      ],
      primaryCta: "Explore my focus",
      secondaryCta: "View GitHub",
      terminal: {
        title: "ntt-profile — bash",
        promptPlaceholder: "Type a command (e.g. now, stack, chotmau, theme)...",
        runLabel: "Run",
        clearLabel: "Clear",
        helperHint:
          "Tap a preset command or type `theme`, `lang`, `clear`, `help`.",
        actionLabels: {
          github: "Open GitHub",
          copy: "Copy profile link",
          projects: "Jump to ChốtMẫu",
        },
        quickCommands: [
          { cmd: "whoami", label: "whoami" },
          { cmd: "now", label: "now" },
          { cmd: "stack", label: "stack" },
          { cmd: "principles", label: "principles" },
          { cmd: "chotmau", label: "chotmau" },
          { cmd: "contact", label: "contact" },
          { cmd: "help", label: "help" },
        ],
        outputs: {
          whoami: {
            heading: "Nguyen Tan Tai · Full-Stack & AI-Native Product Engineer",
            lines: [
              "Location  : Ho Chi Minh City, Vietnam (GMT+7)",
              "Scope     : End-to-end web products from UI to DB & infra",
              "Languages : Vietnamese · English",
              "GitHub    : github.com/giovotam2491",
            ],
            action: "github",
          },
          now: {
            heading: "Current Focus & Availability",
            lines: [
              "• Open to Full-time Remote / Ho Chi Minh City Product Engineer roles",
              "• Available for 0-to-1 SaaS MVPs & hardening AI-generated codebases",
              "• Building daily with Next.js, TypeScript, Node.js & PostgreSQL",
            ],
          },
          stack: {
            heading: "Daily Engineering Stack",
            lines: [
              "Frontend  : Next.js App Router, React 19, TypeScript, Tailwind CSS, Vite",
              "Backend   : Node.js, PostgreSQL, Supabase (Auth/RLS/Storage), Streams",
              "Payments  : Stripe Webhooks, payOS VietQR, OTP Auth, Turnstile",
              "Infra/QA  : Vercel, Docker Compose, Caddy HTTPS, Playwright, node:test, Sentry",
            ],
          },
          principles: {
            heading: "3 Core Engineering Principles",
            lines: [
              "01. Data & security first: lock down schema, transactions & RLS before UI.",
              "02. Handover-ready code: strict TypeScript + node:test & Playwright checks.",
              "03. AI speed with manual rigor across architecture, auth & performance.",
            ],
          },
          chotmau: {
            heading: "ChốtMẫu — Representative Case Study",
            lines: [
              "Problem   : Costly print mistakes caused by scattered chat approvals.",
              "Solution  : Multi-page PDF proofing (pdfjs-dist), pin edits & sign-off lock.",
              "Backend   : @payos/node VietQR webhook, OTP + Turnstile, streamed uploads.",
            ],
            action: "projects",
          },
          contact: {
            heading: "Public Links & Timezone",
            lines: [
              "GitHub    : https://github.com/giovotam2491",
              "Timezone  : GMT+7 (Ho Chi Minh City)",
              "Shortcut  : Open GitHub or copy this profile link to share with your team.",
            ],
            action: "copy",
          },
          help: {
            heading: "Supported Commands",
            lines: [
              "whoami · now · stack · principles · chotmau · contact",
              "theme (toggle Light/Dark) · lang (toggle VI/EN) · clear (reset log)",
            ],
          },
        },
        themeCmdNote: "Theme updated.",
        langCmdNote: "Language switched.",
        unknownCommand:
          "Command not found. Type `help` or tap one of the command pills above.",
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
      principlesTitle: "How I work",
      principlesHint: "Select any principle to inspect concrete engineering practices",
      principles: [
        {
          tag: "01 · DATA & SECURITY",
          title: "Data & security before UI wiring",
          detail:
            "I define PostgreSQL schemas, transactional locks, and ownership boundaries (RLS and server-side checks) before building out interface layers.",
          practices: [
            "Isolate payment keys, database credentials, and privileged logic strictly from client bundles.",
            "Enforce per-user/tenant ownership checks alongside PostgreSQL RLS rules.",
            "Use transactional locks and idempotent reconciliation for payments and lockable state transitions.",
          ],
        },
        {
          tag: "02 · HANDOVER READY",
          title: "Handover-ready TypeScript & automated checks",
          detail:
            "I keep repositories strictly typed, modular, and backed by automated API and browser tests (node:test, Playwright) so any engineer can step in smoothly.",
          practices: [
            "Maintain clean module boundaries with strict TypeScript contracts across frontend and backend.",
            "Verify API behavior (node:test) and critical browser journeys (Playwright E2E) before shipping.",
            "Package reproducible deployments via Docker Compose or Vercel paired with backup scripts.",
          ],
        },
        {
          tag: "03 · DISCIPLINED AI",
          title: "AI-assisted speed paired with manual verification",
          detail:
            "I use AI to accelerate vertical slices while reviewing architecture, edge cases, secrets isolation, and performance constraints by hand.",
          practices: [
            "Audit common AI blind spots: race conditions, exposed public endpoints, and form spam vectors.",
            "Replace full-buffer file uploads with backpressure-safe streaming to keep memory predictable.",
            "Instrument production error tracking with Sentry from day one to catch regressions early.",
          ],
        },
      ],
    },
    focus: {
      index: "02",
      label: "Focus",
      title: "Where I contribute most",
      filterHint: "Select a focus track to highlight matching stack tools below",
      clearFilterLabel: "Clear track filter",
      areas: [
        {
          id: "mvp",
          number: "01",
          title: "0-to-1 SaaS & Web Applications",
          detail:
            "I take web products from early technical specs to live deployment using Next.js App Router, React 19, TypeScript, Node.js, and PostgreSQL or Supabase.",
          relatedTools: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "REST APIs",
            "Vercel",
          ],
        },
        {
          id: "ai-rescue",
          number: "02",
          title: "Hardening AI-Generated Codebases",
          detail:
            "I audit and stabilize applications drafted with Lovable, Bolt, Cursor, or Claude—fixing database RLS rules, API authorization gaps, billing race conditions, and deployment setups.",
          relatedTools: [
            "TypeScript",
            "PostgreSQL",
            "Supabase (Auth/RLS/Storage)",
            "OAuth / RBAC",
            "Stripe Webhooks",
            "payOS VietQR",
            "Cloudflare Turnstile",
            "node:test",
            "Playwright",
          ],
        },
        {
          id: "ops",
          number: "03",
          title: "Complex Workflows, Billing & Production Ops",
          detail:
            "I build resilient Stripe and payOS VietQR webhook flows, streaming pipelines for large PDFs and media, internal admin tools, Docker/Caddy deployments, Sentry monitoring, and Playwright/node:test suites.",
          relatedTools: [
            "Node.js",
            "File Streams",
            "PDF.js / Three.js",
            "Stripe Webhooks",
            "payOS VietQR",
            "OTP Auth",
            "Docker Compose",
            "Caddy HTTPS",
            "Playwright",
            "node:test",
            "Sentry",
          ],
        },
      ],
      stackTitle: "Interactive Stack Explorer",
      allCategoryLabel: "All",
      toolHint: "Tap any technology chip to see how I use it in production",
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
      toolNotes: {
        "Next.js (App Router)":
          "Primary framework for new SaaS & web products, structuring Server/Client boundaries, metadata, and clean routing.",
        "React 19":
          "Builds responsive interactive workflows, stateful editors, dashboards, and document inspection views.",
        TypeScript:
          "Enforces shared type safety from PostgreSQL data models through API contracts into React UI components.",
        "Tailwind CSS":
          "Maintains consistent Light/Dark semantic tokens and clean mobile-first layouts down to 320px viewports.",
        Vite:
          "Powers fast client builds for focused web tools like the ChốtMẫu proofing interface.",
        "PDF.js / Three.js":
          "Renders multi-page PDFs in-browser (pdfjs-dist) paired with interactive 3D surface previews via Three.js.",
        "Node.js":
          "Runs backend REST services, webhook processors, authentication gates, and async file pipelines.",
        PostgreSQL:
          "Handles relational schemas, transactional locks, Row-Level Security (RLS), and scheduled backup scripts.",
        "Supabase (Auth/RLS/Storage)":
          "Accelerates Auth, row-level access policies, and controlled file storage when launching lean MVPs.",
        "REST APIs":
          "Structured endpoints with strict ownership validation, input checks, and predictable error contracts.",
        "File Streams":
          "Streams large artwork and PDF uploads with backpressure control instead of buffering entire files in RAM.",
        "Stripe Webhooks":
          "Verifies webhook signatures and applies idempotent ledger updates across subscription and checkout events.",
        "payOS VietQR":
          "Integrates automated VietQR deposit links and verified webhook settlement via @payos/node.",
        "OTP Auth":
          "Implements time-bound OTP verification paired with rate limits and safe session handling.",
        "Cloudflare Turnstile":
          "Guards public endpoints and share links against automated spam without hurting real user UX.",
        "OAuth / RBAC":
          "Separates admin, operator, and client permissions clearly across application routes and database policies.",
        Vercel:
          "Ships Next.js applications with zero-config preview deployments tied directly to Git branches.",
        "Docker Compose":
          "Packages Node.js services, PostgreSQL, and reverse proxies into reproducible self-hosted deployments.",
        "Caddy HTTPS":
          "Terminates automatic TLS certificates and handles clean reverse proxying in front of containerized apps.",
        Playwright:
          "Automates end-to-end browser tests covering critical flows like proofing, sign-off, and checkout.",
        "node:test":
          "Runs fast built-in Node.js API and unit test suites with zero extra test runner bloat.",
        Sentry:
          "Captures runtime exceptions across client and server so production issues surface immediately.",
      },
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
        expandLabel: "Inspect architecture & trace flow",
        collapseLabel: "Hide technical details",
        architectureTitle: "Interactive System Architecture",
        traceStartLabel: "Trace Request Flow",
        traceStopLabel: "Stop Trace",
        activeStepLabel: "Selected Node Detail",
        architectureSteps: [
          {
            step: "01",
            title: "Proof UI",
            detail: "React 19 + Vite + pdfjs-dist + Three.js",
            flowDetail:
              "Clients open a single share link to inspect multi-page PDFs with pdfjs-dist, preview surfaces in Three.js, pin coordinates, and sign to freeze the revision.",
            relatedStack: [
              "React 19",
              "TypeScript",
              "Vite",
              "pdfjs-dist",
              "Three.js",
              "GSAP",
            ],
          },
          {
            step: "02",
            title: "API & Auth",
            detail: "Node.js TypeScript + OTP + Turnstile",
            flowDetail:
              "The Node.js TypeScript API verifies Cloudflare Turnstile tokens, validates OTP sessions, and enforces upload ownership before mutations run.",
            relatedStack: ["Node.js", "TypeScript", "Cloudflare Turnstile"],
          },
          {
            step: "03",
            title: "PostgreSQL & Streams",
            detail: "PostgreSQL (pg) + file stream backpressure",
            flowDetail:
              "Locked revision records commit atomically in PostgreSQL while large print assets stream through Node.js with backpressure control.",
            relatedStack: ["PostgreSQL", "Node.js"],
          },
          {
            step: "04",
            title: "payOS & Sentry",
            detail: "@payos/node VietQR webhook + Sentry",
            flowDetail:
              "When a client settles a VietQR deposit, @payos/node validates the webhook signature and updates the ledger idempotently; Sentry captures any runtime anomalies.",
            relatedStack: ["@payos/node", "Sentry", "PostgreSQL"],
          },
          {
            step: "05",
            title: "Docker, Caddy & QA",
            detail: "Docker Compose + Caddy HTTPS + Playwright & node:test",
            flowDetail:
              "Services run inside Docker Compose behind Caddy HTTPS alongside PostgreSQL backup scripts and automated node:test + Playwright E2E coverage.",
            relatedStack: [
              "Docker & Caddy",
              "Playwright & node:test",
              "Sentry",
            ],
          },
        ],
        stackLabel: "Project Stack (highlights active node)",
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
      paletteHint: "Tip: press ⌘K (or Command in the header) to navigate quickly or switch themes.",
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

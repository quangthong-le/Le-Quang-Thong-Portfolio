"use client";

import type { ProjectSection as ProjectSectionContent } from "@/src/content/projects";
import { usePortfolioPreferences } from "./usePortfolioPreferences";
import { MediaLightbox } from "./MediaLightbox";

function SectionHeading({ id, children }: { id: string; children: string }) {
  return <h2 id={`${id}-title`}>{children}</h2>;
}

function assertNever(section: never): never {
  throw new Error(`Unsupported project section type: ${JSON.stringify(section)}`);
}

function getLocalizedProjectContent(slug: string, section: ProjectSectionContent, language: "en" | "vi") {
  if (language !== "vi") {
    return section;
  }

  const translations: Record<string, Record<string, ProjectSectionContent>> = {
    "pro-caphe": {
      "audit-and-diagnosis": {
        type: "decision",
        id: "audit-and-diagnosis",
        heading: "Xây dựng bằng chứng trước khi thiết kế lại website",
        introduction:
          "Tôi tạo một kho dữ liệu hoàn chỉnh về nội dung và URL, sau đó đánh giá nhu cầu tìm kiếm, bản đồ từ khóa, sự cạnh tranh giữa các trang, liên kết nội bộ, chuyển hướng, siêu dữ liệu, lập chỉ mục, vấn đề kỹ thuật và vai trò của từng trang trong hành trình người dùng mục tiêu.",
        items: [
          { label: "Giữ lại", description: "Nội dung liên quan, hữu ích và đã hỗ trợ đúng chủ đề và nhu cầu của người dùng." },
          { label: "Cập nhật", description: "Các trang có tiềm năng nhưng còn yếu ở mức độ phù hợp với mục đích tìm kiếm, cấu trúc, độ sâu, siêu dữ liệu hoặc lộ trình chuyển đổi." },
          { label: "Gộp lại", description: "Các trang chồng chéo làm mờ rõ ràng về chủ đề hoặc cạnh tranh trên cùng một truy vấn." },
          { label: "Xóa bỏ", description: "Các trang cũ, không cần thiết, lệch chủ đề hoặc giá trị thấp, không hỗ trợ định hướng thương hiệu." },
          { label: "Chuyển hướng", description: "Các URL cũ cần một đích đến phù hợp sau khi hợp nhất hoặc loại bỏ." },
        ],
      },
      "site-structure": {
        type: "media",
        id: "site-structure",
        heading: "Cấu trúc lại website theo chủ đề và nhu cầu người dùng",
        introduction:
          "Tôi chuyển kết quả kiểm toán thành một sơ đồ website mới, kết nối kiến thức về cà phê, danh mục sản phẩm, thiết bị, dịch vụ và các trang công ty. Mỗi chủ đề đều có vị trí rõ ràng hơn trong toàn bộ website.",
        image: {
          src: "/images/projects/pro-caphe-site-structure.webp",
          width: 1196,
          height: 1054,
          alt: "Sơ đồ tư duy cho cấu trúc website Pro Cà Phê sau khi tái cấu trúc theo kiến thức cà phê, sản phẩm, thiết bị, dịch vụ, tin tức và trang công ty",
          caption: "Cấu trúc website đề xuất kết nối các chủ đề thông tin với sản phẩm cà phê, thiết bị, dịch vụ và các trang hỗ trợ thương hiệu.",
          presentation: "evidence",
        },
      },
      "content-plan": {
        type: "media",
        id: "content-plan",
        heading: "Chuyển cấu trúc mới thành kế hoạch nội dung",
        introduction:
          "Tôi ánh xạ các chủ đề cốt lõi và phụ trợ theo gốc, hạt, nút, loại trang, ý định tìm kiếm, từ khóa mục tiêu và URL. Điều này tạo ra một kế hoạch thực tế cho danh mục, sản phẩm, dịch vụ, trang trụ và các nhóm chủ đề.",
        image: {
          src: "/images/projects/pro-caphe-content-plan.webp",
          width: 1795,
          height: 877,
          alt: "Kế hoạch nội dung Pro Cà Phê cho các phần website, cụm chủ đề, loại trang, tiêu đề, URL, từ khóa, khối lượng tìm kiếm, độ khó, ý định và trạng thái triển khai",
          caption: "Một phần trong kế hoạch nội dung đang làm việc, bao gồm loại trang, tiêu đề, URL, từ khóa, số liệu tìm kiếm, ý định và trạng thái triển khai.",
          presentation: "evidence",
        },
      },
      "ux-ui-and-implementation": {
        type: "text",
        id: "ux-ui-and-implementation",
        heading: "Thiết kế trải nghiệm và đưa nó tới khi ra mắt",
        body:
          "Tôi thiết kế lại cấu trúc, mô-đun nội dung, điều hướng, lời kêu gọi hành động, nhịp độ hình ảnh và yêu cầu đáp ứng trên nhiều thiết bị. Sau đó, tôi làm việc với bộ phận IT trong quá trình triển khai và hoàn tất kiểm tra liên kết nội bộ, siêu dữ liệu, chuyển hướng, lập chỉ mục, độ phản hồi và QA trước khi ra mắt.",
      },
      "before-and-after": {
        type: "comparison",
        id: "before-and-after",
        heading: "Trước và sau",
        images: [
          {
            src: "/images/projects/pro-caphe-before.webp",
            width: 402,
            height: 2048,
            alt: "Trang chủ Pro Cà Phê trước khi thiết kế lại nội dung và UX/UI",
            label: "Trước",
            caption: "Trang chủ trước đó tập trung quá nhiều vào sản phẩm và không tạo được cầu nối chặt chẽ giữa lưu lượng tìm kiếm thông tin và toàn bộ hệ sinh thái thương hiệu.",
            presentation: "document",
          },
          {
            src: "/images/projects/pro-caphe-after.webp",
            width: 2880,
            height: 13888,
            alt: "Trang chủ Pro Cà Phê sau khi thiết kế lại nội dung và UX/UI",
            label: "Sau",
            caption: "Trang chủ mới sử dụng trật tự biên tập rõ ràng hơn, giới thiệu kiến thức về cà phê và câu chuyện về nguồn gốc, đồng thời tạo các lộ trình theo ngữ cảnh hướng tới sản phẩm và yêu cầu kinh doanh.",
            presentation: "document",
          },
        ],
      },
      outcome: {
        type: "outcome",
        id: "outcome",
        heading: "Kết quả triển khai",
        body:
          "Trải nghiệm mới đã đi vào hoạt động. Tổng cộng 872 mục nội dung cũ đã được xử lý theo các hành động xóa, hợp nhất hoặc cập nhật, và website hiện thể hiện một hệ sinh thái cà phê hợp lý hơn với các lộ trình rõ ràng từ khám phá thông tin đến trang sản phẩm và trang liên hệ.",
        note:
          "Vì bản thiết kế đã được công bố gần đây, tôi coi hiệu suất là giai đoạn theo dõi sau ra mắt thay vì khẳng định tăng SEO hoặc chuyển đổi trước khi có đủ dữ liệu.",
      },
    },
    "multi-site-seo-growth": {
      challenge: {
        type: "text",
        id: "challenge",
        heading: "Hoạt động hiệu quả mà không sao chép trải nghiệm",
        body:
          "Một nền tảng kỹ thuật chung giúp triển khai nhanh hơn, nhưng mỗi website vẫn cần trọng tâm chủ đề, nội dung, hình ảnh và cách trình bày riêng. Thử thách là giữ cho quy trình làm việc nhất quán đồng thời cho mỗi site có nội dung và trải nghiệm người dùng riêng.",
      },
      "workflow": {
        type: "workflow",
        id: "workflow",
        heading: "Cách tôi quản lý công việc",
        steps: [
          { number: "01", title: "Nghiên cứu", description: "Đánh giá niche, nhu cầu tìm kiếm, cơ hội chủ đề và bối cảnh miền." },
          { number: "02", title: "Cấu trúc", description: "Xây dựng kiến trúc website, cụm chủ đề, bản đồ từ khóa, danh mục và kế hoạch xuất bản." },
          { number: "03", title: "Xây dựng", description: "Thiết lập WordPress và nền tảng kỹ thuật có thể tái sử dụng." },
          { number: "04", title: "Phân biệt hóa", description: "Viết lại đoạn văn cần thiết, thay hình ảnh, điều chỉnh chi tiết bố cục và phù hợp từng website với chủ đề và đối tượng mục tiêu." },
          { number: "05", title: "Xuất bản và tối ưu", description: "Viết trang chủ thủ công, dùng bản nháp hỗ trợ bởi AI cho nội dung phụ, cấu trúc tiêu đề, thêm siêu dữ liệu và liên kết nội bộ, hoàn tất kiểm tra xuất bản." },
          { number: "06", title: "Giám sát", description: "Gửi và xác nhận lập chỉ mục, xem dữ liệu Google Search Console, theo dõi truy vấn và trang, phản ứng với thay đổi về khả năng hiển thị." },
        ],
      },
      "search-evidence": {
        type: "evidence",
        id: "search-evidence",
        heading: "Ảnh chụp Google Search Console",
        introduction:
          "Sáu ảnh chụp trong ba tháng được hiển thị riêng từng site để rõ ràng hơn sự khác biệt về khả năng hiển thị và độ biến động giữa các thuộc tính.",
        caption: "Ảnh chụp Google Search Console trong ba tháng do dự án cung cấp. Tên thuộc tính vẫn được hiển thị với sự đồng ý của chủ sở hữu.",
        items: [
          { label: "Site 01", period: "Ba tháng", clicks: "915", impressions: "20,1K", ctr: "4,6%", averagePosition: "8,5", image: { src: "/images/projects/gsc-site-01.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 01 showing 915 clicks, 20.1K impressions, 4.6% CTR, and average position 8.5", label: "Site 01", presentation: "evidence" } },
          { label: "Site 02", period: "Ba tháng", clicks: "153", impressions: "5,27K", ctr: "2,9%", averagePosition: "8,3", image: { src: "/images/projects/gsc-site-02.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 02 showing 153 clicks, 5.27K impressions, 2.9% CTR, and average position 8.3", label: "Site 02", presentation: "evidence" } },
          { label: "Site 03", period: "Ba tháng", clicks: "22,2K", impressions: "278K", ctr: "8%", averagePosition: "7,1", image: { src: "/images/projects/gsc-site-03.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 03 showing 22.2K clicks, 278K impressions, 8% CTR, and average position 7.1", label: "Site 03", presentation: "evidence" } },
          { label: "Site 04", period: "Ba tháng", clicks: "207", impressions: "2,43K", ctr: "8,5%", averagePosition: "14,8", image: { src: "/images/projects/gsc-site-04.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 04 showing 207 clicks, 2.43K impressions, 8.5% CTR, and average position 14.8", label: "Site 04", presentation: "evidence" } },
          { label: "Site 05", period: "Ba tháng", clicks: "333", impressions: "8,95K", ctr: "3,7%", averagePosition: "8,7", image: { src: "/images/projects/gsc-site-05.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 05 showing 333 clicks, 8.95K impressions, 3.7% CTR, and average position 8.7", label: "Site 05", presentation: "evidence" } },
          { label: "Site 06", period: "Ba tháng", clicks: "151", impressions: "6,61K", ctr: "2,3%", averagePosition: "16,7", image: { src: "/images/projects/gsc-site-06.webp", width: 2048, height: 819, alt: "Google Search Console snapshot for niche website 06 showing 151 clicks, 6.61K impressions, 2.3% CTR, and average position 16.7", label: "Site 06", presentation: "evidence" } },
        ],
      },
    },
    "wordpress-ecommerce-deployment": {
      challenge: {
        type: "text",
        id: "challenge",
        heading: "Triển khai nhanh mà không xuất bản trải nghiệm sao chép",
        body:
          "Điểm khởi đầu là một nền tảng WordPress đang tồn tại. Nhiệm vụ không chỉ là sao chép sang miền mới, mà là điều chỉnh website để tài sản mới có nội dung, hình ảnh, chi tiết trực quan và mức độ phù hợp với tìm kiếm khác biệt, đồng thời vẫn giữ được một thiết lập kỹ thuật hiệu quả.",
      },
      "work-completed": {
        type: "list",
        id: "work-completed",
        heading: "Công việc đã hoàn thành",
        items: [
          "Di chuyển, cài đặt và cấu hình WordPress",
          "Điều chỉnh nội dung, hình ảnh, bố cục và điều hướng",
          "Kiểm tra sản phẩm, giỏ hàng và thanh toán WooCommerce",
          "SEO trên trang, liên kết nội bộ, sitemap và thiết lập lập chỉ mục",
          "Kiểm tra đáp ứng trên thiết bị di động, ra mắt, Google Search Console và QA sau ra mắt",
        ],
      },
      "website-preview": {
        type: "media",
        id: "website-preview",
        heading: "Website thương mại điện tử đã ra mắt",
        image: {
          src: "/images/projects/facingforward-homepage.webp",
          width: 890,
          height: 2048,
          alt: "Trang chủ website thương mại điện tử WordPress sau di chuyển và điều chỉnh",
          caption: "Trang chủ sau khi di chuyển, điều chỉnh nội dung và hình ảnh, cấu hình cửa hàng và kiểm tra trước khi ra mắt.",
          presentation: "browser",
        },
      },
      outcome: {
        type: "outcome",
        id: "outcome",
        heading: "Kết quả ra mắt",
        body:
          "Website đã được ra mắt với nội dung và cách trình bày riêng, trải nghiệm thương mại điện tử hoạt động và các nền tảng SEO cần thiết cho việc thu thập dữ liệu, lập chỉ mục và giám sát liên tục.",
      },
    },
  };

  const localizedSection = translations[slug]?.[section.id];
  return localizedSection ?? section;
}

export function ProjectSection({ section, slug }: { section: ProjectSectionContent; slug: string }) {
  const { language } = usePortfolioPreferences();
  const localizedSection = getLocalizedProjectContent(slug, section, language);
  const labelledBy = `${localizedSection.id}-title`;

  if (localizedSection.type === "text") {
    return (
      <section className="project-section project-section-text" id={localizedSection.id} aria-labelledby={labelledBy}>
        <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
        <p>{localizedSection.body}</p>
      </section>
    );
  }

  if (localizedSection.type === "list") {
    return (
      <section className="project-section project-section-list" id={localizedSection.id} aria-labelledby={labelledBy}>
        <div>
          <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
          {localizedSection.introduction ? <p>{localizedSection.introduction}</p> : null}
        </div>
        <ul>
          {localizedSection.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    );
  }

  if (localizedSection.type === "decision") {
    return (
      <section className="project-section" id={localizedSection.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
          <p>{localizedSection.introduction}</p>
        </div>
        <dl className="decision-grid">
          {localizedSection.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  if (localizedSection.type === "workflow") {
    return (
      <section className="project-section" id={localizedSection.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
          {localizedSection.introduction ? <p>{localizedSection.introduction}</p> : null}
        </div>
        <div className="workflow-grid">
          {localizedSection.steps.map((step) => (
            <article key={step.title}>
              <span className="workflow-number" aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (localizedSection.type === "comparison") {
    const items = localizedSection.images.map((image) => ({
      src: image.src,
      alt: image.alt,
      width: image.width,
      height: image.height,
      caption: image.label,
    }));

    return (
      <section className="project-section project-section-comparison" id={localizedSection.id} aria-labelledby={labelledBy}>
        <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
        <MediaLightbox
          items={items}
          galleryLabel={`${localizedSection.heading} image comparison`}
          previewSizes="(max-width: 520px) calc(100vw - 2.5rem), (max-width: 880px) 50vw, 560px"
        />
      </section>
    );
  }

  if (localizedSection.type === "evidence") {
    const images = localizedSection.items.map((item, index) => ({
      src: item.image.src,
      alt: item.image.alt,
      width: item.image.width,
      height: item.image.height,
      caption: `Site ${index + 1}`,
      previewObjectPosition: "50% 18%",
      previewTransform: "scale(1.22)",
    }));

    return (
      <section className="project-section project-section-evidence" id={localizedSection.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
          <p>{localizedSection.introduction}</p>
        </div>
        <MediaLightbox items={images} galleryLabel="Google Search Console evidence" />
      </section>
    );
  }

  if (localizedSection.type === "media") {
    return (
      <section className="project-section project-section-media" id={localizedSection.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
          {localizedSection.introduction ? <p>{localizedSection.introduction}</p> : null}
        </div>
        <div
          className={`project-media${localizedSection.image.presentation === "browser" ? " project-media-browser" : ""}`}
        >
          <MediaLightbox
            items={[localizedSection.image]}
            galleryLabel={localizedSection.heading}
            previewSizes="(max-width: 767px) calc(100vw - 2.5rem), 1136px"
            previewAspectRatio={
              localizedSection.image.presentation === "evidence"
                ? `${localizedSection.image.width} / ${localizedSection.image.height}`
                : undefined
            }
            previewObjectFit={localizedSection.image.presentation === "evidence" ? "contain" : "cover"}
          />
        </div>
      </section>
    );
  }

  if (localizedSection.type === "outcome") {
    return (
      <section className="project-section project-section-outcome" id={localizedSection.id} aria-labelledby={labelledBy}>
        <SectionHeading id={localizedSection.id}>{localizedSection.heading}</SectionHeading>
        <div>
          <p>{localizedSection.body}</p>
          {localizedSection.note ? <aside>{localizedSection.note}</aside> : null}
        </div>
      </section>
    );
  }

  return assertNever(localizedSection);
}

import "./About.css";
import aboutImage from "../../assets/anhprofile.jpg"; 

// Import các ảnh tĩnh từ assets
import galleryImg1 from "../../assets/6.jpg";
import galleryImg2 from "../../assets/7.jpg";
import galleryImg3 from "../../assets/8.jpg";

function About() {
  const skills = [
    { icon: "bi-code-slash", title: "Software Development & QA", description: "Vibe Coding, Web & App Development, Frontend, Backend, API, Database và Software Testing." },
    { icon: "bi-server", title: "UI/UX & Graphic Design", description: "Figma, UI Design, UX Design, Wireframe, Prototype, Canva, Graphic Design" },
    { icon: "bi-vector-pen", title: "Game Development & 3D Art", description: "Unity, Blender, 3D Modeling, Game UI, Gameplay Programming, Animation, Texturing, Lighting, Cascadeur" },
    { icon: "bi-box", title: "Multimedia Production", description: "Adobe Premiere Pro, After Effects, Motion Graphics 2D, Video Editing, Sound Design, Kịch bản, Visual Content." },
  ];

  const galleryImages = [
    { id: 1, img: galleryImg1, caption: "Khoảnh khắc sáng tạo" },
    { id: 2, img: galleryImg2, caption: "Hậu trường làm đồ án" },
    { id: 3, img: galleryImg3, caption: "Đam mê thiết kế & 3D" },
  ];

  const clubActivities = [
    {
      title: "Ban Sự kiện",
      role: "Lên ý tưởng, tổ chức và điều phối",
      description: "Tham gia thiết kế Key Visual, poster và dựng video recap cho các hoạt động của trường.",
      icon: "bi-camera-reels",
    },
    {
      title: "BLL sinh viên Thanh Hóa - ĐH Kiến trúc HN",
      role: "Thành viên tích cực",
      description: "Cùng đồng đội phát triển các project web thực chiến, chia sẻ kiến thức về React và UI/UX.",
      icon: "bi-laptop",
    },
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        
        {/* ================= PHẦN 1: PROFILE CHÍNH ================= */}
        <div className="row about-wrapper align-items-center">
          <div className="col-lg-5 col-md-5">
            <div className="about-left">
              <div className="about-image-frame">
                <div className="about-image-wrapper">
                  <img src={aboutImage} alt="Lê Thị Tuyết" className="about-image" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7 col-md-7">
            <div className="about-right">
              <div className="about-title">
                <span className="section-number">01</span>
                <h2>About Me</h2>
              </div>

              <h1 className="about-name">Lê Thị Tuyết</h1>

              <div className="about-intro">
                <p>
                  <br />Mình là sinh viên ngành Công nghệ Đa phương tiện, có định hướng phát triển trong nhiều lĩnh vực như 
                  Lập trình và Phát triển Web, UI/UX Design, Software Testing/QA, Đồ họa, Game Art và Sản xuất nội dung số.< br />
                  Mình yêu thích khám phá sự giao thoa giữa công nghệ và sáng tạo, từ lên ý tưởng, phân tích, tổ chức
                  và triển khai dự án đến lập trình, thiết kế giao diện, kiểm thử phần mềm và sản xuất video.< br /> 
                  Với tinh thần ham học hỏi, tư duy linh hoạt và khả năng thích nghi với công nghệ mới, 
                  mình mong muốn tạo ra những sản phẩm kỹ thuật số có tính ứng dụng, sáng tạo, thẩm mỹ và trải nghiệm tốt.
                </p>
              </div>

              <div className="about-skills">
                {skills.map((skill) => (
                  <div className="skill-card" key={skill.title}>
                    <div className="skill-icon">
                      <i className={`bi ${skill.icon}`}></i>
                    </div>
                    <div className="skill-content">
                      <h3>{skill.title}</h3>
                      <p>{skill.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= PHẦN 2: KHOẢNH KHẮC & ĐỜI SỐNG ================= */}
        <div className="extra-section-block">
          <div className="section-sub-header text-center">
            <span className="section-number">02</span>
            <h2>Khoảnh Khắc & Đời Sống</h2>
            <p className="sub-desc">Một chút hình ảnh về góc làm việc và năng lượng mỗi ngày ✨</p>
          </div>

          <div className="row g-4">
            {galleryImages.map((item) => (
              <div className="col-lg-4 col-md-4" key={item.id}>
                <div className="gallery-card">
                  <img src={item.img} alt={item.caption} />
                  <div className="gallery-overlay">
                    <span>{item.caption}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= PHẦN 3: HOẠT ĐỘNG CÂU LẠC BỘ ================= */}
        <div className="extra-section-block">
          <div className="section-sub-header text-center">
            <span className="section-number">03</span>
            <h2>Hoạt Động Câu Lạc Bộ</h2>
            <p className="sub-desc">Nơi rèn luyện kỹ năng mềm, tinh thần đồng đội và trải nghiệm thực tế</p>
          </div>

          <div className="row g-4">
            {clubActivities.map((club, index) => (
              <div className="col-lg-6 col-md-6" key={index}>
                <div className="club-card">
                  <div className="club-icon-wrap">
                    <i className={`bi ${club.icon}`}></i>
                  </div>
                  <div>
                    <span className="club-role">{club.role}</span>
                    <h3>{club.title}</h3>
                    <p>{club.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
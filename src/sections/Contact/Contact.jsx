import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser"; // 👈 Thêm thư viện EmailJS
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // Tự động ẩn thông báo trạng thái sau 5 giây
  useEffect(() => {
    if (status.message) {
      const timer = setTimeout(() => {
        setStatus({ type: "", message: "" });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // SUBMIT FORM (DÙNG EMAILJS)
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      // 🟢 Cấu hình EmailJS trực tiếp từ Frontend (Bỏ qua Backend và Render)
      await emailjs.send(
        "service_1utkxe6",    // Service ID của bạn
        "template_hgc9evo",   // ⚠️ Thay bằng Template ID thực tế của bạn trên EmailJS Dashboard
        {
          from_name: formData.name, // Khớp với biến trong template
          name: formData.name,      // Khớp với {{name}}
          email: formData.email,    // Khớp với {{email}}
          message: formData.message,// Khớp với {{message}}
        },
        "zXxgWzwPNRcEf4Qo-"     // ⚠️ Thay bằng Public Key của bạn (Lấy ở Account -> General trên EmailJS)
      );

      setStatus({
        type: "success",
        message: "Gửi tin nhắn thành công!",
      });

      // Xóa form sau khi gửi thành công
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Lỗi gửi email qua EmailJS:", error);
      setStatus({
        type: "error",
        message: "Gửi email thất bại. Vui lòng thử lại sau!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* HEADER */}
        <div className="contact-heading">
          <span className="eyebrow">05 · Contact</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-desc">
            Bạn có dự án, ý tưởng hoặc muốn trao đổi? Hãy liên hệ với tôi.
          </p>
        </div>

        <div className="row contact-wrapper">
          {/* LEFT */}
          <div className="col-lg-5">
            <div className="contact-left">
              <h3>
                Let's work
                <br />
                together.
              </h3>

              <p className="contact-description">
                Tôi luôn sẵn sàng trao đổi về các dự án phát triển Web, UI/UX
                và Multimedia.
              </p>

              {/* CONTACT INFO */}
              <div className="contact-info">
                {/* EMAIL */}
                <a
                  href="mailto:lethituyet2005ht@gmail.com"
                  className="contact-item"
                >
                  <span className="contact-icon">@</span>
                  <span className="contact-item-text">
                    <small>EMAIL</small>
                    <strong>lethituyet2005ht@gmail.com</strong>
                  </span>
                </a>

                {/* GITHUB */}
                <a
                  href="https://github.com/Tuyettuyet-snow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-icon">GH</span>
                  <span className="contact-item-text">
                    <small>GITHUB</small>
                    <strong>github.com/Tuyettuyet-snow</strong>
                  </span>
                </a>

                {/* ZALO */}
                <a
                  href="https://zalo.me/0372027488"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-icon">Z</span>
                  <span className="contact-item-text">
                    <small>ZALO</small>
                    <strong>0372 027 488</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT - FORM */}
          <div className="col-lg-7">
            <div className="contact-form-box">
              {/* STATUS */}
              {status.message && (
                <div className={`contact-status ${status.type}`}>
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* NAME */}
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* EMAIL */}
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* MESSAGE */}
                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows="5"
                    required
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="contact-submit"
                  disabled={loading}
                >
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                  <span className="submit-arrow">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
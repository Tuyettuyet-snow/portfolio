import { useState } from "react";

const CV_LIST = [
  { label: "CV UI/UX – Motion – 3D", file: "CV_Le_Thi_Tuyet_UIUX.pdf" },
  { label: "CV Software – Game – Tester", file: "CV_Le_Thi_Tuyet_Software.pdf" },
];

function download(file) {
  const link = document.createElement("a");
  link.href = `/${file}`;
  link.download = file;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function CvMenu() {
  const [open, setOpen] = useState(false);

  const handleDownload = (items) => {
    // Cách nhau một chút để trình duyệt nhận đủ cả 2 file
    items.forEach((cv, i) => setTimeout(() => download(cv.file), i * 400));
    setOpen(false);
  };

  return (
    <div
      className="cv-menu"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        className="btn-cv"
        aria-expanded={open}
        onClick={(e) => {
          e.currentTarget.focus();
          setOpen(!open);
        }}
      >
        Tải CV ▾
      </button>

      {open && (
        <div className="cv-menu-list">
          {CV_LIST.map((cv) => (
            <button type="button" key={cv.file} onClick={() => handleDownload([cv])}>
              {cv.label}
            </button>
          ))}
          <button type="button" onClick={() => handleDownload(CV_LIST)}>
            Tải cả 2 bản
          </button>
        </div>
      )}
    </div>
  );
}

export default CvMenu;

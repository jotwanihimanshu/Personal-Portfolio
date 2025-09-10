import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

  // Resume download handler
  const handleResumeDownload = () => {
    const resumeUrl = "/Himanshu_Resume.pdf";
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Himanshu_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-all duration-300">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3 md:py-4">
        {/* Logo */}
        <button
          onClick={() => smoothScrollTo("home")}
          className="text-xl font-bold text-[#7C3AED] hover:text-[#420cc2] transition-colors duration-300 cursor-pointer"
        >
          Himanshu
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 ">
          <ul className="flex space-x-6 font-medium">
            {["Home", "About","Experience", "Skills", "Work", "Contact"].map((item) => (
              <li key={item}>
                <button
                  onClick={() => smoothScrollTo(item.toLowerCase())}
                  className="hover:text-[#5a11d8] transition-colors duration-300 relative group cursor-pointer"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#5a11d8] transition-all duration-300 group-hover:w-full"></span>
                </button>
              </li>
            ))}
          </ul>

          {/* Resume Button - Desktop */}
          <button
            onClick={handleResumeDownload}
            className="flex items-center space-x-2 bg-[#7C3AED] text-white px-4 py-2 rounded-lg hover:bg-[#420cc2] transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            <Download size={16} />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-800 transition-transform duration-300 hover:scale-110 cursor-pointer"
        >
          <div
            className={`transition-all duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            {open ? <X /> : <Menu />}
          </div>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`absolute top-16 right-4 bg-gray-900 text-white rounded-lg shadow-lg md:hidden transition-all duration-300 transform ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col p-4 space-y-4">
          {["Home", "About","Experience", "Skills", "Work", "Contact"].map((item) => (
            <li key={item}>
              <button
                onClick={() => smoothScrollTo(item.toLowerCase())}
                className="w-full text-left hover:text-[#5a11d8] transition-colors duration-300 py-1 cursor-pointer"
              >
                {item}
              </button>
            </li>
          ))}

          {/* Resume Button - Mobile */}
          <li className="pt-2 border-t border-gray-700">
            <button
              onClick={handleResumeDownload}
              className="w-full flex items-center justify-center space-x-2 bg-[#7C3AED] text-white px-4 py-2 rounded-lg hover:bg-[#420cc2] transition-all duration-300 cursor-pointer"
            >
              <Download size={16} />
              <span>Resume</span>
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;

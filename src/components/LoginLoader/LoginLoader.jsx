import "./LoginLoader.css";
import logo from "../../assets/images/favicon.png";

function LoginLoader() {
  return (
    <div className="apv-loader-screen">

      {/* Liquid glass background blobs */}
      <div className="apv-liquid-blob apv-blob-1"></div>
      <div className="apv-liquid-blob apv-blob-2"></div>
      <div className="apv-liquid-blob apv-blob-3"></div>

      {/* Soft grid */}
      <div className="apv-loader-grid"></div>

      {/* Floating glass blocks / droplets */}
      <div className="apv-blocks">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className={`apv-block apv-block-${index + 1}`}
          ></span>
        ))}
      </div>

      {/* Main glass card */}
      <div className="apv-loader-content">

        <div className="apv-logo-stage">
          <div className="apv-logo-ring"></div>
          <div className="apv-logo-ring apv-logo-ring-two"></div>

          <div className="apv-logo-3d">
            <img src={logo} alt="Apna-Video Logo" />
          </div>
        </div>

        {/* Brand name */}
        <div className="apv-loader-brand">
          <h1>
            <span>APNA</span>
            <span className="apv-brand-red">-VIDEO</span>
          </h1>

          <div className="apv-typing-line">
            <span>WELCOME TO YOUR ENTERTAINMENT WORLD</span>
            <i></i>
          </div>
        </div>

        {/* Liquid progress */}
        <div className="apv-loading-area">
          <div className="apv-loading-track">
            <div className="apv-loading-progress"></div>
          </div>
          <p>Preparing your experience...</p>
        </div>

      </div>

      <div className="apv-loader-bottom">
        POWERED BY APNA-VIDEO
      </div>

    </div>
  );
}

export default LoginLoader;
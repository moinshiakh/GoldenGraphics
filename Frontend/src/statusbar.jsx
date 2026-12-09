import businessImgDesktop from "./assets/business_advertising_banner_desktop.jpeg";
import businessImgMobile from "./assets/business_advertising_banner_mb.jpeg";

export default function Statusbar() {
  return (
    <section className="w-full py-4">
      <div className="site-container">
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <picture className="block w-full">
            <source media="(max-width: 639px)" srcSet={businessImgMobile} />
            <img
              src={businessImgDesktop}
              alt="Golden Graphics – Design, Print & Publish"
              className="block h-auto w-full max-w-full"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import sneaker from "../assets/sneaker 2.jpg";
import Nav from "./Nav";
import "./TreadHero.css";

export default function TreadHero() {
  const frameRef = useRef(null); // the bordered poster frame
  const wordRef = useRef(null); // the <h1> that gets resized
  const textRef = useRef(null); // the word inside the <h1>, used for measuring

  // Resize "Tread" so it always spans the full width of the frame,
  // whatever the screen size or font fallback.
  useEffect(() => {
    const fit = () => {
      const frame = frameRef.current;
      const word = wordRef.current;
      const text = textRef.current;
      if (!frame || !word || !text) return;

      word.style.fontSize = "100px"; // measure at a known size
      const scale = frame.clientWidth / text.getBoundingClientRect().width;
      word.style.fontSize = `${100 * scale * 0.995}px`;
    };

    fit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fit); // re-fit once the web font has loaded
    }
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section className="tread-hero" aria-label="TREAD featured collection">
      {/* Blurred copy of the photo behind the frame */}
      <img className="tread-hero__backdrop" src={sneaker} alt="" aria-hidden="true" />

      <div className="tread-hero__frame" ref={frameRef}>
        <Nav className="tread-hero__nav" />

        <h1 className="tread-hero__word" ref={wordRef} aria-label="Tread">
          <span ref={textRef}>Tread</span>
        </h1>

        <div className="tread-hero__split">
          <div className="tread-hero__panel">
            <div className="tread-hero__foot">
              <p className="tread-hero__note">Free returns for 60 days</p>

              <div className="tread-hero__copy">
                <p>
                  The T-01 is our first everyday runner: a knit upper, a sculpted
                  midsole and a grippy outsole for city miles. Made in small runs,
                  in one colour.
                </p>
                <Link className="tread-hero__buy" to="/shop">
                  Shop the T-01
                </Link>
              </div>
            </div>
          </div>

          <div className="tread-hero__shot">
            <img
              src={sneaker}
              alt="A pair of white TREAD T-01 sneakers floating in a studio"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
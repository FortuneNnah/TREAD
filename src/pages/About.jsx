import sneaker from "../assets/sneaker 3.jpg";

const VALUES = [
  ["Made to last", "Knit uppers and sculpted midsoles tested over thousands of city miles."],
  ["Small runs", "We make fewer pairs, more carefully, and never restock a style we have not improved."],
  ["Easy returns", "Try them for 60 days. If they are not right, send them back for free."],
];

export function AboutContent() {
  return (
    <>
      <section className="section about" id="about">
        <div>
          <h1 className="section__title">About TREAD</h1>
          <p className="about__lead">
            TREAD started with a simple idea: an everyday shoe should be light,
            clean and built for the pavement you actually walk on.
          </p>
          <p>
            Every pair begins as a sketch of one clean shape and is refined until
            nothing is left that does not earn its place. 
          </p>
        </div>
        <img className="about__img" src={sneaker} alt="TREAD sneakers floating in a studio" />
      </section>
      <section className="section values">
        {VALUES.map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}

export default function About() {
  return (
    <main className="page">
      <AboutContent />
    </main>
  );
}
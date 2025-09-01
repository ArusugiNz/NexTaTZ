import { FC } from "react";
import Image from "next/image";

const Home: FC = () => {
  return (
    <main>
      <section className="Home">
        <h2 className="welcome">Hello!</h2>
        <h1 className="title">
          I&apos;m Naufal Zaidan <span className="cursor"></span>
        </h1>
        <p className="description">
          I&apos;m a Student at SMKN 8 Malang. I&apos;m learning about Web
          Development, App Development, and more.
        </p>
        <div className="socials">
          <a
            href="https://www.facebook.com/naufal.zaidan.583"
            aria-label="Facebook"
          >
            <Image
              src="/images/facebook.png"
              alt="Facebook"
              width={40}
              height={40}
            />
          </a>
          <a
            href="https://www.instagram.com/arusuginz?igsh=MTZ0ZDIxNDA4b2Zncw=="
            aria-label="Instagram"
          >
            <Image
              src="/images/instagram.png"
              alt="Instagram"
              width={40}
              height={40}
            />
          </a>
        </div>
      </section>

      <section className="image-portofolio">
        <Image
          src="/images/Portofolio1.jpg"
          alt="Portfolio 1"
          width={800}
          height={600}
          priority
        />
      </section>
    </main>
  );
};

export default Home;

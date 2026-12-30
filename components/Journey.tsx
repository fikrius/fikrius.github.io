import { Loom } from "./Loom";
import { QueueDemo } from "./QueueDemo";
import { courses, nav, profile, shelf, toolkit } from "@/lib/content";

type Photos = { press: string; portrait: string; lecture: string; books: string; football: string };

export function Journey({ photos }: { photos: Photos }) {
  return (
    <Loom>
      <header className="top">
        <a href="#top">{profile.name}</a>
        <nav aria-label="Chapters">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="top" data-cloth="hero">
          <h1>
            Fikri <br />
            Ahmadi
          </h1>
          <div className="plate portrait">
            <img src={photos.portrait} alt="Fikri Ahmadi, smiling, in a buttoned shirt" fetchPriority="high" />
          </div>
          <p className="lead">
            Software engineer from Klaten, Central Java. I build and look after the backends behind online orders,
            payments and vendor invoices.
          </p>
          <p className="note">
            The cloth is lurik, the striped weave Klaten is known for. Every thread is a tool I have worked with. Scroll,
            and it is woven again from the first one.
          </p>
        </section>

        <section className="chapter" id="study" data-cloth="study">
          <h2>
            <span className="year">2016</span>
            <span>Informatics at Universitas Islam Indonesia</span>
          </h2>
          <p className="when">Yogyakarta, 2016 to January 2021</p>
          <p>
            A bachelor’s degree in informatics engineering, specialising in information systems. I finished with a GPA of
            3.54 out of 4.00, and I was already taking client work before I did.
          </p>
        </section>

        <section className="chapter" id="press" data-cloth="press">
          <h2 className="word">Writing</h2>
          <p>
            While I was studying I joined LPM Profesi, the student press of UII’s Faculty of Industrial Technology, and
            wrote for its site, <a href="https://lpmprofesi.id">lpmprofesi.id</a>.
          </p>
          <div className="plate press">
            <img src={photos.press} alt="Members of LPM Profesi holding the group’s banner" loading="lazy" />
          </div>
        </section>

        <section className="chapter" id="freelance" data-cloth="freelance">
          <h2>
            <span className="year">2019</span>
            <span>Freelance backend developer</span>
          </h2>
          <p className="when">Remote, 2019 to 2023</p>
          <p>
            I built Laravel applications and REST APIs for clients, from working out what they needed through to
            delivery.
          </p>
          <ul>
            <li>A voter-mapping system for Pilkades, the elections for village heads.</li>
            <li>A school health-screening reporting system for the Yogyakarta Health Department.</li>
            <li>A tourism website with its own content management system.</li>
          </ul>
        </section>

        <section className="chapter" id="k24klik" data-cloth="k24">
          <h2>
            <span className="year">2021</span>
            <span>Software engineer, K24Klik</span>
          </h2>
          <p className="when">Yogyakarta, March 2021 to January 2026</p>
          <p>
            Almost five years on e-commerce backends, in PHP and Go. I built features and APIs, connected the shop to the
            services around it, and made it faster.
          </p>

          <h3>Taking slow work out of the request</h3>
          <p>
            Some API responses took about three seconds because heavy work ran while the shopper waited. I moved that
            work into a Redis queue, and the response came down to about 300 milliseconds.
          </p>
          <QueueDemo />

          <h3>Getting orders paid and delivered</h3>
          <p>
            I integrated Midtrans, DOKU, DANA, ShopeePay, QRIS, GoPay, BCA and OVO, along with courier services and
            marketplace APIs.
          </p>

          <h3>Keeping it quick and safe</h3>
          <ul>
            <li>Tuned SQL queries and added Redis caching to take load off the database.</li>
            <li>Raised the product page’s PageSpeed score from 40 to 80.</li>
            <li>Built and maintained JWT login and token-based access for internal and external APIs.</li>
            <li>
              Tested our own systems with Burp Suite and SQLMap, and fixed what external penetration testers found.
            </li>
            <li>Wrote Python scripts that took over repetitive data work.</li>
          </ul>
        </section>

        <section className="chapter" id="lecture" data-cloth="lecture">
          <h2>
            <span className="year">2022</span>
            <span>Back at my university, teaching</span>
          </h2>
          <p>
            On 5 July 2022 I gave a public lecture for the application development course: what the SOLID principles
            mean, and how they hold up in real projects. About 200 students and lecturers joined, a year after I
            graduated from the same department.
          </p>
          <div className="plate talk">
            <img
              src={photos.lecture}
              alt="Announcement for the public lecture Prinsip SOLID: Konsep dan Implementasi di Dunia Industri, Universitas Islam Indonesia, 5 July 2022, with Fikri Ahmadi as the speaker"
              loading="lazy"
            />
          </div>
        </section>

        <section className="chapter" id="akhdani" data-cloth="akhdani">
          <h2>
            <span className="year">2026</span>
            <span>Fullstack developer, Akhdani Reka Solusi</span>
          </h2>
          <p className="when">Yogyakarta, January 2026 to now</p>
          <p>
            A new stack, and projects for PLN and Pertamina. I build enterprise features with ASP.NET Core behind and Next.js in
            front, including the notification workflows that keep systems and people in step.
          </p>
          <dl>
            <div>
              <dt>Vendor Invoicing Portal</dt>
              <dd>PLN</dd>
            </div>
            <div>
              <dt>E-RJPP</dt>
              <dd>PLN</dd>
            </div>
            <div>
              <dt>P-Moniv</dt>
              <dd>Pertamina</dd>
            </div>
          </dl>
          <p>I also trace defects, assess security risks and ship the fixes.</p>
        </section>

        <section className="chapter" id="toolkit" data-cloth="all">
          <h2>
            <span>Everything I work with</span>
          </h2>
          <dl>
            {toolkit.map((t) => (
              <div key={t.area}>
                <dt>{t.area}</dt>
                <dd>{t.items}</dd>
              </div>
            ))}
          </dl>
          <h3>Courses along the way</h3>
          <ul>
            {courses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="chapter" id="reading" data-cloth="reading">
          <h2 className="word">Reading</h2>
          <p>Away from work I read. Often it is still about software, and this is the stack on my desk.</p>
          <img
            className="wide"
            src={photos.books}
            width={1600}
            height={960}
            alt="Five software books stacked on a desk"
            loading="lazy"
          />
          <dl className="shelf">
            {shelf.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.by}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="chapter" id="football" data-cloth="football">
          <h2 className="word">Football</h2>
          <p>And when I have been sitting for too long, I play football.</p>
          <div className="plate pitch">
            <img src={photos.football} alt="Fikri Ahmadi on the pitch, about to reach the ball" loading="lazy" />
          </div>
        </section>

        <section className="chapter contact" id="contact" data-cloth="all">
          <h2>
            <span>Have something to build? Write to me.</span>
          </h2>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </p>
          <p className="when">I speak Indonesian and English.</p>
        </section>
      </main>
    </Loom>
  );
}

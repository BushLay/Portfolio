"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./page.module.css";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  note: string;
  problem: string;
  method: string;
  result: string;
  palette: {
    shell: string;
    ink: string;
    glow: string;
  };
  layers: [string, string, string];
};

type HobbyPhoto = {
  src: string;
  alt: string;
  position: string;
  tilt: string;
};

type Hobby = {
  name: string;
  photos: HobbyPhoto[];
};

const profile = {
  name: "包学磊",
  age: "23岁",
  education: "本科",
  school: "莆田学院",
  major: "软件工程",
  intro: "我喜欢把 AI 想法快速做成能用的小工具。",
  detail:
    "擅长自己研究、试错和折腾，把新玩法尽快变成真实可体验的网页产品，也愿意把这些能力迁移到内容、电商和效率场景里。",
  photo: "/baoxuelei.jpg",
};

const hobbies: Hobby[] = [
  {
    name: "羽毛球",
    photos: [
      {
        src: "/hobbies/badminton.jpg",
        alt: "包学磊打羽毛球时的腾空扣杀照片",
        position: "50% 34%",
        tilt: "-4deg",
      },
    ],
  },
  {
    name: "马拉松",
    photos: [
      {
        src: "/hobbies/marathon.jpg",
        alt: "包学磊参加马拉松比赛时的跑步照片",
        position: "48% 32%",
        tilt: "-4deg",
      },
      {
        src: "/hobbies/marathon-selfie.jpg",
        alt: "包学磊在比赛现场的自拍照片",
        position: "52% 30%",
        tilt: "5deg",
      },
    ],
  },
  {
    name: "骑行",
    photos: [
      {
        src: "/hobbies/cycling.jpg",
        alt: "包学磊户外骑行时的动态照片",
        position: "60% 35%",
        tilt: "-5deg",
      },
      {
        src: "/hobbies/cycling-group.jpg",
        alt: "包学磊和朋友一起骑行时的自拍",
        position: "38% 36%",
        tilt: "4deg",
      },
      {
        src: "/hobbies/cycling-bike.jpg",
        alt: "包学磊举起公路车的照片",
        position: "50% 36%",
        tilt: "7deg",
      },
    ],
  },
];

const projects: Project[] = [
  {
    title: "Karmic Tail Calculator",
    subtitle: "算命网站",
    description: "把兴趣驱动型体验做成轻量网页产品，强调生成感、趣味感和分享入口。",
    href: "https://www.karmictailcalc.com/",
    note: "fortune toy",
    problem: "想把抽象主题包装成更容易被点击和传播的互动体验。",
    method: "用网页工具化表达和生成式内容组织，快速验证用户是否愿意玩下去。",
    result: "适合迁移到内容选题、轻互动营销和 AI 账号创意验证。",
    palette: {
      shell: "#2f2a3b",
      ink: "#fff6ea",
      glow: "linear-gradient(135deg, #f9c46b, #8e5cff)",
    },
    layers: ["mystic chart", "karmic tail", "fortune toy"],
  },
  {
    title: "Pace Band",
    subtitle: "马拉松配速计算器",
    description: "把复杂配速信息结构化，让用户更快拿到清晰、可执行的结果。",
    href: "https://pace-band.vercel.app",
    note: "race planner",
    problem: "长距离配速信息分散，普通跑者很难快速得到可执行方案。",
    method: "把输入、计算和结果展示做成简洁流程，优先提升理解效率。",
    result: "体现了我把复杂需求拆解成清晰工具的能力，适合做业务流程优化。",
    palette: {
      shell: "#343434",
      ink: "#fff9ef",
      glow: "linear-gradient(135deg, #ffb347, #ff5f6d)",
    },
    layers: ["race day", "pace band", "split planner"],
  },
  {
    title: "gename.art",
    subtitle: "日本姓名生成器",
    description: "把生成式趣味体验做得更轻巧，让用户有参与感和可分享感。",
    href: "https://gename.art/",
    note: "name maker",
    problem: "想验证生成类工具是否能在低门槛场景下快速吸引用户参与。",
    method: "围绕命名、语言和文化趣味做轻量生成产品，降低体验门槛。",
    result: "适合迁移到内容素材、昵称命名、商品灵感和创意辅助方向。",
    palette: {
      shell: "#27384f",
      ink: "#fef6ef",
      glow: "linear-gradient(135deg, #69d2e7, #c06c84)",
    },
    layers: ["jp name", "gename.art", "name maker"],
  },
];

const aiExperiments = [
  "持续测试新的 AI 工具、模型和工作流，不只停留在基础使用。",
  "会把一个模糊想法尽快做成网页原型，先验证有没有真实价值。",
  "关注 AI 在内容生成、素材整理、信息结构化和效率提升里的落地方式。",
  "愿意做反复试错、整理数据和训练流程这些不性感但重要的事情。",
];

const businessFit = [
  "帮团队快速试用和筛选 AI 工具，持续输入新的玩法和效率方案。",
  "把重复工作整理成更顺手的 AI 流程，比如内容、素材、信息处理。",
  "围绕内容、电商、外贸场景做轻量工具或半自动工作台，先跑通再优化。",
  "如果方向合适，也能一起验证 AI 账号、AI 内容或小工具产品的可行性。",
];

type ScrapbookItemProps = {
  className?: string;
  tone?: "paper" | "butter" | "rose" | "sage" | "sky";
  children: React.ReactNode;
};

function ScrapbookItem({
  className = "",
  tone = "paper",
  children,
}: ScrapbookItemProps) {
  return (
    <article className={`${styles.scrapbookItem} ${styles[tone]} ${className}`}>
      {children}
    </article>
  );
}

function ProjectStackCard({
  className,
  project,
  index,
}: {
  className?: string;
  project: Project;
  index: string;
}) {
  const layerStyle = {
    "--stack-shell": project.palette.shell,
    "--stack-ink": project.palette.ink,
    "--stack-glow": project.palette.glow,
  } as React.CSSProperties;

  return (
    <article className={`${styles.scrapbookItem} ${styles.projectCard} ${className ?? ""}`}>
      <a className={styles.projectLink} href={project.href} target="_blank" rel="noopener noreferrer">
        <div className={styles.projectStack} style={layerStyle}>
          {project.layers.map((label, layerIndex) => (
            <div key={label} className={styles.stackLayer} data-layer={layerIndex}>
              <span className={styles.stackRidge} />
              <span className={styles.stackLabel}>{label}</span>
              <span className={styles.stackGlow} />
            </div>
          ))}
        </div>
        <div className={styles.projectMeta}>
          <p className={styles.projectIndex}>{index}</p>
          <div className={styles.projectBody}>
            <p className={styles.projectSubtitle}>{project.subtitle}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <dl className={styles.projectFacts}>
              <div>
                <dt>问题</dt>
                <dd>{project.problem}</dd>
              </div>
              <div>
                <dt>方法</dt>
                <dd>{project.method}</dd>
              </div>
              <div>
                <dt>结果</dt>
                <dd>{project.result}</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className={styles.projectFootnote}>({project.note})</p>
      </a>
    </article>
  );
}

function HobbyCard() {
  const [activeHobby, setActiveHobby] = useState<Hobby>(hobbies[0]);

  return (
    <ScrapbookItem className={styles.hobbyCard} tone="sage">
      <p className={styles.cardTag}>off screen</p>
      <h2>兴趣爱好</h2>
      <div className={styles.hobbyPanel}>
        <ul className={styles.hobbyList}>
          {hobbies.map((hobby) => {
            const isActive = activeHobby.name === hobby.name;

            return (
              <li key={hobby.name}>
                <button
                  type="button"
                  className={`${styles.hobbyTrigger} ${isActive ? styles.hobbyTriggerActive : ""}`}
                  onMouseEnter={() => setActiveHobby(hobby)}
                  onFocus={() => setActiveHobby(hobby)}
                  onClick={() => setActiveHobby(hobby)}
                  aria-pressed={isActive}
                >
                  {hobby.name}
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.hobbyPreviewWrap}>
          <div className={styles.hobbyGallery} data-count={activeHobby.photos.length}>
            {activeHobby.photos.map((photo, index) => (
              <div
                key={photo.src}
                className={styles.hobbyPhotoCard}
                data-index={index}
                style={{ "--photo-tilt": photo.tilt } as React.CSSProperties}
              >
                <div className={styles.hobbyPreview}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, 220px"
                    className={styles.hobbyPreviewImage}
                    style={{ objectPosition: photo.position }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrapbookItem>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.canvas}>
        <ScrapbookItem className={styles.heroCard}>
          <p className={styles.eyebrow}>Bao Xuelei&apos;s AI scrapbook</p>
          <h1>{profile.name}</h1>
          <p className={styles.lead}>{profile.intro}</p>
          <p className={styles.supporting}>{profile.detail}</p>
          <dl className={styles.profileFacts}>
            <div>
              <dt>年龄</dt>
              <dd>{profile.age}</dd>
            </div>
            <div>
              <dt>学历</dt>
              <dd>{profile.education}</dd>
            </div>
            <div>
              <dt>院校</dt>
              <dd>
                {profile.school} · {profile.major}
              </dd>
            </div>
          </dl>
        </ScrapbookItem>

        <ScrapbookItem className={styles.photoCard}>
          <div className={styles.photoFrame}>
            <Image
              src={profile.photo}
              alt="包学磊在海边跑步后的自拍"
              fill
              sizes="(max-width: 768px) 88vw, 340px"
              priority
            />
          </div>
          <p className={styles.photoCaption}>research, build, test</p>
        </ScrapbookItem>

        <ProjectStackCard className={styles.projectOne} project={projects[0]} index="01" />
        <ProjectStackCard className={styles.projectTwo} project={projects[1]} index="02" />
        <ProjectStackCard className={styles.projectThree} project={projects[2]} index="03" />

        <HobbyCard />

        <ScrapbookItem className={styles.contactCard} tone="butter">
          <p className={styles.cardTag}>say hello</p>
          <h2>联系方式</h2>
          <dl className={styles.contactList}>
            <div>
              <dt>微信</dt>
              <dd>bxl218</dd>
            </div>
            <div>
              <dt>Gmail</dt>
              <dd>
                <a href="mailto:bxl030218@gmail.com">bxl030218@gmail.com</a>
              </dd>
            </div>
          </dl>
        </ScrapbookItem>

        <ScrapbookItem className={styles.noteCard} tone="rose">
          <p className={styles.quote}>“先把想法做出来，再看它能不能变成真正有用的东西。”</p>
          <p className={styles.quoteSource}>- my working style</p>
        </ScrapbookItem>

        <ScrapbookItem className={styles.miniCard} tone="sky">
          <p className={styles.cardTag}>AI experiments</p>
          <ul className={styles.miniList}>
            {aiExperiments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ScrapbookItem>

        <ScrapbookItem className={styles.fitCard}>
          <p className={styles.cardTag}>how i can help</p>
          <h2>我能怎么参与业务</h2>
          <ul className={styles.fitList}>
            {businessFit.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ScrapbookItem>
      </div>
    </main>
  );
}

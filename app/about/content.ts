import type { Locale } from "../locales";
import { profile } from "../profile";

export type About = {
  label: string;
  allLinks: string;
  download: string;
  intro: string;
  work: string;
  date: string;
  projects: { id: "portal" | "gateway" | "products"; title: string; stack: string; description: string }[];
  skills: string;
  tools: string;
  approach: string;
  education: string;
  study: string;
  languages: string;
  contact: string;
};

export const about: Record<Locale, About> = {
  ru: {
    label: "Обо мне и резюме",
    allLinks: "Все ссылки",
    download: "Скачать резюме",
    intro: "Разрабатываю API для финансовых сервисов и личных кабинетов. Связываю приложения с внутренними системами и внешними провайдерами.",
    work: "Моя работа в MATIN",
    date: "С мая 2025 года · Худжанд, Таджикистан",
    projects: [
      {
        id: "portal",
        title: "Личный кабинет",
        stack: "Go",
        description: "Разработал API для регистрации, входа и проверки статуса идентификации клиента. Работал с сессиями и кодами подтверждения. Настраивал ограничения на число запросов по IP-адресу и идентификатору устройства."
      },
      {
        id: "gateway",
        title: "SMS-шлюз",
        stack: "Python · Django REST Framework · FastAPI · Kafka · Redis · PostgreSQL",
        description: "Реализовал приём запросов на отправку SMS и проверку подписи HMAC. Подключил шлюз к оператору по протоколу SMPP. Чтобы найти причину сбоя, отдельно отслеживал приём сообщения оператором и доставку получателю."
      },
      {
        id: "products",
        title: "Финансовые продукты и сайт",
        stack: "Django · PostgreSQL · Uvicorn · Nginx",
        description: "Разработал API для кредитов, вкладов и банковских карт. Сайт получает данные на таджикском, русском или английском языке. Участвовал в развёртывании сайта MATIN, настроил HTTPS и раздачу статических файлов."
      }
    ],
    skills: "Технологии и подход к работе",
    tools: `Программирую только на ${profile.languages}. В работе использую FastAPI, Django, Django REST Framework, PostgreSQL, Redis, Kafka, Docker, Linux и Git.`,
    approach: "При проектировании API продумываю, что произойдёт при повторном запросе или сбое внешнего сервиса. Настраиваю журналы так, чтобы по ним можно было проследить путь запроса через несколько систем.",
    education: "Образование и языки",
    study: "В 2023 году окончил Политехнический институт Таджикского технического университета имени академика М. С. Осими в Худжанде. Изучал программную инженерию и получил степень бакалавра.",
    languages: "Таджикский и русский — родные языки. Английский — продвинутый уровень.",
    contact: "Связаться со мной"
  },
  tg: {
    label: "Дар бораи ман ва тарҷумаи ҳол",
    allLinks: "Ҳамаи пайвандҳо",
    download: "Боргирии тарҷумаи ҳол",
    intro: "Барои хидматҳои молиявӣ ва утоқҳои шахсӣ API месозам. Барномаҳоро ба низомҳои дохилӣ ва хидматҳои беруна пайваст мекунам.",
    work: "Кори ман дар MATIN",
    date: "Аз моҳи майи соли 2025 · Хуҷанд, Тоҷикистон",
    projects: [
      {
        id: "portal",
        title: "Утоқи шахсӣ",
        stack: "Go",
        description: "Барои сабти ном, воридшавӣ ва санҷидани вазъи тасдиқи шахсияти муштарӣ API таҳия кардам. Бо сессияҳо ва рамзҳои тасдиқ кор кардам. Шумораи дархостҳоро аз рӯйи суроғаи IP ва шиносаи дастгоҳ маҳдуд кардам."
      },
      {
        id: "gateway",
        title: "Шлюзи SMS",
        stack: "Python · Django REST Framework · FastAPI · Kafka · Redis · PostgreSQL",
        description: "Қабули дархостҳо барои ирсоли SMS ва санҷиши имзои HMAC-ро амалӣ кардам. Шлюзро ба оператор тавассути протоколи SMPP пайваст кардам. Барои пайдо кардани сабаби мушкилот қабул шудани паём аз ҷониби оператор ва расидани онро ба гиранда алоҳида пайгирӣ мекардам."
      },
      {
        id: "products",
        title: "Маҳсулоти молиявӣ ва сомона",
        stack: "Django · PostgreSQL · Uvicorn · Nginx",
        description: "Барои қарзҳо, пасандозҳо ва кортҳои бонкӣ API таҳия кардам. Сомона маълумотро ба забонҳои тоҷикӣ, русӣ ва англисӣ мегирад. Дар роҳандозии сомонаи MATIN иштирок кардам, HTTPS ва пешниҳоди файлҳои статикиро танзим кардам."
      }
    ],
    skills: "Технологияҳо ва тарзи кор",
    tools: `Ман танҳо бо забонҳои ${profile.languages} барномасозӣ мекунам. Дар кор FastAPI, Django, Django REST Framework, PostgreSQL, Redis, Kafka, Docker, Linux ва Git-ро истифода мебарам.`,
    approach: "Ҳангоми тарҳрезии API ба назар мегирам, ки дар сурати такрори дархост ё қатъи кори хидмати беруна чӣ рӯй медиҳад. Сабти рӯйдодҳоро тавре танзим мекунам, ки роҳи дархостро дар чанд низом пайгирӣ кардан мумкин бошад.",
    education: "Таҳсил ва забонҳо",
    study: "Соли 2023 Донишкадаи политехникии Донишгоҳи техникии Тоҷикистон ба номи академик М. С. Осимиро дар шаҳри Хуҷанд хатм кардам. Муҳандисии нармафзорро омӯхтам ва дараҷаи бакалавр гирифтам.",
    languages: "Тоҷикӣ ва русӣ забонҳои модарии мананд. Забони англисиро дар сатҳи пешрафта медонам.",
    contact: "Бо ман тамос гиред"
  },
  en: {
    label: "About me and CV",
    allLinks: "All links",
    download: "Download CV",
    intro: "I build APIs for financial services and customer portals. I connect applications to internal systems and external providers.",
    work: "My work at MATIN",
    date: "Since May 2025 · Khujand, Tajikistan",
    projects: [
      {
        id: "portal",
        title: "Customer portal",
        stack: "Go",
        description: "I built APIs for registration, sign-in and identity verification status checks. I worked on sessions and verification codes and set request limits by IP address and device identifier."
      },
      {
        id: "gateway",
        title: "SMS gateway",
        stack: "Python · Django REST Framework · FastAPI · Kafka · Redis · PostgreSQL",
        description: "I built an API to accept SMS requests, verified HMAC signatures and connected a gateway to a mobile carrier over SMPP. To pinpoint failures, I tracked carrier acceptance and final delivery separately."
      },
      {
        id: "products",
        title: "Financial products and website",
        stack: "Django · PostgreSQL · Uvicorn · Nginx",
        description: "I developed APIs for loans, deposits and bank cards so the website can display product information in Tajik, Russian and English. I helped deploy the MATIN website and configured HTTPS and static file serving."
      }
    ],
    skills: "Technologies and approach",
    tools: `I code exclusively in ${profile.languages}. I work with FastAPI, Django, Django REST Framework, PostgreSQL, Redis, Kafka, Docker, Linux and Git.`,
    approach: "When designing APIs, I consider how retries and failures in external services affect a request. I use structured logs to trace requests across services.",
    education: "Education and languages",
    study: "I earned a bachelor’s degree in 2023 from the Khujand Polytechnic Institute of the Academician M. S. Osimi Tajik Technical University, where I studied software engineering.",
    languages: "I am a native speaker of Tajik and Russian and speak English at an advanced level.",
    contact: "Get in touch"
  }
};

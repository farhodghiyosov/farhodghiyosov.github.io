import type { Locale } from "../locales";

type Service = { title: string; description: string };

export type About = {
  label: string;
  intro: string;
  heading: string;
  services: Record<"api" | "data" | "access", Service>;
  prompt: string;
};

export const about: Record<Locale, About> = {
  ru: {
    label: "Обо мне и услугах",
    intro: "Меня зовут Фарход. Я пишу на Go серверную часть сайтов и мобильных приложений. Помогаю запустить новый сервис или добавить функции в уже работающий продукт.",
    heading: "Чем могу помочь",
    services: {
      api: {
        title: "Связать ваши системы",
        description: "Разработаю API, чтобы заказы с сайта автоматически попадали в вашу систему учёта, а клиенты видели статус заказа в приложении.",
      },
      data: {
        title: "Организовать работу с данными",
        description: "Спроектирую базу данных для товаров, заказов и клиентов. Настрою поиск по номеру заказа и фильтры по дате и статусу.",
      },
      access: {
        title: "Настроить личный кабинет",
        description: "Реализую регистрацию и вход. Настрою права доступа, чтобы клиент видел только свои заказы, а менеджер мог их обрабатывать.",
      },
    },
    prompt: "Расскажите, как вы сейчас решаете задачу и что хотите изменить. Если у вас уже есть сайт или приложение, пришлите ссылку.",
  },
  tg: {
    label: "Дар бораи ман ва хизматҳоям",
    intro: "Номи ман Фарҳод аст. Қисми серверии сомонаҳо ва барномаҳои мобилиро бо забони Go таҳия мекунам. Ба шумо дар роҳандозии хидмати нав ё илова кардани имкониятҳо ба барномаи мавҷуда кумак мекунам.",
    heading: "Чӣ гуна кумак карда метавонам",
    services: {
      api: {
        title: "Пайваст кардани низомҳо",
        description: "API таҳия мекунам, то фармоишҳо аз сомона худкор ба низоми баҳисобгирии шумо ворид шаванд ва муштариён вазъи фармоиши худро дар барнома бинанд.",
      },
      data: {
        title: "Танзими кор бо маълумот",
        description: "Барои молҳо, фармоишҳо ва муштариён пойгоҳи додаҳо месозам. Ҷустуҷӯро аз рӯйи рақами фармоиш ва полоишро аз рӯйи сана ва вазъ танзим мекунам.",
      },
      access: {
        title: "Сохтани утоқи шахсӣ",
        description: "Сабти ном ва воридшавиро ба роҳ мемонам. Ҳуқуқи дастрасиро тавре танзим мекунам, ки муштарӣ танҳо фармоишҳои худро бинад ва мудир онҳоро коркард карда тавонад.",
      },
    },
    prompt: "Нависед, ки ҳоло ин масъаларо чӣ гуна ҳал мекунед ва чиро тағйир додан мехоҳед. Агар сомона ё барнома дошта бошед, пайванди онро фиристед.",
  },
  en: {
    label: "About me and my services",
    intro: "I’m Farhod. I build backends for websites and mobile apps in Go. I can help you launch a new service or add features to an existing product.",
    heading: "How I can help",
    services: {
      api: {
        title: "Connect your systems",
        description: "I can build an API that sends orders from your website to your order management system and lets customers track them in your app.",
      },
      data: {
        title: "Organize your data",
        description: "I can design a database for products, orders and customers so your team can look up orders by number and filter them by date or status.",
      },
      access: {
        title: "Set up customer accounts",
        description: "I can build sign-up and login flows and set permissions so customers see only their own orders and staff can process them.",
      },
    },
    prompt: "Tell me how you handle the task today and what you’d like to change. If you already have a website or app, include a link.",
  },
};

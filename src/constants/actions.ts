import type { Action } from "../types/actionsType";

export const actions: Action[] = [
  {
    name: "Оставь отзыв",
    description:
      "Поделитесь своим мнением о HiroVPN и получите 3 дня VPN бесплатно!",
    buttonText: "Оставить отзыв",
  },
  {
    name: "Поделиться с Друзьями",
    description: "Пригласите друга в HiroVPN и получите 1 день VPN бесплатно!",
    buttonText: "Поделиться",
    iconSrc: "/pngs/share.png",
  },
  {
    name: "Поддержите нас лайками",
    description:
      "Поставьте лайки 5 комментариям, с которыми вы согласны, и мы подарим вам 2 дня VPN бесплатно!",
    buttonText: "Поддержать",
    iconSrc: "/pngs/googlePlay.png",
  },
  {
    name: "Оцени нас в Google Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    buttonText: "Оценить",
  },
  {
    name: "Оцени нас в ЯНДЕКС Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    buttonText: "Оценить",
  },
  {
    name: "Подписаться на TG-канал ",
    description:
      "Подпишитесь на канал HIroVPN - получайте новости и апдейты самыми первыми, а так же 1 день VPN бесплатно!",
    buttonText: "Подписаться",
    iconSrc: "/pngs/telegram.png",
  },
];

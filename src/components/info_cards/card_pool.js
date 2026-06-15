import { useMemo, useRef } from "react";

const createEmptyCard = () => ({
  id: "",
  title: "",
  model: "",
  items: [],
  items_p: [],
  target: 0,
  produced: 0,
  target_week: 0,
});

const resetCard = (card) => {
  card.id = "";
  card.title = "";
  card.model = "";
  card.items = [];
  card.items_p = [];
  card.target = 0;
  card.produced = 0;
  card.target_week = 0;
};

export class CardPool {
  constructor(initialSize = 0) {
    this.available = Array.from({ length: initialSize }, createEmptyCard);
    this.active = [];
  }

  acquire(cardData) {
    const card = this.available.pop() ?? createEmptyCard();

    card.id = cardData.id;
    card.title = cardData.title;
    card.model = cardData.model;
    card.items = cardData.items;
    card.items_p = cardData.items_p;
    card.target = cardData.target;
    card.produced = cardData.produced;
    card.target_week = cardData.target_week;

    this.active.push(card);
    return card;
  }

  releaseAll() {
    while (this.active.length > 0) {
      const card = this.active.pop();
      resetCard(card);
      this.available.push(card);
    }
  }

  hydrate(cardsData) {
    this.releaseAll();
    return cardsData.map((cardData) => this.acquire(cardData));
  }
}

export const useCardPool = (cardsData) => {
  const poolRef = useRef(null);

  if (!poolRef.current) {
    poolRef.current = new CardPool(cardsData.length);
  }

  return useMemo(() => poolRef.current.hydrate(cardsData), [cardsData]);
};

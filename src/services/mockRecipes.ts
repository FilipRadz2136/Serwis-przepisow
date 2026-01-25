import { Recipe } from '../types';

export const mockRecipes: Recipe[] = [
  {
    id: 1,
    title: "Spaghetti Bolognese",
    description: "Klasyczne włoskie danie z mięsem mielonym i sosem pomidorowym",
    category: "Obiad",
    difficulty: "ŚREDNI",
    ingredients: [
      { id: 1, name: "Makaron spaghetti", unit: "g", amount: 400 },
      { id: 2, name: "Mięso mielone wołowe", unit: "g", amount: 500 },
      { id: 3, name: "Pomidory w puszce", unit: "g", amount: 800 },
      { id: 4, name: "Cebula", unit: "szt", amount: 1 },
      { id: 5, name: "Czosnek", unit: "ząbki", amount: 3 },
      { id: 6, name: "Oliwa z oliwek", unit: "łyżki", amount: 2 }
    ],
    allergens: ["Gluten"],
    time: 45,
    steps: [
      { id: 1, description: "Pokrój cebulę i czosnek na drobne kawałki" },
      { id: 2, description: "Podsmaż cebulę i czosnek na oliwie" },
      { id: 3, description: "Dodaj mięso mielone i smaż do zbrązowienia" },
      { id: 4, description: "Wlej pomidory i duś przez 30 minut" },
      { id: 5, description: "Ugotuj makaron al dente" },
      { id: 6, description: "Wymieszaj makaron z sosem i podawaj" }
    ],
    created: "2024-12-15T10:00:00Z",
    rating: 4.5,
    ratingsCount: 10,
    ratingsSum: 45
  },
  {
    id: 2,
    title: "Pancakes",
    description: "Puszyste amerykańskie naleśniki idealne na śniadanie",
    category: "Śniadanie",
    difficulty: "ŁATWY",
    ingredients: [
      { id: 1, name: "Mąka pszenna", unit: "g", amount: 200 },
      { id: 2, name: "Mleko", unit: "ml", amount: 300 },
      { id: 3, name: "Jajka", unit: "szt", amount: 2 },
      { id: 4, name: "Cukier", unit: "łyżki", amount: 2 },
      { id: 5, name: "Proszek do pieczenia", unit: "łyżeczki", amount: 1 },
      { id: 6, name: "Masło", unit: "g", amount: 50 }
    ],
    allergens: ["Gluten", "Laktoza", "Jajka"],
    time: 20,
    steps: [
      { id: 1, description: "Wymieszaj mąkę, cukier i proszek do pieczenia" },
      { id: 2, description: "Dodaj mleko i jajka, wymieszaj na gładkie ciasto" },
      { id: 3, description: "Rozgrzej patelnię z masłem" },
      { id: 4, description: "Nalewaj porcje ciasta i smaż z obu stron na złoty kolor" },
      { id: 5, description: "Podawaj z syropem klonowym lub owocami" }
    ],
    created: "2024-12-18T08:30:00Z",
    rating: 4.8,
    ratingsCount: 15,
    ratingsSum: 72
  },
  {
    id: 3,
    title: "Sałatka Cezar",
    description: "Świeża sałatka z kurczakiem i sosem Cezar",
    category: "Sałatka",
    difficulty: "ŁATWY",
    ingredients: [
      { id: 1, name: "Sałata rzymska", unit: "szt", amount: 1 },
      { id: 2, name: "Pierś z kurczaka", unit: "g", amount: 300 },
      { id: 3, name: "Grzanki", unit: "g", amount: 100 },
      { id: 4, name: "Parmezan", unit: "g", amount: 50 },
      { id: 5, name: "Sos Cezar", unit: "ml", amount: 100 }
    ],
    allergens: ["Laktoza", "Gluten", "Ryby"],
    time: 25,
    steps: [
      { id: 1, description: "Ugotuj i pokrój kurczaka" },
      { id: 2, description: "Porwij sałatę na kawałki" },
      { id: 3, description: "Wymieszaj wszystkie składniki" },
      { id: 4, description: "Polej sosem i posyp parmezanem" }
    ],
    created: "2024-12-20T12:00:00Z",
    rating: 4.3,
    ratingsCount: 8,
    ratingsSum: 34.4
  },
  {
    id: 4,
    title: "Tiramisu",
    description: "Klasyczny włoski deser z mascarpone i kawą",
    category: "Deser",
    difficulty: "ŚREDNI",
    ingredients: [
      { id: 1, name: "Mascarpone", unit: "g", amount: 500 },
      { id: 2, name: "Jajka", unit: "szt", amount: 4 },
      { id: 3, name: "Cukier", unit: "g", amount: 100 },
      { id: 4, name: "Biszkopty", unit: "g", amount: 300 },
      { id: 5, name: "Kawa espresso", unit: "ml", amount: 200 },
      { id: 6, name: "Kakao", unit: "łyżki", amount: 2 },
      { id: 7, name: "Amaretto", unit: "ml", amount: 50 }
    ],
    allergens: ["Laktoza", "Jajka", "Gluten"],
    time: 30,
    steps: [
      { id: 1, description: "Ubij żółtka z cukrem na puszystą masę" },
      { id: 2, description: "Dodaj mascarpone i delikatnie wymieszaj" },
      { id: 3, description: "Ubij białka na sztywną pianę i dodaj do masy" },
      { id: 4, description: "Zaparź kawę i dodaj amaretto" },
      { id: 5, description: "Moczyj biszkopty w kawie i układaj warstwami z kremem" },
      { id: 6, description: "Odstaw do lodówki na minimum 4 godziny" },
      { id: 7, description: "Przed podaniem posyp kakao" }
    ],
    created: "2024-12-19T14:00:00Z",
    rating: 4.9,
    ratingsCount: 20,
    ratingsSum: 98
  },
  {
    id: 5,
    title: "Zupa pomidorowa",
    description: "Tradycyjna polska zupa pomidorowa z makaronem",
    category: "Obiad",
    difficulty: "ŁATWY",
    ingredients: [
      { id: 1, name: "Passata pomidorowa", unit: "ml", amount: 500 },
      { id: 2, name: "Bulion warzywny", unit: "ml", amount: 1000 },
      { id: 3, name: "Makaron", unit: "g", amount: 100 },
      { id: 4, name: "Śmietana", unit: "ml", amount: 100 },
      { id: 5, name: "Cebula", unit: "szt", amount: 1 },
      { id: 6, name: "Marchew", unit: "szt", amount: 1 },
      { id: 7, name: "Bazylia", unit: "łyżki", amount: 1 }
    ],
    allergens: ["Gluten", "Laktoza"],
    time: 35,
    steps: [
      { id: 1, description: "Pokrój cebulę i marchew, podsmaż na maśle" },
      { id: 2, description: "Dodaj passatę pomidorową i duś 5 minut" },
      { id: 3, description: "Wlej bulion i gotuj 20 minut" },
      { id: 4, description: "Zblenduj zupę na gładką konsystencję" },
      { id: 5, description: "Ugotuj makaron osobno" },
      { id: 6, description: "Dodaj śmietanę i bazylię do zupy" },
      { id: 7, description: "Podawaj z makaronem" }
    ],
    created: "2024-12-17T11:30:00Z",
    rating: 4.6,
    ratingsCount: 12,
    ratingsSum: 55.2
  },
  {
    id: 6,
    title: "Burger wołowy",
    description: "Soczysty burger z wołowiną i warzywami",
    category: "Kolacja",
    difficulty: "ŚREDNI",
    ingredients: [
      { id: 1, name: "Mięso mielone wołowe", unit: "g", amount: 600 },
      { id: 2, name: "Bułki do burgerów", unit: "szt", amount: 4 },
      { id: 3, name: "Ser cheddar", unit: "plastry", amount: 4 },
      { id: 4, name: "Sałata", unit: "liście", amount: 8 },
      { id: 5, name: "Pomidor", unit: "szt", amount: 2 },
      { id: 6, name: "Cebula", unit: "szt", amount: 1 },
      { id: 7, name: "Ogórek kiszony", unit: "szt", amount: 2 },
      { id: 8, name: "Sos", unit: "łyżki", amount: 4 }
    ],
    allergens: ["Gluten", "Laktoza"],
    time: 25,
    steps: [
      { id: 1, description: "Uformuj z mięsa 4 kotlety, dopraw solą i pieprzem" },
      { id: 2, description: "Smaż kotlety na mocnym ogniu 3-4 minuty z każdej strony" },
      { id: 3, description: "Dodaj ser na kotlety w ostatniej minucie" },
      { id: 4, description: "Podpiecz bułki na patelni" },
      { id: 5, description: "Pokrój warzywa" },
      { id: 6, description: "Złóż burgera: bułka, sos, sałata, kotlet, ser, pomidor, cebula, ogórek" }
    ],
    created: "2024-12-16T18:45:00Z",
    rating: 4.7,
    ratingsCount: 18,
    ratingsSum: 84.6
  },
  {
    id: 7,
    title: "Smoothie bowl",
    description: "Zdrowa miska smoothie z owocami i orzechami",
    category: "Śniadanie",
    difficulty: "ŁATWY",
    ingredients: [
      { id: 1, name: "Banan", unit: "szt", amount: 2 },
      { id: 2, name: "Jagody mrożone", unit: "g", amount: 200 },
      { id: 3, name: "Mleko migdałowe", unit: "ml", amount: 150 },
      { id: 4, name: "Granola", unit: "g", amount: 50 },
      { id: 5, name: "Orzechy", unit: "g", amount: 30 },
      { id: 6, name: "Nasiona chia", unit: "łyżki", amount: 1 },
      { id: 7, name: "Miód", unit: "łyżka", amount: 1 }
    ],
    allergens: ["Orzechy"],
    time: 10,
    steps: [
      { id: 1, description: "Zblenduj banany, jagody i mleko migdałowe na gładką masę" },
      { id: 2, description: "Przelej smoothie do miski" },
      { id: 3, description: "Posyp granolą, orzechami i nasionami chia" },
      { id: 4, description: "Udekoruj świeżymi owocami" },
      { id: 5, description: "Polej miodem i od razu podawaj" }
    ],
    created: "2024-12-21T07:00:00Z",
    rating: 4.4,
    ratingsCount: 9,
    ratingsSum: 39.6
  }
];

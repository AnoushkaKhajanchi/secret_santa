/*
  PERSONALIZATION FILE
  Edit these values to tailor the café visit. Plain text is fine; keep quotes
  around words and leave commas between items. This is JavaScript so the game
  also works when index.html is opened directly in a browser.
*/
window.PERSONALIZATION = {
  restaurantName: "Le Petit Santa",
  waiterName: "Pierre",
  chefName: "Chef Pepin",
  avatar: {
    coatColor: "#bc97e6",
    skinColor: "#ffeee6",
    hairColor: "#0d0d0d",
    appearanceNotes: "[Add a few appearance notes when you are ready]"
  },
  menu: [
    {
      name: "Coffee by the Window",
      description: "Something warm, sweet, and familiar.",
      introduction: "For your first course, imagine the smell of good strong coffee as you walk into a café. Warm, sweet, and enough to make you stay a little longer than you planned.",
      reveal: [
        { speaker: "chef", line: "Voilà! All the pleasure of Vietnamese coffee, with one important instruction. Please do not drink it." },
        { speaker: "waiter", line: "Chef, you were the only person we had to tell." }
      ]
    },
    {
      name: "The Usual",
      description: "A little nod to your regular order.",
      introduction: "Next, a little something for the drink you’d put on the menu first. We’ve heard it’s already your usual.",
      reveal: [
        { speaker: "chef", line: "Homemade blueberry syrup for your blueberry matchas. I tried it three times to make sure it was good." },
        { speaker: "waiter", line: "It was good the first time, Chef." },
        { speaker: "chef", line: "Oui. The other two were for me." }
      ]
    },
    {
      name: "A Place at the Counter",
      description: "A little piece of a café to take home.",
      introduction: "Every café has that one spot that feels like yours. For your third course, we made you a little piece of yours to take home.",
      reveal: [
        { speaker: "waiter", line: "A little something for your side of the drinks counter. We can put Tokki in charge of sweeping up the crumbs." },
        { speaker: "chef", line: "She’s very dedicated. I dropped one earlier and it never touched the floor." }
      ]
    }
  ],
  dessertName: "Dessert from the Garden",
  giftPrompts: [
    "Open Gift 1.",
    "Open Gift 2.",
    "Open Gift 3."
  ],
  dessertGiftPrompt: "Open your main gift.",
  insideJokes: [
    "that legendary family story",
    "the well-known ‘one more story’ habit"
  ],
  favoriteFoods: [
    "something cozy and delicious",
    "a beloved comfort-food classic"
  ],
  receiptMessage: [
    "Until Seven Little Monkeys is real, I thought this could be a little bit of our café to take home. We could maybe even decorate with random art projects HAHA",
    "I hope you light the candle, make yourself your favorite drink, and build those flowers on an afternoon when you have nowhere else to be."
  ].join("\n\n"),
  senderLine: "Your Secret Santa"
};

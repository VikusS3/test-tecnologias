export interface StoryPageData {
  id: string;
  title: string;
  paragraphs: string[];
  quote?: {
    text: string;
    attribution: string;
  };
}

export const pages: StoryPageData[] = [
  {
    id: "cover",
    title: "World War II",
    paragraphs: [
      "A Story of Courage, Change, and Hope",
      "An interactive journey through one of the most important chapters in human history — exploring the events, the people, and the lessons that shaped our modern world.",
    ],
  },
  {
    id: "before-the-war",
    title: "The World Before the War",
    paragraphs: [
      "After the First World War ended in 1918, many countries hoped for lasting peace. The Treaty of Versailles placed heavy burdens on Germany, creating economic hardship and resentment. Around the world, the Great Depression of the 1930s left millions without jobs, shaking people's faith in their governments.",
      "In Germany, a man named Adolf Hitler and his political party, the Nazis, rose to power by promising to restore the nation's strength. He became Chancellor in 1933 and quickly built a dictatorship. Meanwhile, in Asia, Japan was expanding its empire, invading Manchuria in 1931 and later China in 1937.",
      "Across the globe, tensions grew as aggressive nations tested the limits of international peace. The world held its breath, knowing that war might be coming.",
    ],
    quote: {
      text: "Those who cannot remember the past are condemned to repeat it.",
      attribution: "George Santayana",
    },
  },
  {
    id: "war-begins",
    title: "The War Begins",
    paragraphs: [
      "On September 1, 1939, Germany invaded Poland, using a new military strategy called Blitzkrieg — \"lightning war.\" Fast-moving tanks, aircraft, and troops overwhelmed Polish defenses. Two days later, Britain and France declared war on Germany. World War II had begun.",
      "Over the next few years, German forces swept across Europe. Denmark, Norway, Belgium, the Netherlands, and France all fell under Nazi control. By 1941, much of Europe was occupied. The Axis powers — Germany, Italy, and Japan — seemed unstoppable.",
      "But the spirit of resistance was not crushed. In occupied countries, brave men and women formed underground movements. They sabotaged enemy operations, gathered intelligence, and kept hope alive in the darkest of times.",
    ],
    quote: {
      text: "We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields and in the streets, we shall fight in the hills; we shall never surrender.",
      attribution: "Winston Churchill, 1940",
    },
  },
  {
    id: "a-world-at-war",
    title: "A World at War",
    paragraphs: [
      "In 1941, the war became truly global. Germany invaded the Soviet Union in June, breaking a non-aggression pact. Millions of soldiers fought on the Eastern Front in some of the largest battles in history. The Soviet people endured tremendous hardship but refused to surrender.",
      "On December 7, 1941, Japan attacked the American naval base at Pearl Harbor, Hawaii. The United States, which had been trying to stay neutral, entered the war. Now the Allies — Britain, the Soviet Union, the United States, China, and many others — faced the Axis powers across two massive fronts.",
      "In Southeast Asia and the Pacific, Japanese forces captured territory after territory. In North Africa, Allied and Axis armies fought for control of the Suez Canal and vital oil supplies. The war touched every continent and every ocean.",
    ],
    quote: {
      text: "Yesterday, December 7, 1941 — a date which will live in infamy — the United States of America was suddenly and deliberately attacked.",
      attribution: "Franklin D. Roosevelt, 1941",
    },
  },
  {
    id: "turning-point",
    title: "The Turning Point",
    paragraphs: [
      "By 1942 and 1943, the tide began to turn. The Soviet victory at Stalingrad in early 1943 was one of the bloodiest battles in history, but it stopped the German advance. In the Pacific, the American victory at Midway in June 1942 crippled Japan's navy and shifted the balance of power.",
      "On June 6, 1944 — D-Day — Allied forces landed on the beaches of Normandy, France. It was the largest amphibious invasion in history. Thousands of soldiers from the United States, Britain, Canada, and other nations fought their way onto French soil, beginning the liberation of Western Europe from Nazi control.",
      "These victories came at enormous cost. But they showed that the Axis powers could be defeated, and they gave hope to millions living under occupation.",
    ],
    quote: {
      text: "The only thing necessary for the triumph of evil is for good men to do nothing.",
      attribution: "Edmund Burke",
    },
  },
  {
    id: "courage-and-sacrifice",
    title: "Courage and Sacrifice",
    paragraphs: [
      "Behind the battles were ordinary people doing extraordinary things. Soldiers fought bravely far from home. Nurses risked their lives to save the wounded. Scientists worked in secret to develop technologies that would end the war. And in every country, families made sacrifices — rationing food, working in factories, and waiting anxiously for news of loved ones.",
      "Millions of people suffered under occupation. In Europe, the Nazis carried out the Holocaust — the systematic murder of six million Jewish people, along with millions of others including Roma, disabled people, and political opponents. This remains one of the darkest chapters in human history, a reminder of what happens when hatred and prejudice go unchecked.",
      "Amidst the horror, there were also stories of incredible kindness. People hid strangers in their homes. Communities protected their neighbors. Even in the worst conditions, the human spirit found ways to resist, to care, and to hope.",
    ],
    quote: {
      text: "For evil to flourish, it only requires good men to do nothing.",
      attribution: "Simon Wiesenthal",
    },
  },
  {
    id: "end-of-war",
    title: "The End of the War",
    paragraphs: [
      "By early 1945, the Allies were closing in on Germany from both east and west. Soviet forces reached Berlin in April. On April 30, Hitler took his own life. Germany surrendered on May 8, 1945 — Victory in Europe Day. Celebrations erupted around the world, but the war in the Pacific continued.",
      "Japan fought on despite overwhelming odds. In August 1945, the United States dropped two atomic bombs on the cities of Hiroshima and Nagasaki. These devastating weapons caused immense destruction and loss of life. Japan surrendered on September 2, 1945. World War II was finally over.",
      "The war had lasted six years and involved more than 30 countries. An estimated 70 to 85 million people had lost their lives — most of them civilians. The world would never be the same.",
    ],
    quote: {
      text: "Never in the field of human conflict was so much owed by so many to so few.",
      attribution: "Winston Churchill",
    },
  },
  {
    id: "new-beginning",
    title: "A New Beginning",
    paragraphs: [
      "Out of the ashes of war, a new world was built. The United Nations was founded in 1945 to prevent future wars and promote cooperation between nations. The Universal Declaration of Human Rights established that all people deserve dignity, freedom, and equality.",
      "The war also accelerated scientific and technological progress. Advances in medicine, aviation, computing, and communications transformed daily life. Countries rebuilt their cities and economies, often with help from others. The Marshall Plan helped rebuild Western Europe, showing that former enemies could become friends.",
      "World War II taught us that peace is fragile and must be protected. It showed us the worst of what humanity can do — and the best. As we remember this history, we honor those who lived through it and commit ourselves to building a world where such a war never happens again. The story of World War II is not just about the past. It is a reminder for the future.",
    ],
    quote: {
      text: "Peace is not merely a distant goal that we seek, but a means by which we arrive at that goal.",
      attribution: "Martin Luther King Jr.",
    },
  },
];

// Every fact on the page lives here, taken from cafe-wahlen.de (30 December 2026).
export const cafe = {
  street: 'Hohenstaufenring 64',
  city: '50674 Köln',
  phone: '0221 23 16 25',
  tel: 'tel:+49221231625',
  cakePhone: '0221 33106960',
  cakeTel: 'tel:+4922133106960',
  email: 'info@cafe-wahlen.de',
  site: 'https://www.cafe-wahlen.de',
  map: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Konditorei+Wahlen+Hohenstaufenring+64+K%C3%B6ln',
  wolt: 'https://wolt.com/de/deu/cologne/venue/konditorei-wahlen',
  instagram: 'https://www.instagram.com/cafe__wahlen/',
  facebook: 'https://www.facebook.com/cafewahlen/',
}

// Add a week here (or load it from a CMS) and the page picks the right one by date.
export const weeks = [
  {
    monday: '2026-12-28',
    label: '28.12. – 03.01.',
    pdf: 'https://www.cafe-wahlen.de/wp-content/uploads/2026/12/Cafe-Wahlen-Wochenspeisekarte_28.-03.01.27.pdf',
    days: [
      [{ de: 'Omelett mit frischen Champignons oder Schinken, Petersilienkartoffeln, Bohnensalat, Dessert', en: 'Omelette with fresh mushrooms or ham, parsley potatoes, bean salad, dessert' }, '15,00 €'],
      [{ de: 'Frikadellen, Salzkartoffeln, Lauchgemüse, Dessert', en: 'Meat patties, boiled potatoes, leeks, dessert' }, '16,50 €'],
      [{ de: 'Mettwurst oder Kassler, Grünkohl mit Kartoffeln untereinander, Dessert', en: 'Smoked sausage or cured pork, kale mashed with potatoes, dessert' }, '15,00 €'],
      null,
      null,
      [{ de: 'Rührei mit Schinken oder Spiegelei, Salzkartoffeln, Rahmspinat, Dessert', en: 'Scrambled eggs with ham or fried egg, boiled potatoes, creamed spinach, dessert' }, '15,00 €'],
      [{ de: 'Suppe, Rheinischer Sauerbraten, Klöße oder Salzkartoffeln, Apfelrotkohl, Dessert', en: 'Soup, Rhineland sauerbraten, dumplings or boiled potatoes, red cabbage with apple, dessert' }, '24,50 €'],
    ],
  },
  {
    monday: '2027-01-04',
    label: '04.01. – 10.01.',
    pdf: 'https://www.cafe-wahlen.de/wp-content/uploads/2026/12/Cafe-Wahlen-Wochenspeisekarte_04.-10.01.27.pdf',
    days: [
      null,
      [{ de: 'Roastbeef, Remouladensauce, Bratkartoffeln, gemischter Salat, Dessert', en: 'Roast beef, remoulade, fried potatoes, mixed salad, dessert' }, '21,50 €'],
      [{ de: 'Putengulasch, Bandnudeln, Salat, Dessert', en: 'Turkey goulash, ribbon noodles, salad, dessert' }, '15,00 €'],
      [{ de: 'Paprikagemüse, Rindergehacktes, Reis oder Salzkartoffeln, Dessert', en: 'Peppers with minced beef, rice or boiled potatoes, dessert' }, '16,50 €'],
      [{ de: 'Suppe, hausgemachte Reibekuchen mit Apfelmus (mit Räucherlachs 15,00 €)', en: 'Soup, homemade potato pancakes with apple sauce (with smoked salmon 15,00 €)' }, '13,50 €'],
      [{ de: 'Erbsensuppe mit Bockwurst, Dessert', en: 'Pea soup with sausage, dessert' }, '11,50 €'],
      [{ de: 'Suppe, Schnitzel Wiener Art, Pommes oder Salzkartoffeln, gemischter Salat, Dessert', en: 'Soup, breaded schnitzel, fries or boiled potatoes, mixed salad, dessert' }, '24,50 €'],
    ],
  },
]

// The café's own pages, for everything this landing page does not cover in full.
export const pages = {
  news: `${cafe.site}/aktuelles/`,
  menu: `${cafe.site}/aktuelles/#wochenspeisekarte`,
  cafe: `${cafe.site}/cafe/`,
  konditorei: `${cafe.site}/konditorei/`,
  wedding: `${cafe.site}/hochzeitstorten/`,
  custom: `${cafe.site}/individelle-torten/`,
  history: `${cafe.site}/historie/`,
  shop: `${cafe.site}/shop/`,
  imprint: `${cafe.site}/impressum/`,
  privacy: `${cafe.site}/datenschutzvereinbarungen/`,
  terms: `${cafe.site}/agb/`,
}

export const offers = [
  { name: { de: 'Frühstück', en: 'Breakfast' }, photo: 'breakfast', href: pages.cafe, text: { de: 'Belegte Brötchen, Rührei, Joghurt mit Früchten und frisch gepresster Orangensaft.', en: 'Filled rolls, scrambled eggs, yoghurt with fruit and freshly squeezed orange juice.' }, alt: { de: 'Frühstückstisch mit Rührei, Brötchen und Kerze', en: 'Breakfast table with scrambled eggs, rolls and a candle' }, position: '50% 70%' },
  { name: { de: 'Mittagstisch', en: 'Lunch' }, photo: 'lunch', href: '#lunch', text: { de: 'Täglich gekocht, nach Rezepten aus der Familie.', en: 'Cooked daily, from family recipes.' }, alt: { de: 'Mittagsgericht mit Reis und Kapernsauce auf weiß gedecktem Tisch', en: 'Lunch plate with rice and caper sauce on a white tablecloth' }, position: '50% 75%' },
  { name: { de: 'Kaffee & Kuchen', en: 'Coffee & cake' }, photo: 'cake', href: pages.cafe, text: { de: 'Torten aus der eigenen Backstube, dazu die Wahlen Hausmischung.', en: 'Cakes from our own bakery, with the Wahlen house blend.' }, alt: { de: 'Ein Stück Sahnetorte und eine Tasse Kaffee', en: 'A slice of cream cake and a cup of coffee' }, position: '22% 50%' },
  { name: { de: 'Torten nach Maß', en: 'Cakes to order' }, photo: 'w-choco', href: '#cakes', text: { de: 'Für Hochzeit, Geburtstag und Jubiläum.', en: 'For weddings, birthdays and anniversaries.' }, alt: { de: 'Zweistöckige Torte mit Schokoladenguss und frischen Beeren', en: 'Two-tier cake with chocolate glaze and fresh berries' }, position: '50% 45%' },
  { name: { de: 'Pralinen', en: 'Pralines' }, photo: 'pralines', href: '#pralines', text: { de: 'In eigener Herstellung, als Geschenk verpackt.', en: 'Made in-house and wrapped as a gift.' }, alt: { de: 'Reihen handgemachter Pralinen', en: 'Rows of handmade pralines' }, position: '45% 50%' },
]

// [photo, alt]
export const cakes = {
  wedding: [
    ['w-green', { de: 'Fünfstöckige Hochzeitstorte in Weiß und Grün mit Blüten', en: 'Five-tier wedding cake in white and green with flowers' }],
    ['w-berries', { de: 'Dreistöckige weiße Torte mit frischen Beeren', en: 'Three-tier white cake with fresh berries' }],
    ['w-choco', { de: 'Torte mit Schokoladenguss und roten Beeren', en: 'Cake with chocolate glaze and red berries' }],
    ['w-lemon', { de: 'Dreistöckige Torte mit Zitronenscheiben', en: 'Three-tier cake decorated with lemon slices' }],
    ['w-roses', { de: 'Schokoladentorte mit weißen Rosen und Brautpaar-Figur', en: 'Chocolate cake with white roses and a couple on top' }],
    ['w-tiers', { de: 'Weiße Etagentorte mit Beeren zwischen den Stockwerken', en: 'White tiered cake with berries between the tiers' }],
    ['w-white', { de: 'Schlichte weiße Torte mit dunklen Beeren und Zweigen', en: 'Simple white cake with dark berries and sprigs' }],
    ['w-gold', { de: 'Goldfarbene Torte mit rosa Rosen', en: 'Golden cake with pink roses' }],
  ],
  custom: [
    ['i-ship', { de: 'Blaue Torte mit Schiff und Eisberg', en: 'Blue cake with a ship and iceberg' }],
    ['i-circus', { de: 'Zirkustorte mit Heißluftballon zum 50. Geburtstag', en: 'Circus cake with a hot-air balloon for a 50th birthday' }],
    ['i-berries', { de: 'Rosa Torte mit Beerenkranz', en: 'Pink cake with a wreath of berries' }],
    ['i-knit', { de: 'Torte mit Wollknäueln und Stricknadeln aus Zucker', en: 'Cake with sugar yarn balls and knitting needles' }],
    ['i-flowers', { de: 'Zweistöckige Torte mit Blüten in Rosé', en: 'Two-tier cake with rosé flowers' }],
    ['i-rainbow', { de: 'Torte in Regenbogenfarben mit frischen Blüten', en: 'Rainbow cake with fresh flowers' }],
    ['i-mom', { de: 'Rot-weiße Torte mit Blüten und Schokoladenschrift', en: 'Red and white cake with flowers and chocolate lettering' }],
    ['i-retro', { de: 'Rosa Zahlentorte mit Buttercremerand', en: 'Pink number cake with piped borders' }],
  ],
}

export const shop = [
  { photo: 'coffee', title: { de: 'Wahlen Hausmischung', en: 'Wahlen house blend' }, text: { de: 'Unser Kaffee für zu Hause, vollmundig und ausgewogen.', en: 'Our coffee for home, full-bodied and balanced.' }, link: { de: 'Zum Shop', en: 'Go to the shop' }, href: pages.shop, alt: { de: 'Kaffeetüten der Wahlen Hausmischung neben einer alten Kaffeemühle', en: 'Bags of Wahlen house blend next to an old coffee grinder' }, position: '50% 40%' },
  { photo: 'cupcake', title: { de: 'Vegane Cupcakes', en: 'Vegan cupcakes' }, text: { de: 'Neu im Programm: saftig gebacken, ohne tierische Zutaten.', en: 'New on the counter: moist, and free from animal ingredients.' }, link: { de: 'Aktuelles lesen', en: 'Read the news' }, href: pages.news, alt: { de: 'Cupcake mit rosa Creme und Erdbeeren', en: 'Cupcake with pink cream and strawberries' }, position: '50% 45%' },
  { photo: 'voucher', title: { de: 'Gutscheine', en: 'Gift vouchers' }, text: { de: 'Ein Nachmittag bei Wahlen, zum Verschenken.', en: 'An afternoon at Wahlen, as a present.' }, link: { de: 'Zum Shop', en: 'Go to the shop' }, href: pages.shop, alt: { de: 'Gutscheinkarte des Café Wahlen', en: 'Café Wahlen gift voucher' }, position: '50% 50%' },
]

export const history = [
  ['1911', 'h1911', { de: 'Heinrich Wahlen gründet die Café Konditorei am Heumarkt 58.', en: 'Heinrich Wahlen opens the café and patisserie at Heumarkt 58.' }],
  ['1930', 'h1930', { de: 'Nach 19 Jahren zieht das Café in die Breite Straße 19.', en: 'After 19 years the café moves to Breite Straße 19.' }],
  ['1942', 'h1942', { de: 'Seit 1938 am Hohenstaufenring 64, wird das Café beim Bombenangriff auf Köln zerstört.', en: 'At Hohenstaufenring 64 since 1938, the café is destroyed in the bombing of Cologne.' }],
  ['1949', 'h1949', { de: 'Nach sechseinhalb Jahren Wiederaufbau öffnet es wieder, mit einer Theke aus schwarzem Marmor.', en: 'After six and a half years of rebuilding it reopens, with a counter of black marble.' }],
  ['1959', 'h1959', { de: 'Die Stühle mit Samtbezug und geflochtener Lehne kommen. Sie stehen bis heute hier.', en: 'The velvet chairs with woven backs arrive. They are still in use today.' }],
  ['1965', 'h1965', { de: 'Auf das Erdgeschoss werden weitere Etagen gebaut.', en: 'More floors are built on top of the ground floor.' }],
  ['1977', 'h1977', { de: 'Die Söhne Heinz junior und Dieter Wahlen übernehmen.', en: 'Sons Heinz junior and Dieter Wahlen take over.' }],
  ['1988', 'h1988', { de: 'Die neuen Kölner Ringe werden mit einem Ringfest eingeweiht. Wahlen feiert mit eigener Kühltheke mit.', en: 'Cologne’s rebuilt ring road opens with a street party. Wahlen joins in with its own cake counter.' }],
  ['2011', 'h2011', { de: '100 Jahre Wahlen, gefeiert mit einem großen Kaffeeklatsch.', en: '100 years of Wahlen, celebrated with one big coffee party.' }],
  ['2022', 'room', { de: 'Birgit und Jonas Wahlen übernehmen, die 4. und 5. Generation.', en: 'Birgit and Jonas Wahlen take over, the 4th and 5th generations.' }],
]

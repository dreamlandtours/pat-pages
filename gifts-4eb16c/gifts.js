/* Dreamland gifts: every fact, price and line of story text for the gift pages lives here.
   The source of each statement is listed in BUILD.md (Dreamland AI COMMAND, projects/2026-W48-gift-reveal).
   Prices are per adult, before tax and fees. feeRate adds sales tax and land use fees to the gift amount, and
   surcharge adds the flat amount Peek charges per person on that tour (fuel surcharge; on Toroweap also the park passes).
   Checked against Peek totals on 2026-11-30: White Pocket $260.22, Peekaboo $135.63, Toroweap $292.51 per adult.
   A gift for a named tour is honored as that tour, for the people it was bought for, for validMonths, even if the price rises
   (Sunny, 2026-11-30). No gift includes lunch, and the gift pages do not mention lunch (Sunny, 2026-11-30). */
window.DG = {
  phone: '(801) 251-6036',
  tel: '+18012516036',
  email: 'hello@dreamlandtours.net',
  allTours: 'https://dreamlandtours.net/all-tours/',
  peekGift: 'https://book.peek.com/s/838d8037-bb3e-42ab-9404-e9007ce60899/JyryM',
  validMonths: 36,
  feeRate: 0.1145,
  order: ['wp', 'pk', 'to', 'es', 'any'],
  gifts: {
    wp: {
      name: 'White Pocket',
      kind: 'Full-day tour from Kanab, Utah',
      where: 'Vermilion Cliffs National Monument, Arizona',
      price: 229,
      surcharge: 5,
      maxGuests: 6,
      url: 'https://dreamlandtours.net/day-tours/paria-canyon-vermilion-cliffs/white-pocket/',
      bookLabel: 'Pick your date',
      hero: 'wp-hero', heroPos: '34% 55%',
      heroTall: 'wp-group', heroTallPos: '50% 60%', heroTallAlt: 'Four guests stand together in a bowl of striped sandstone at White Pocket',
      heroAlt: 'A group of guests waves from a ridge of red, white and yellow striped sandstone at White Pocket',
      card: 'Swirled red, white and yellow sandstone at the end of ten miles of sand road. A guest favorite.',
      gave: 'A guided day at White Pocket{for}.',
      go: 'See your day',
      storyTitle: 'Your day at White Pocket',
      storyLede: 'It’s a long drive to White Pocket, there is no way around it, but the scenery on the way is part of the day. The whole tour takes about nine hours.',
      story: [
        { k: '8:00 am', h: 'Your guide picks you up in Kanab', p: 'We pick you up at your hotel, vacation rental or RV park in Kanab, Utah, and leave town at 8. The drive takes two to two and a half hours. On our preferred route we stop to look for California condors. The last ten miles are deep sand, on roads nobody maintains.', img: 'sand-road', tall: 1, alt: 'Tire tracks run through deep red sand toward the horizon' },
        { k: 'When you get there', h: 'You walk out onto the rock', p: 'There is no way to see White Pocket from the truck. You walk about 250 yards across soft sand, and then you are standing on it. There is no marked trail from here on.', img: 'wp-walk', alt: 'A hiker walks across swirled red sandstone toward a glowing orange wall at White Pocket' },
        { k: 'Midday', h: 'Three and a half hours to wander', p: 'You spend three and a half to four hours at White Pocket. Take the easier routes, or scramble to the tops of the buttes. On most days there are only a handful of cars at the trailhead.', img: 'wp-brain', alt: 'Three hikers cross a wide field of white, cracked sandstone, seen from above' },
        { k: 'Look closely', h: 'Pools, swirls and a lot of photographs', p: 'Fairy shrimp, tadpoles and triops are often spotted in the pools. Your guide will show you some of the best angles for photographs.', img: 'wp-pool', alt: 'Clouds and red sandstone domes reflect in a still pool at White Pocket' },
        { k: 'Afternoon', h: 'The long way home', p: 'Depending on the weather, we may drive home through the north end of House Rock Valley, past the Vermilion Cliffs and the Cockscomb in the soft afternoon light. You are back in Kanab about nine hours after you left.', img: 'wp-top', alt: 'A guest stands with arms raised on top of a white sandstone dome at White Pocket' }
      ],
      how: [
        'Pick a date. White Pocket tours leave Kanab at 8 am.',
        'Enter your gift code when you check out, or call us at (801) 251-6036 and we\u2019ll book it with you.',
        'We pick you up at your hotel, vacation rental or RV park in Kanab, Utah.'
      ]
    },
    pk: {
      name: 'Peekaboo Slot Canyon',
      kind: 'Half-day tour from Kanab, Utah',
      where: 'Near Kanab, Utah',
      price: 119,
      surcharge: 3,
      maxGuests: 6,
      url: 'https://dreamlandtours.net/day-tours/kanab/peekaboo-slot-canyon/',
      bookLabel: 'Pick your date',
      hero: 'pk-hero', heroPos: '50% 50%',
      heroAlt: 'A family braces themselves between the red walls of Peekaboo Slot Canyon and laughs at the camera',
      card: 'A 4x4 ride through deep sand to a red slot canyon you walk right into. About three hours, and recommended for all ages.',
      gave: 'A guided trip into Peekaboo Slot Canyon{for}.',
      go: 'See your trip',
      storyTitle: 'Your half day in Peekaboo Slot Canyon',
      storyLede: 'The tour takes about three hours. We love doing this one with kids.',
      story: [
        { k: 'The ride in', h: 'Three and a half miles of deep sand', p: 'We pick you up in Kanab and drive about seven miles up Highway 89. Then the pavement ends. The next three and a half miles or so are very deep sand, and we drive you right to the entrance of the slot.', img: 'sand-road', tall: 1, alt: 'Tire tracks run through deep red sand toward the horizon' },
        { k: 'Walking in', h: 'The walls close in', p: 'Red Navajo sandstone walls tower about 80 feet over a narrow slot, carved into abstract shapes by flowing water. The walk is a slow one-mile round trip.', img: 'pk-walls', alt: 'A hiker with a backpack stands in the narrow, glowing passage of Peekaboo Slot Canyon' },
        { k: 'About halfway', h: 'Steps carved 800 to 1,000 years ago', p: 'Keep an eye out for the Moqui steps on the left side of the canyon, a stairway carved into the rock roughly 800 to 1,000 years ago. A short three-step ladder gets you over a five-foot ledge that a flash flood left in 2021.', img: 'pk-group', tall: 1, alt: 'Five guests pose together between the tall walls of Peekaboo Slot Canyon' },
        { k: 'Further in', h: 'Look up', p: 'Logs sit wedged in the slot high overhead, left there by flash floods. It is fairly dark in the back of the canyon, even in midsummer.', img: 'pk-light', tall: 1, alt: 'A shaft of light falls between the dark red walls deep in Peekaboo Slot Canyon' },
        { k: 'Take your time', h: 'About two hours in the canyon, if you want them', p: 'Photographers are welcome to hang back and set up their shots. It’s a slot canyon, so you really can’t get lost.', img: 'pk-photo', alt: 'A guest takes a photo with her phone inside a glowing chamber of Peekaboo Slot Canyon' }
      ],
      how: [
        'Pick a date and a time. Peekaboo tours leave at 8 am, 10 am and 2 pm all year, and at 4 pm too in summer.',
        'Enter your gift code when you check out, or call us at (801) 251-6036 and we\u2019ll book it with you.',
        'We pick you up at your hotel, vacation rental or RV park in Kanab, Utah.'
      ]
    },
    to: {
      name: 'Toroweap',
      kind: 'Full-day tour from Kanab, Utah',
      where: 'Grand Canyon National Park, Arizona',
      price: 249,
      surcharge: 15,
      maxGuests: 6,
      url: 'https://dreamlandtours.net/day-tours/grand-canyon/toroweap-tuweep-viewpoint/',
      bookLabel: 'Pick your date',
      hero: 'to-hero', heroPos: '62% 50%', heroPosPhone: '78% 50%',
      heroAlt: 'A guest sits on the pale rock at the rim of the Grand Canyon at Toroweap, with the Colorado River far below',
      card: 'The rim of the Grand Canyon with no rails and no buses, 3,000 feet straight above the Colorado River.',
      gave: 'A guided day on the rim of the Grand Canyon at Toroweap{for}.',
      go: 'See your day',
      storyTitle: 'Your day at Toroweap',
      storyLede: 'Toroweap is 61 miles from pavement. The tour takes about eight hours, and it is likely our easiest one on the legs.',
      story: [
        { k: '9:00 am', h: 'Sixty-one unpaved miles', p: 'We leave Kanab at 9 and take Antelope Valley Road to the rim. It takes about two hours. On the drive we often spot jackrabbits and ground squirrels, sometimes wild horses, and now and then a pronghorn.' },
        { k: 'At the rim', h: 'You walk 100 yards to the edge', p: 'We drive you to within 100 yards of the rim. There are no rails, no signs, no pavement and no buses. Sheer red cliffs drop 3,000 feet into the Colorado River.', img: 'to-down', tall: 1, alt: 'Looking straight down red cliffs to the Colorado River from the rim at Toroweap' },
        { k: 'Listen', h: 'You can hear the river', p: 'Standing on the rim, you can hear the river flowing through the gorge, and sometimes rafters hooting and hollering after their ride through Lava Falls.', img: 'to-photographer', alt: 'A guest in a sun hat photographs the Colorado River from the rim at Toroweap' },
        { k: 'At your own pace', h: 'More viewpoints, a short walk away', p: 'A short, optional walk over some rocks leads to other viewpoints. Most people walk half a mile to a mile. If all you want to do is walk the 100 yards to the rim, that’s fine.', img: 'to-west', alt: 'A guest with a camera on a tripod stands at the rim of the Grand Canyon at Toroweap' },
        { k: 'A quiet rim', h: 'Hardly anyone else is here', p: 'On the busiest days of the year you might see 20 people all day. Usually there are few to none.', img: 'to-rim', alt: 'Two guests sit on the rim at Toroweap above the Colorado River' }
      ],
      how: [
        'Pick a date. Toroweap tours leave Kanab at 9 am, all year. In winter the weather cancels a tour a bit more often.',
        'Enter your gift code when you check out, or call us at (801) 251-6036 and we\u2019ll book it with you.',
        'We pick you up at your hotel, vacation rental or RV park in Kanab, Utah.'
      ]
    },
    es: {
      name: 'Escalante',
      pickName: 'Escalante Extravaganza',
      kind: 'Guided day hike from Escalante, Utah',
      where: 'Southern Utah, between Bryce Canyon and Capitol Reef',
      passName: 'An Escalante hiking day',
      price: 299,
      maxGuests: 6,
      url: 'https://dreamlandtours.net/escalante/extravaganza/',
      bookLabel: 'See the dates and pick your hike',
      hero: 'es-hero', heroPos: '50% 50%',
      heroAlt: 'The opening of the Golden Cathedral and the striped cliff beyond reflect in the still pool',
      card: 'One of five guided day hikes out of Escalante, Utah. Two weeks in 2027.',
      lockName: 'one hiking day of the Escalante Extravaganza',
      gave: 'A guided hiking day at the Escalante Extravaganza{for}.',
      go: 'See the five hikes',
      storyTitle: 'The five Escalante hikes your gift is good for',
      storyLede: 'The Escalante Extravaganza is five guided day hikes in five days, once in spring and once in fall. Your gift pays for a day. You choose which one.',
      story: [
        { k: 'Slot canyon day · 4 to 6 miles · about 6 hours', h: 'Peekaboo and Spooky', p: 'A short, highly sought-after slot-canyon pair. Lighter than the big days, but still physical.', img: 'es-peekaboo', alt: 'A hiker in a sun hat sits in a sculpted pink sandstone chamber in Peekaboo slot canyon' },
        { k: 'Big hiking day · about 10 miles · 10 to 12 hours', h: 'Golden Cathedral', p: 'A domed alcove with skylights in its roof and a green pool below. About 10 miles, with a river wade.', img: 'es-hero', alt: 'The opening of the Golden Cathedral reflects in the still pool below it' },
        { k: 'Big hiking day · 8 to 9 miles · about 9 hours', h: 'Cosmic Ashtray', p: 'A wind-carved bowl of orange sand in white slickrock, with a rock tower dead center. No trail in.', img: 'es-ashtray', alt: 'A hiker with trekking poles stands on the pale slickrock rim, looking down at the orange sand of the Cosmic Ashtray' },
        { k: 'Big hiking day · 12 miles · 10 to 11 hours', h: 'Jacob Hamblin Arch', p: 'The giant arch in Coyote Gulch, as a non-technical day hike from Chimney Rock. Hardy terrain.', img: 'es-arch', alt: 'A huge sandstone arch rises over the cottonwoods in Coyote Gulch, with the shallow creek in front' },
        { k: 'Slot canyon day · 7 miles · about 6 hours', h: 'Zebra and Tunnel', p: 'Another slot-canyon pair in the same range as Peekaboo and Spooky. Zebra is aptly named.', img: 'es-zebra', alt: 'A hiker holding a camera on a tripod stands in the banded narrows of Zebra Slot' }
      ],
      how: [
        'Pick your hike and your date. The Extravaganza runs April 29 to May 3 and November 4 to 8, 2027.',
        'Enter your gift code when you check out, or call us at (801) 251-6036 and we’ll book it with you.',
        'Meet your guides at the Canyon Country Lodge in Escalante, Utah. You book your own place to stay in Escalante.'
      ],
      elseText: 'Your gift is good for any Dreamland tour. If the Escalante dates don’t suit you, put it toward a day out of Kanab.'
    },
    any: {
      name: 'Dreamland',
      pickName: 'Their pick',
      kind: 'Any tour, any amount',
      where: 'The canyons around Kanab, Utah',
      price: 0,
      maxGuests: 0,
      amounts: [100, 250, 500],
      url: 'https://dreamlandtours.net/all-tours/',
      bookLabel: 'See all Dreamland tours',
      hero: 'gc-teepees', heroPos: '50% 45%', heroPosPhone: '31% 45%',
      heroAlt: 'Two guests stand smiling in a bowl of swirled red sandstone',
      card: 'You set the amount. They choose the canyon.',
      gave: 'A day out here with a Dreamland guide. You pick which one.',
      go: 'See a few of the days',
      storyTitle: 'A few of the days your Dreamland gift can become',
      storyLede: 'Dreamland Safari Tours guides small groups into the backcountry around Kanab, Utah. Here are four of the days you can choose, and there are many more.',
      story: [
        { k: 'Full day · from $229 a person', h: 'White Pocket', p: 'Swirled red, white and yellow sandstone at the end of ten miles of sand road. A guest favorite.', img: 'wp-hero', alt: 'A group of guests waves from a ridge of striped sandstone at White Pocket' },
        { k: 'Half day · from $119 a person', h: 'Peekaboo Slot Canyon', p: 'A 4x4 ride through deep sand to a red slot canyon you walk right into. Recommended for all ages.', img: 'pk-hero', alt: 'A family braces themselves between the red walls of Peekaboo Slot Canyon' },
        { k: 'Full day · $249 a person', h: 'Toroweap', p: 'The rim of the Grand Canyon with no rails and no buses, 3,000 feet straight above the Colorado River.', img: 'to-hero', alt: 'A guest sits at the rim of the Grand Canyon at Toroweap' },
        { k: 'Half day or full day', h: 'Guide’s Choice', p: 'You tell us what your goals and hopes for the day are, and we create something specific for you.', img: 'gc-hero', alt: 'A guest runs his hand along the striped wall of a red sandstone canyon' }
      ],
      how: [
        'Look through our tours and pick the day you want.',
        'Enter your gift code when you check out, or call us at (801) 251-6036 and we’ll book it with you.',
        'We pick you up at your hotel, RV park or rental within 15 miles of Kanab, Utah.'
      ]
    }
  }
};

/* ---------- helpers shared by the builder, the reveal and the print card ---------- */
(function () {
  var DG = window.DG;
  var NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  DG.numWord = function (n) { return NUM[n] || String(n); };
  DG.money = function (n) { return '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 }); };

  /* Gift amount for a tour: price times guests, plus tax, fees and the per-person surcharge, rounded up to the next $5. */
  DG.amountFor = function (id, guests, withFees) {
    var g = DG.gifts[id];
    var a = g.price * guests * (withFees ? 1 + DG.feeRate : 1) + (withFees ? (g.surcharge || 0) * guests : 0);
    return Math.ceil(a / 5 - 1e-9) * 5;
  };

  /* A gift travels inside its link, after the # sign, so no name or note is ever sent to a server. */
  DG.encode = function (o) {
    var bytes = new TextEncoder().encode(JSON.stringify(o));
    var bin = ''; bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  DG.decode = function (s) {
    try {
      s = s.replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      var bin = atob(s), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var o = JSON.parse(new TextDecoder().decode(bytes));
      return (o && DG.gifts[o.t]) ? o : null;
    } catch (e) { return null; }
  };
  DG.fromHash = function () {
    var h = location.hash.replace(/^#/, '');
    var demo = { demo: { t: 'wp', n: 2, to: 'Maya', fr: 'Alex', m: 'Happy birthday. Pack the good camera. I’m coming with you.', a: 0, s: 1, f: 1 } };
    if (demo[h]) return demo[h];
    var m = /(?:^|&)g=([A-Za-z0-9_-]+)/.exec(h);
    return m ? DG.decode(m[1]) : null;
  };
  DG.flag = function (name) { return new RegExp('(?:^|&)' + name + '=1').test(location.hash.replace(/^#/, '')); };

  DG.fmtDate = function (iso) {
    var p = String(iso).split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };
  DG.validUntil = function (iso) {
    var p = String(iso).split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + DG.validMonths, Number(p[2]));
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };
  /* What a tour gift is honored as while it is valid, whatever the price is by then. */
  DG.lockName = function (g) { return g.lockName || ('the ' + g.name + ' tour'); };
  DG.forWhom = function (o) {
    if (o.t === 'any' || !o.n) return '';
    return o.n === 1 ? 'for one' : 'for ' + DG.numWord(o.n);
  };
  DG.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
})();

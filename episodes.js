window.SITE = {

  CATS: {
    environment: {
      name: 'Environment',
      icon: 'i-leaf',
      tag: 'Living systems',
      desc: 'Everyday habits and local ecosystems: waste, wildlife, gardens and the choices households make. Guests compare how their generation learned to look after the places around them.',
      summary: 'Caring for nature and local ecosystems.',
      tags: ['Waste and reuse', 'Wildlife', 'School and community gardens']
    },

    land: {
      name: 'Land',
      icon: 'i-mountain',
      tag: 'Ground and ownership',
      desc: 'Who uses land, who owns it and what it can recover from. Soil, city lots, forests and the long memory of a place.',
      summary: 'Protecting land, soil and natural landscapes.',
      tags: ['Soil health', 'Urban land', 'Rewilding']
    },

    climate: {
      name: 'Climate',
      icon: 'i-thermo',
      tag: 'Weather and warming',
      desc: 'How the weather is changing and how it feels to live through it. Records, forecasts, worry and practical hope across age groups.',
      summary: 'Understanding climate change and adapting to its impacts.',
      tags: ['Weather records', 'Climate worry', 'Adaptation']
    },

    ocean: {
      name: 'Ocean',
      icon: 'i-wave',
      tag: 'Coasts and seas',
      desc: 'Reefs, fisheries and coastlines as remembered by people who worked them and measured by people who study them now.',
      summary: 'Protecting oceans and the communities that depend on them.',
      tags: ['Reefs', 'Fisheries', 'Coastal communities']
    },

    agriculture: {
      name: 'Agriculture',
      icon: 'i-wheat',
      tag: 'Fields, water and food',
      desc: 'Farming across generations: handing over the farm, adopting new tools and deciding what is worth keeping. Land, water and food in one place.',
      summary: 'Connecting traditional farming with sustainable innovation.',
      tags: ['Farm succession', 'Precision tools', 'Food systems']
    },

    energy: {
      name: 'Energy',
      icon: 'i-bolt',
      tag: 'Power and fuel',
      desc: 'Where power comes from and where it is heading. Stoves, grids, batteries and rooftops, explained by people who each grew up with a different electricity bill.',
      summary: 'Exploring renewable energy and the future of power.',
      tags: ['Solar power', 'Batteries', 'Power grids']
    },

    peacebuilding: {
      name: 'Peacebuilding',
      icon: 'i-peace',
      tag: 'Healing and reconciliation',
      desc: 'How communities resolve conflict, rebuild trust and heal after division. Guests share what peace looked like in their generation and what it takes to keep it.',
      summary: 'Building trust, resolving conflict and creating lasting peace.',
      tags: ['Reconciliation', 'Conflict resolution', 'Youth for peace']
    },

    interfaith: {
      name: 'Interfaith Dialogues',
      icon: 'i-faith',
      tag: 'Belief and belonging',
      desc: 'Conversations across religions and traditions about shared values, respect and living side by side, and what each generation has learned from its neighbours.',
      summary: 'Connecting faiths through shared values and mutual understanding.',
      tags: ['Shared values', 'Religious harmony', 'Community cooperation']
    }
  },

  CAT_ORDER: ['environment', 'land', 'climate', 'ocean', 'agriculture', 'energy', 'peacebuilding', 'interfaith'],

  GENS: [
    { id: 'boomers', name: 'Boomers', short: 'Boomers', aka: 'Boomers', from: 1946, to: 1964, born: '1946 to 1964', ages: '62 to 80', desc: 'Born during the post-World War II baby boom. Experienced major social changes, economic expansion, and the rise of television culture.', shaped: ['Post-war economic expansion', 'The rise of television', 'Mass social movements'] },
    { id: 'genx', name: 'Generation X', short: 'Gen X', aka: 'Gen X', from: 1965, to: 1980, born: '1965 to 1980', ages: '46 to 61', desc: 'A smaller generation raised between the broadcast era and the internet. Many remember a childhood without personal computers and a working life that ran through the arrival of email and mobile phones.', shaped: ['Personal computers arriving at home', 'Cable and music television', 'Economic shocks in early careers'] },
    { id: 'millennials', name: 'Millennials', short: 'Millennials', aka: 'Generation Y', from: 1981, to: 1996, born: '1981 to 1996', ages: '30 to 45', desc: 'The first generation to grow up alongside the public internet. Many entered the job market during the 2008 financial crisis and now balance careers, housing costs and young families.', shaped: ['The public internet', 'The 2008 financial crisis', 'Smartphones in early adulthood'] },
    { id: 'genz', name: 'Generation Z', short: 'Gen Z', aka: 'Gen Z or Zoomers', from: 1997, to: 2012, born: '1997 to 2012', ages: '14 to 29', desc: 'Digital natives who have never known a world without smartphones and social media. They came of age with climate protest, remote school and online communities.', shaped: ['Smartphones and social media', 'Climate strikes', 'Remote learning'] },
    { id: 'alpha', name: 'Generation Alpha', short: 'Gen Alpha', aka: 'Gen Alpha', from: 2013, to: 2024, born: '2013 to 2024, some sources start in 2010', ages: '2 to 16', desc: 'The first generation born entirely in the 21st century. They are growing up with tablets, voice assistants and AI tools, and the oldest are only now starting secondary school.', shaped: ['Tablets and streaming video', 'Voice assistants', 'AI tools in everyday life'] }
  ],

  PLATFORMS: [
    { n: 'Podbean', u: 'https://www.podbean.com' },
  ],

  /* Episodes, newest first */
  EP: [
    { n: 4, cat: 'land', title: 'Beyond Generational Gaps: Building a Shared Future for Nature', date: '11 December 2026', dur: 2880,
      audio: 'https://mcdn.podbean.com/mf/web/98vs2w6tedmvjzg9/Intergenerational_Podcast_Episode_46t9xm.mp3',
      transcript: 'transcripts/episode-04.vtt',
      share: 'https://www.podbean.com/eas/pb-bfszi-1bd5182',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/beyond-generational-gaps-building-a-shared-future-for-nature/',
      },
      img: 'img/Anukriti, Alan x Lilan.png',
      guests: [
        { n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, 
        { n: 'Dr. Alan Channer', g: 'boomers', r: 'Environment & peacebuilding advisor', t: 'Guest Speaker', p: 'img/Alan.png' },
        { n: 'Anukriti Sharma', g: 'genz', r: 'Environmental scientist & conservationist', t: 'Guest Speaker', p: 'img/Anukriti.png' }, 
      ],
      description: 'How can different generations work together to address environmental challenges? In this episode, we bring together diverse perspectives on environmental conservation, exploring generational differences, shared values, and opportunities for collaboration. Through an intergenerational dialogue, our guests discuss how experience, scientific knowledge, fresh ideas, and community engagement can complement one another to create meaningful environmental action and a more sustainable future.',
      summary: "This episode explores how generations can combine their knowledge, ideas, and experiences to address environmental challenges and build a sustainable future.",
      about: "This episode discusses the importance of combining traditional knowledge with modern technology, empowering young people in environmental decision-making, and using storytelling to inspire environmental action. The guests also highlight community-led conservation, meaningful mentorship, and the role everyone can play in protecting nature.",
      take: ['Combine traditional knowledge with modern technology.', 'Use citizen science to support biodiversity research.', 'Encourage community-led land restoration.', 'Involve young people in environmental decisions.', 'Use storytelling to inspire environmental action.', 'Promote learning and collaboration between generations.'],
      chapters: [
          { t: '6:38', title: 'How has your understanding of environmental conservation evolved throughout your professional journey?' },
          { t: '10:23', title: 'What can traditional and indigenous knowledge teach modern environmental science?' },
          { t: '13:41', title: 'How can citizen science encourage ordinary people, particularly young people, to participate in biodiversity conservation?' },
          { t: '21:03', title: 'How can restoring degraded land contribute to peacebuilding and community resilience?' },
          { t: '24:00', title: 'How can we bring together the experiences of older generations and the technological capabilities of younger generations to address environmental challenges?' },
          { t: '27:16', title: 'What are the barriers preventing young people from becoming actively involved in environmental decision-making?' },
          { t: '34:15', title: 'How can environmental storytelling and documentaries inspire behavioural change?' },
          { t: '40:07', title: 'How can environmental organisations create meaningful mentorship opportunities between experienced professionals and emerging environmental leaders?' },
          { t: '43:43', title: 'If you could give one message to the next generation about protecting our planet, what would it be?' },
      ],
      tags: ['#environment', '#biodiversity', '#citizen_science', '#land_restoration', '#sustainability'],
    },
    { n: 4, cat: 'climate', title: 'Beyond Generational Gaps: Building a Shared Future for Nature', date: '11 December 2026', dur: 2880,
      audio: 'https://mcdn.podbean.com/mf/web/98vs2w6tedmvjzg9/Intergenerational_Podcast_Episode_46t9xm.mp3',
      transcript: 'transcripts/episode-04.vtt',
      share: 'https://www.podbean.com/eas/pb-bfszi-1bd5182',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/beyond-generational-gaps-building-a-shared-future-for-nature/',
      },
      img: 'img/Anukriti, Alan x Lilan.png',
      guests: [
        { n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, 
        { n: 'Dr. Alan Channer', g: 'boomers', r: 'Environment & peacebuilding advisor', t: 'Guest Speaker', p: 'img/Alan.png' },
        { n: 'Anukriti Sharma', g: 'genz', r: 'Environmental scientist & conservationist', t: 'Guest Speaker', p: 'img/Anukriti.png' }, 
      ],
      description: 'How can different generations work together to address environmental challenges? In this episode, we bring together diverse perspectives on environmental conservation, exploring generational differences, shared values, and opportunities for collaboration. Through an intergenerational dialogue, our guests discuss how experience, scientific knowledge, fresh ideas, and community engagement can complement one another to create meaningful environmental action and a more sustainable future.',
      summary: "This episode explores how generations can combine their knowledge, ideas, and experiences to address environmental challenges and build a sustainable future.",
      about: "This episode discusses the importance of combining traditional knowledge with modern technology, empowering young people in environmental decision-making, and using storytelling to inspire environmental action. The guests also highlight community-led conservation, meaningful mentorship, and the role everyone can play in protecting nature.",
      take: ['Combine traditional knowledge with modern technology.', 'Use citizen science to support biodiversity research.', 'Encourage community-led land restoration.', 'Involve young people in environmental decisions.', 'Use storytelling to inspire environmental action.', 'Promote learning and collaboration between generations.'],
      chapters: [
          { t: '6:38', title: 'How has your understanding of environmental conservation evolved throughout your professional journey?' },
          { t: '10:23', title: 'What can traditional and indigenous knowledge teach modern environmental science?' },
          { t: '13:41', title: 'How can citizen science encourage ordinary people, particularly young people, to participate in biodiversity conservation?' },
          { t: '21:03', title: 'How can restoring degraded land contribute to peacebuilding and community resilience?' },
          { t: '24:00', title: 'How can we bring together the experiences of older generations and the technological capabilities of younger generations to address environmental challenges?' },
          { t: '27:16', title: 'What are the barriers preventing young people from becoming actively involved in environmental decision-making?' },
          { t: '34:15', title: 'How can environmental storytelling and documentaries inspire behavioural change?' },
          { t: '40:07', title: 'How can environmental organisations create meaningful mentorship opportunities between experienced professionals and emerging environmental leaders?' },
          { t: '43:43', title: 'If you could give one message to the next generation about protecting our planet, what would it be?' },
      ],
      tags: ['#environment', '#biodiversity', '#citizen_science', '#land_restoration', '#sustainability'],
    },
    { n: 4, cat: 'environment', title: 'Beyond Generational Gaps: Building a Shared Future for Nature', date: '11 December 2026', dur: 2880,
      audio: 'https://mcdn.podbean.com/mf/web/98vs2w6tedmvjzg9/Intergenerational_Podcast_Episode_46t9xm.mp3',
      transcript: 'transcripts/episode-04.vtt',
      share: 'https://www.podbean.com/eas/pb-bfszi-1bd5182',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/beyond-generational-gaps-building-a-shared-future-for-nature/',
      },
      img: 'img/Anukriti, Alan x Lilan.png',
      guests: [
        { n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, 
        { n: 'Dr. Alan Channer', g: 'boomers', r: 'Environment & peacebuilding advisor', t: 'Guest Speaker', p: 'img/Alan.png' },
        { n: 'Anukriti Sharma', g: 'genz', r: 'Environmental scientist & conservationist', t: 'Guest Speaker', p: 'img/Anukriti.png' }, 
      ],
      description: 'How can different generations work together to address environmental challenges? In this episode, we bring together diverse perspectives on environmental conservation, exploring generational differences, shared values, and opportunities for collaboration. Through an intergenerational dialogue, our guests discuss how experience, scientific knowledge, fresh ideas, and community engagement can complement one another to create meaningful environmental action and a more sustainable future.',
      summary: "This episode explores how generations can combine their knowledge, ideas, and experiences to address environmental challenges and build a sustainable future.",
      about: "This episode discusses the importance of combining traditional knowledge with modern technology, empowering young people in environmental decision-making, and using storytelling to inspire environmental action. The guests also highlight community-led conservation, meaningful mentorship, and the role everyone can play in protecting nature.",
      take: ['Combine traditional knowledge with modern technology.', 'Use citizen science to support biodiversity research.', 'Encourage community-led land restoration.', 'Involve young people in environmental decisions.', 'Use storytelling to inspire environmental action.', 'Promote learning and collaboration between generations.'],
      chapters: [
          { t: '6:38', title: 'How has your understanding of environmental conservation evolved throughout your professional journey?' },
          { t: '10:23', title: 'What can traditional and indigenous knowledge teach modern environmental science?' },
          { t: '13:41', title: 'How can citizen science encourage ordinary people, particularly young people, to participate in biodiversity conservation?' },
          { t: '21:03', title: 'How can restoring degraded land contribute to peacebuilding and community resilience?' },
          { t: '24:00', title: 'How can we bring together the experiences of older generations and the technological capabilities of younger generations to address environmental challenges?' },
          { t: '27:16', title: 'What are the barriers preventing young people from becoming actively involved in environmental decision-making?' },
          { t: '34:15', title: 'How can environmental storytelling and documentaries inspire behavioural change?' },
          { t: '40:07', title: 'How can environmental organisations create meaningful mentorship opportunities between experienced professionals and emerging environmental leaders?' },
          { t: '43:43', title: 'If you could give one message to the next generation about protecting our planet, what would it be?' },
      ],
      tags: ['#environment', '#biodiversity', '#citizen_science', '#land_restoration', '#sustainability'],
    },
    { n: 3, cat: 'environment', title: 'Rooted in Indigenous Wisdom: Restoring Our Land, Reconnecting with Nature, and Cultivating Equality', date: '29 November 2026', dur: 1380,
      audio: 'https://mcdn.podbean.com/mf/web/riei5vkk4mfhme59/_3_Episode_updated_8e21y.mp3',
      transcript: 'transcripts/episode-03.vtt',
      share: 'https://ms.podbean.com/media/share/pb-gcj6k-1bc11c4?utm_campaign=admin_episode&utm_source=episode_share_pb&utm_medium=dlink',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/rooted-in-indigenous-wisdom-restoring-our-land-reconnecting-with-nature-and-cultivating-equality/',
      },
      img: 'img/Lewis x Lilan.png',
      guests: [{ n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, { n: 'Lewis Cardinalk', g: 'boomers', r: 'Prominent Woodland Cree Communicator', t: 'Guest Speaker', p: 'img/Lewis.png' }],
      description: 'What can Indigenous wisdom teach us about restoring our relationship with the land and building a more sustainable and equitable future?\n\n In this episode of Intergenerational Podcasts, host <a href="https://lilan.elzian.com/" target="_blank" rel="noopener">Lilan Dayananda</a> welcomes Lewis Cardinal, a prominent Woodland Cree communicator and Indigenous leader, for an inspiring conversation about Indigenous approaches to agriculture, land restoration, biodiversity, and social equality.\n\nDiscover the wisdom behind the Three Sisters method, a traditional companion-planting practice that demonstrates the power of agricultural diversity and ecological cooperation. The discussion explores how Indigenous knowledge and practices can help address land degradation and biodiversity loss resulting from industrialisation and human activities.\n\nThe conversation also highlights women\'s contributions to agriculture and land stewardship, digital inclusion, Indigenous astronomy, and the importance of reconnecting modern society with nature-based sustainable practices.\n\nJoin us to discover how traditional knowledge, cultural wisdom, and intergenerational collaboration can help restore ecological balance and create a more inclusive and sustainable future.',
      summary: 'Discover how Indigenous wisdom can restore land, protect biodiversity, and inspire sustainable agriculture through traditional knowledge and intergenerational collaboration.',
      about: "In this episode, Lilan Dayananda sits down with Lewis Cardinal, a prominent Woodland Cree communicator and Indigenous leader, to explore the importance of Indigenous knowledge in shaping a sustainable future. From the Three Sisters agricultural method to land restoration, biodiversity conservation, and women’s contributions to agriculture, the conversation highlights how traditional wisdom can guide modern sustainability efforts. Discover the connections between Indigenous astronomy, digital inclusion, cultural preservation, and nature-based solutions, while exploring how different generations can work together to build a more equitable relationship with the land and our environment.",
      take: ['Learning from the Three Sisters method', ' Indigenous wisdom for land restoration', 'Women\'s role in agriculture and equality', 'Indigenous astronomy and connections with nature', 'Digital inclusion and preserving Indigenous knowledge', 'Transitioning towards nature-based sustainability'],
      chapters: [
          { t: '0:56', title: 'Indigenous relationships with the land and traditional stewardship' },
          { t: '4:32', title: 'The Three Sisters method: corn, beans and squash' },
          { t: '8:44', title: 'Indigenous food rights, reconciliation and land health' },
          { t: '13:38', title: 'Women’s roles in Indigenous agriculture and decision-making' },
          { t: '16:57', title: 'Technology, connection with nature and advice for young people' },
      ],
      tags: ['#indigenous', '#land_restoration', '#agriculture', '#nature'],
    },
    { n: 3, cat: 'land', title: 'Rooted in Indigenous Wisdom: Restoring Our Land, Reconnecting with Nature, and Cultivating Equality', date: '29 November 2026', dur: 1380,
      audio: 'https://mcdn.podbean.com/mf/web/riei5vkk4mfhme59/_3_Episode_updated_8e21y.mp3',
      transcript: 'transcripts/episode-03.vtt',
      share: 'https://ms.podbean.com/media/share/pb-gcj6k-1bc11c4?utm_campaign=admin_episode&utm_source=episode_share_pb&utm_medium=dlink',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/rooted-in-indigenous-wisdom-restoring-our-land-reconnecting-with-nature-and-cultivating-equality/',
      },
      img: 'img/Lewis x Lilan.png',
      guests: [{ n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, { n: 'Lewis Cardinalk', g: 'boomers', r: 'Prominent Woodland Cree Communicator', t: 'Guest Speaker', p: 'img/Lewis.png' }],
      description: 'What can Indigenous wisdom teach us about restoring our relationship with the land and building a more sustainable and equitable future?\n\n In this episode of Intergenerational Podcasts, host <a href="https://lilan.elzian.com/" target="_blank" rel="noopener">Lilan Dayananda</a> welcomes Lewis Cardinal, a prominent Woodland Cree communicator and Indigenous leader, for an inspiring conversation about Indigenous approaches to agriculture, land restoration, biodiversity, and social equality.\n\nDiscover the wisdom behind the Three Sisters method, a traditional companion-planting practice that demonstrates the power of agricultural diversity and ecological cooperation. The discussion explores how Indigenous knowledge and practices can help address land degradation and biodiversity loss resulting from industrialisation and human activities.\n\nThe conversation also highlights women\'s contributions to agriculture and land stewardship, digital inclusion, Indigenous astronomy, and the importance of reconnecting modern society with nature-based sustainable practices.\n\nJoin us to discover how traditional knowledge, cultural wisdom, and intergenerational collaboration can help restore ecological balance and create a more inclusive and sustainable future.',
      summary: 'Discover how Indigenous wisdom can restore land, protect biodiversity, and inspire sustainable agriculture through traditional knowledge and intergenerational collaboration.',
      about: "In this episode, Lilan Dayananda sits down with Lewis Cardinal, a prominent Woodland Cree communicator and Indigenous leader, to explore the importance of Indigenous knowledge in shaping a sustainable future. From the Three Sisters agricultural method to land restoration, biodiversity conservation, and women’s contributions to agriculture, the conversation highlights how traditional wisdom can guide modern sustainability efforts. Discover the connections between Indigenous astronomy, digital inclusion, cultural preservation, and nature-based solutions, while exploring how different generations can work together to build a more equitable relationship with the land and our environment.",
      take: ['Learning from the Three Sisters method', ' Indigenous wisdom for land restoration', 'Women\'s role in agriculture and equality', 'Indigenous astronomy and connections with nature', 'Digital inclusion and preserving Indigenous knowledge', 'Transitioning towards nature-based sustainability'],
      chapters: [
          { t: '0:56', title: 'Indigenous relationships with the land and traditional stewardship' },
          { t: '4:32', title: 'The Three Sisters method: corn, beans and squash' },
          { t: '8:44', title: 'Indigenous food rights, reconciliation and land health' },
          { t: '13:38', title: 'Women’s roles in Indigenous agriculture and decision-making' },
          { t: '16:57', title: 'Technology, connection with nature and advice for young people' },
      ],
      tags: ['#indigenous', '#land_restoration', '#agriculture', '#nature'],
    },
    { n: 2, cat: 'agriculture', title: 'Beyond Fear: Cultivating Courage for a Sustainable Agricultural Future', date: '26 November 2026', dur: 2220,
      audio: 'https://mcdn.podbean.com/mf/web/wtp5826uby4khgni/_2_Episode_updated_bmdiw.mp3',
      transcript: 'transcripts/episode-02.vtt',
      share: 'https://ms.podbean.com/media/share/pb-3vgqk-1bc10e0?utm_campaign=admin_episode&utm_source=episode_share_pb&utm_medium=dlink',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/beyond-fear-cultivating-courage-for-a-sustainable-agricultural-future/',
      },
      img: 'img/Arpan x Lilan.png',
      guests: [{ n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, { n: 'Dr. Arpan Yagnik', g: 'millennials', r: 'Professor of Advertising Penn State University', t: 'Guest Speaker', p: 'img/Arpan.png' }],
      description: 'What if one of the biggest barriers to sustainable agriculture isn\'t a lack of technology, resources, or knowledge, but fear itself?\n\n In this thought-provoking episode of Intergenerational Podcasts, host <a href="https://lilan.elzian.com/" target="_blank" rel="noopener">Lilan Dayananda</a> welcomes <a href="https://behrend.psu.edu/person/arpan-yagnik-phd" target="_blank" rel="noopener">Dr. Arpan Yagnik</a>, internationally recognised expert in Fear Management, Creativity, and Creative Leadership, for an insightful conversation on the psychological dimensions of sustainable agricultural transformation.\n\nAs farmers and agricultural communities navigate climate uncertainty, changing technologies, financial risks, and evolving farming practices, fear of failure and resistance to change can become significant obstacles to progress.\n\nDrawing on his expertise in fear management and human behaviour, Dr. Yagnik explores how individuals and communities can recognise and overcome these barriers, embrace innovation, and develop the confidence to make more sustainable choices.\n\nTogether, we explore how courage, creativity, leadership, and intergenerational collaboration can help shape a more resilient agricultural future.\n\nBecause sustainable agriculture requires more than changing how we farm; it requires changing how we think, feel, and respond to change.\n\nJoin us for an inspiring conversation about transforming fear into courage and cultivating a future where both people and the planet can flourish.',
      summary: 'Lilan Dayananda and Dr. Arpan Yagnik explore overcoming fear and embracing change for sustainable agriculture.',
      about: "Explore how courage, creativity, and leadership can help overcome fear and drive sustainable agricultural transformation. In this episode, Lilan Dayananda and Dr. Arpan Yagnik discuss the psychological barriers to change, the importance of embracing innovation, and how intergenerational collaboration can create a more resilient and sustainable agricultural future.",
      take: ['Overcoming fear and resistance to agricultural change.', 'Building confidence through creativity and innovation.', 'Empowering sustainable change through leadership.', 'Strengthening agriculture through intergenerational collaboration.'],
      chapters: [
          { t: '0:45', title: 'Fear, Freedom and Farmers’ Resistance to Change' },
          { t: '2:57', title: 'Agricultural Innovation, Technology and the Cost of Adoption' },
          { t: '8:19', title: 'Chemical Fertilisers, Soil Degradation and Sri Lanka’s 2021 Ban' },
          { t: '9:40', title: 'Intergenerational Knowledge, Youth and Mechanisation' },
          { t: '13:24', title: 'Food Safety, Health Risks and Food Security' },
          { t: '18:21', title: 'Uncertainty, Climate Risk and the Fear of Farming' },
          { t: '20:08', title: 'Livestock, Rural Isolation and Farmers’ Mental Health' },
          { t: '23:16', title: 'Government Regulation, Digital Tools and Farmers’ Autonomy' },
          { t: '28:51', title: 'A Personal Success Story: Facing and Overcoming Fear' },
      ],
      tags: ['#agriculture', '#climate', '#SDGs', '#fear_management'],
    },
    { n: 1, cat: 'environment', title: 'Analog Forestry for Regenerative Agriculture', date: '29 May 2026', dur: 2100,
      audio: 'https://mcdn.podbean.com/mf/web/f9jv4vc64cwbpzqh/Intergenerational_Podcasts_1_Episode8f90x.mp3',
      transcript: 'transcripts/episode-01.vtt',
      share: 'https://ms.podbean.com/media/share/pb-t9jab-1bc03d0?utm_campaign=admin_episode&utm_source=episode_share_pb&utm_medium=dlink',
      platforms: {
        podbean: 'https://interpodcasts.podbean.com/e/analog-forestry-for-regenerative-agriculture/',
      },
      img: 'img/Ranil x Lilan.png',
      guests: [{ n: 'Lilan Dayananda', g: 'genz', r: 'Visionary & Pragmatic Founder | Multidisciplinary Practitioner', t: 'Host', p: 'img/Lilan.png' }, { n: 'Dr. Ranil Senanayake', g: 'boomers', r: 'The Farther of Analog Forestry', t: 'Guest Speaker', p: 'img/Ranil.png' }],
      description: 'Tune into this captivating episode where we delve into the crucial role of Analog Forestry in paving the way for regenerative and precision agriculture. Get ready for a treasure trove of insights into the future of precision agriculture and a seamless transition into the world of organic farming. Tune in now for a riveting exploration of sustainable farming practices that are shaping the future of agriculture.',
      summary: 'Dr. Ranil promotes analog forestry for sustainable agriculture, forest conservation, and rural economic development through digital innovation.',
      about: "Dr. Ranil explains how Analog forestry can positively impact on organic & regenerative agriculture. Dr. Ranil’s original 17-acre model analog forest in Sri Lanka (now over 40 years, established) actively demonstrates that the restoration and protection of rainforests and natural resources is compatible with the economic wellbeing of rural communities. With his 60+ years of experience in the field of Forestry and Ecology sector and as the leading scientist of the Earth Restoration Foundation and a director of the International Analog Forestry Network, he believes in rapid digital inclusion in sustainable development efforts.",
      take: ['Analog forestry supports regenerative agriculture.', 'Forest conservation strengthens rural livelihoods.', 'Digital innovation promotes sustainability.'],
      chapters: [
        { t: '03:40', title: 'How can Analog forestry help organic & regenerative agriculture?' },
        { t: '06:00', title: 'What is analog forestry? How can Analog forestry help in arresting the loss of living soil?' },
        { t: '11:00', title: 'How can Analog forestry help in arresting loss of water holding capacity?' },
        { t: '13:54', title: 'How can Analog forestry help in responding to increasing ambient temperature?' },
        { t: '16:31', title: 'How can Analog forestry help in restoring the loss of biodiversity?' },
        { t: '20:00', title: 'How technology-based, data-driven (precision) solutions can impact Analog Forestry practices?' },
        { t: '27:13', title: 'Incorporating trees and perennial plants into agricultural systems for sustainability and ecological benefits.' },
        { t: '32:22', title: 'Changing agricultural landscape sustainably.' }
      ],
      tags: ['#agriculture', '#climate', '#forestry', '#SDGs'],
    },
  ]
};

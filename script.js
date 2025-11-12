// Temple Data
const templeData = {
    'shirdi-sai': {
        name: 'Shirdi Sai Baba Temple',
        location: 'Shirdi, Ahmednagar',
        image: './sai baba.jpeg',
        description: 'The most revered shrine of Sai Baba, attracting millions of devotees worldwide for spiritual blessings and divine darshan. This sacred temple is the final resting place of the great saint Sai Baba who preached the message of love, tolerance, and universal brotherhood.',
        bestTime: '6:00 AM - 9:00 PM (All Days)',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '50,000+ devotees daily',
        historicalSignificance: 'Built in 1922, this temple houses the samadhi of Sai Baba and is one of the most visited religious sites in India.',
        services: {
            'aarti': 500,
            'abhishek': 1000,
            'darshan-mukh': 1200,
            'darshan-charan': 600,
            'special-puja': 2000
        }
    },
    'tuljapur-bhavani': {
        name: 'Tuljapur Bhavani Temple',
        location: 'Tuljapur, Osmanabad',
        image: './tuljapur bhavani.jpeg',
        description: 'One of the 51 Shakti Peethas, dedicated to Goddess Bhavani, the family deity of Chhatrapati Shivaji Maharaj. This ancient temple is a powerful center of Shakti worship and attracts devotees seeking divine blessings and protection.',
        bestTime: '5:00 AM - 10:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '15,000+ devotees daily',
        historicalSignificance: 'One of the most ancient temples in Maharashtra, dating back to the 12th century, with deep connections to Maratha history.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 10000,
            'darshan-charan': 10000,
            'special-puja': 15000
        }
    },
    'pandharpur-vitthal': {
        name: 'Pandharpur Vitthal Temple',
        location: 'Pandharpur, Solapur',
        image: './vitthal.jpg',
        description: 'The sacred abode of Lord Vitthal and Rukmini, center of the Warkari tradition and annual pilgrimage. This temple is the heart of Maharashtra\'s spiritual culture and the destination of the famous Pandharpur Wari pilgrimage.',
        bestTime: '4:00 AM - 11:00 PM (All Days)',
        darshanTimings: 'Morning: 4:00 AM - 12:00 PM\nEvening: 3:00 PM - 11:00 PM',
        dailyVisitors: '25,000+ devotees daily',
        historicalSignificance: 'Ancient temple mentioned in Puranas, center of Bhakti movement, and destination of the world\'s largest walking pilgrimage.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'trimbakeshwar': {
        name: 'Trimbakeshwar Temple',
        location: 'Trimbak, Nashik',
        image: './trambak.jpeg',
        description: 'One of the 12 Jyotirlingas, located at the source of Godavari River, known for its ancient architecture and spiritual significance. This temple is considered one of the most sacred Shiva temples in India.',
        bestTime: '5:30 AM - 9:30 PM (All Days)',
        darshanTimings: 'Morning: 5:30 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '20,000+ devotees daily',
        historicalSignificance: 'One of the 12 Jyotirlingas, ancient temple with unique architecture, source of the sacred Godavari River.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'siddhivinayak': {
        name: 'Siddhivinayak Temple',
        location: 'Mumbai, Maharashtra',
        image: './shidhivinayak.jpg',
        description: 'The most famous Ganesh temple in Mumbai, known for fulfilling wishes and granting success to devotees. This temple is a symbol of Mumbai\'s spiritual heritage and attracts devotees from all walks of life.',
        bestTime: '5:00 AM - 10:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 3:00 PM - 10:00 PM',
        dailyVisitors: '30,000+ devotees daily',
        historicalSignificance: 'Built in 1801, this temple is one of the most visited Ganesh temples in India, known for its powerful deity and miraculous blessings.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'mahabaleshwar': {
        name: 'Mahabaleshwar Temple',
        location: 'Mahabaleshwar, Satara',
        image: './mahabaleshwar.jpeg',
        description: 'Ancient Shiva temple with the source of Krishna River, surrounded by beautiful hills and nature. This temple offers a unique spiritual experience in the lap of nature.',
        bestTime: '6:00 AM - 8:00 PM (All Days)',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 8:00 PM',
        dailyVisitors: '8,000+ devotees daily',
        historicalSignificance: 'Ancient temple dating back to the 16th century, located at the source of Krishna River, surrounded by pristine natural beauty.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'renuka-mahur': {
        name: 'Renuka Mata Mandir, Mahur',
        location: 'Mahur, Nanded',
        image: './renuka mata ,mahur.jpeg',
        description: 'One of the revered Shakti Peethas dedicated to Goddess Renuka (Ekvira), located atop a hill in Mahur, known for its powerful spiritual aura and scenic surroundings.',
        bestTime: '5:00 AM - 9:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '6,000+ devotees daily',
        historicalSignificance: 'Ancient shrine believed to be associated with the legends of Goddess Renuka and Parashurama; an important pilgrimage in Vidarbha.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'saptashrungi-vani': {
        name: 'Vani Saptashrungi Mata Mandir',
        location: 'Vani, Nashik',
        image: './SAPTSHRUNGI MATAJI NEW LOOK.jpeg',
        description: 'A prominent Shakti Peetha nestled in the Saptashrungi hills, revered as the abode of Goddess Saptashrungi Nivasini with 18 hands holding weapons.',
        bestTime: '5:00 AM - 10:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 1:00 PM\nEvening: 3:00 PM - 10:00 PM',
        dailyVisitors: '12,000+ devotees daily',
        historicalSignificance: 'Mentioned in ancient scriptures; a key Shakti shrine attracting pilgrims especially during Navratri.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'bhimashankar': {
        name: 'Bhimashankar Temple',
        location: 'Khed, Pune',
        image: './bhimshankar_jyotirlinga.jpeg',
        description: 'One of the 12 Jyotirlingas dedicated to Lord Shiva, located in the lush Sahyadri ranges and famed for its Nagara-style architecture and wildlife sanctuary.',
        bestTime: '4:30 AM - 9:30 PM (All Days)',
        darshanTimings: 'Morning: 4:30 AM - 12:30 PM\nEvening: 3:30 PM - 9:30 PM',
        dailyVisitors: '18,000+ devotees daily',
        historicalSignificance: 'A sacred Jyotirlinga site with roots in ancient lore; also a biodiversity hotspot.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'dagdusheth-halwai': {
        name: 'Dagdusheth Halwai Ganpati Temple',
        location: 'Pune, Maharashtra',
        image: './dagduset.jpg',
        description: 'Iconic Ganpati temple in Pune renowned for its grandeur, philanthropic activities, and year-round celebrations attracting countless devotees.',
        bestTime: '6:00 AM - 11:00 PM (All Days)',
        darshanTimings: 'Morning: 6:00 AM - 1:00 PM\nEvening: 3:00 PM - 11:00 PM',
        dailyVisitors: '20,000+ devotees daily',
        historicalSignificance: 'Established in the late 19th century by Shri Dagdusheth Halwai; central to Pune’s cultural and spiritual life.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    'grishneshwar': {
        name: 'Grishneshwar Temple',
        location: 'Verul, Aurangabad',
        image: './ghrushneswar.jpg',
        description: 'A revered Jyotirlinga dedicated to Lord Shiva, located near the Ellora Caves, known for its red sandstone architecture and deep spiritual significance.',
        bestTime: '5:30 AM - 9:30 PM (All Days)',
        darshanTimings: 'Morning: 5:30 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '14,000+ devotees daily',
        historicalSignificance: 'An important Jyotirlinga temple rebuilt multiple times, close to UNESCO World Heritage Site Ellora.',
        services: {
            'aarti': 5000,
            'abhishek': 10000,
            'darshan-mukh': 15000,
            'darshan-charan': 15000,
            'special-puja': 20000
        }
    },
    // New additions
    'siddhatek-siddhivinayak': {
        name: 'Siddhatek Siddhivinayak (Ashtavinayak)',
        location: 'Siddhatek, Daund, Pune',
        image: './siddhatek siddhivinayak.png',
        description: 'Sacred Ashtavinayak temple situated on the banks of Bhima River; the idol is right-trunked and considered highly auspicious.',
        bestTime: '6:00 AM - 9:00 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '6,000+ devotees daily',
        historicalSignificance: 'Associated with the legend of Lord Vishnu defeating Madhu-Kaitabha after worshipping Ganesha at Siddhatek.',
        services: { 'aarti': 2000, 'abhishek': 4000, 'darshan-mukh': 2500, 'special-puja': 6000 }
    },
    'kolhapur-mahalaxmi': {
        name: 'Mahalaxmi (Ambabai) Temple',
        location: 'Kolhapur, Kolhapur',
        image: './mahalaxmi.png',
        description: 'One of the Shakti Peethas dedicated to Goddess Mahalakshmi (Ambabai), a prominent pilgrimage center with rich heritage.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '20,000+ devotees daily',
        historicalSignificance: 'Ancient temple built in the 7th century by the Chalukyas; remarkable Hemadpanthi architecture.',
        services: { 'aarti': 3000, 'abhishek': 6000, 'darshan-mukh': 4000, 'special-puja': 8000 }
    },
    'jejuri-khandoba': {
        name: 'Jejuri Khandoba Temple',
        location: 'Jejuri, Pune',
        image: './khandoba.png',
        description: 'The famed Khandoba temple, known for its steps, fort-like structure, and the bhandara (turmeric) festivities.',
        bestTime: '6:00 AM - 9:00 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '8,000+ devotees daily',
        historicalSignificance: 'Khandoba revered as a form of Shiva; cultural epicenter for many communities in Maharashtra.',
        services: { 'aarti': 1500, 'abhishek': 3000, 'special-puja': 5000 }
    },
    'ganpatipule': {
        name: 'Ganpatipule Swayambhu Ganesh',
        location: 'Ganpatipule, Ratnagiri',
        image: './ganpatipule.png',
        description: 'Coastal shrine of Lord Ganesh with a swayambhu murti, facing the sea with pristine beaches.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '10,000+ devotees daily',
        historicalSignificance: 'A major Konkan pilgrimage destination attracting devotees and tourists alike.',
        services: { 'aarti': 2000, 'abhishek': 4000, 'special-puja': 7000 }
    },
    'aundha-nagnath': {
        name: 'Aundha Nagnath Jyotirlinga',
        location: 'Aundha, Hingoli',
        image: './aundha nagnath.png',
        description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva; noted for its ancient architecture.',
        bestTime: '5:00 AM - 9:30 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '12,000+ devotees daily',
        historicalSignificance: 'Believed to be from Yadava period; revered by saints across traditions.',
        services: { 'aarti': 3000, 'abhishek': 7000, 'special-puja': 10000 }
    },
    'parli-vaijnath': {
        name: 'Parli Vaijnath Jyotirlinga',
        location: 'Parli, Beed',
        image: './parli vaijnath.png',
        description: 'Sacred Jyotirlinga temple; believed to bestow relief from ailments and suffering.',
        bestTime: '5:00 AM - 9:30 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '9,000+ devotees daily',
        historicalSignificance: 'Associated with legends of Lord Vishnu and Lord Shiva.',
        services: { 'aarti': 2500, 'abhishek': 6000, 'special-puja': 9000 }
    },
    // -------- More temples to support search/booking ----------
    'shani-shingnapur': {
        name: 'Shani Shingnapur',
        location: 'Nevasa, Ahmednagar',
        image: './shani.png',
        description: 'Famous Shani temple; village known for houses without doors, symbolizing trust.',
        bestTime: '5:00 AM - 9:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '15,000+ devotees daily',
        historicalSignificance: 'Belief in Shani’s protection; unique village customs.',
        services: { 'aarti': 1500, 'abhishek': 3000, 'special-puja': 5000 }
    },
    'jyotiba-kolhapur': {
        name: 'Jyotiba Wadi Ratnagiri',
        location: 'Wadi Ratnagiri, Kolhapur',
        image: './jyotiba.png',
        description: 'Hilltop temple of Lord Jyotiba with grand yatra celebrations.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '10,000+ devotees daily',
        historicalSignificance: 'Associated with Navnath and Dattatreya traditions.',
        services: { 'aarti': 2000, 'abhishek': 4000, 'special-puja': 7000 }
    },
    'kunkeshwar': {
        name: 'Kunkeshwar Shiva',
        location: 'Devgad, Sindhudurg',
        image: './kunkeshwar.png',
        description: 'Sea-side Shiva temple on Konkan coast with serene views.',
        bestTime: '5:30 AM - 8:30 PM',
        darshanTimings: 'Morning: 5:30 AM - 12:30 PM\nEvening: 4:00 PM - 8:30 PM',
        dailyVisitors: '5,000+ devotees daily',
        historicalSignificance: 'Built by Yadav kings; strong coastal heritage.',
        services: { 'aarti': 1500, 'abhishek': 3000, 'special-puja': 6000 }
    },
    'bhuleshwar': {
        name: 'Bhuleshwar',
        location: 'Purandar, Pune',
        image: './bhuleshwar.png',
        description: 'Fortified hill-top Shiva temple with unique architecture and carvings.',
        bestTime: '6:00 AM - 9:00 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '4,000+ devotees daily',
        historicalSignificance: 'Legend links it to the Pandavas; notable for classical carvings.',
        services: { 'aarti': 1500, 'abhishek': 3000, 'special-puja': 5000 }
    },
    'morgaon-mayureshwar': {
        name: 'Morgaon Mayureshwar (Ashtavinayak)',
        location: 'Baramati, Pune',
        image: './mayureshwar.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Morgaon_Mayureshwar.jpg',
        description: 'Primary Ashtavinayak temple dedicated to Lord Ganesha.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '18,000+ devotees daily',
        historicalSignificance: 'Considered the most important Ashtavinayak peetha.',
        services: { 'aarti': 2500, 'abhishek': 5000, 'special-puja': 8000 }
    },
    'theur-chintamani': {
        name: 'Theur Chintamani (Ashtavinayak)',
        location: 'Haveli, Pune',
        image: './theru chintamani.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Chintamani_Theur.jpg',
        description: 'Ashtavinayak temple revered as remover of worries (Chintamani).',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '14,000+ devotees daily',
        historicalSignificance: 'Linked to Sage Kapila and Ganesha.',
        services: { 'aarti': 2000, 'abhishek': 4500, 'special-puja': 7000 }
    },
    'ranjangaon-mahaganapati': {
        name: 'Ranjangaon Mahaganapati (Ashtavinayak)',
        location: 'Shirur, Pune',
        image: './mahaganpati.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Ranjangaon_Mahaganapati.jpg',
        description: 'Mahaganapati of Ashtavinayak, associated with Shiva’s Tripurasur-vadh.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '12,000+ devotees daily',
        historicalSignificance: 'Peshwa-era patronage; powerful sthan.',
        services: { 'aarti': 2200, 'abhishek': 4800, 'special-puja': 7200 }
    },
    'ozar-vigneshwara': {
        name: 'Ozar Vigneshwara (Ashtavinayak)',
        location: 'Junnar, Pune',
        image: './ozar vigneshwar.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Ozar_Vigneshwara.jpg',
        description: 'Ashtavinayak temple famous for removing obstacles (Vighneshvara).',
        bestTime: '5:00 AM - 9:30 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '11,000+ devotees daily',
        historicalSignificance: 'Popular among traders and travelers.',
        services: { 'aarti': 2200, 'abhishek': 4800, 'special-puja': 7200 }
    },
    'lenyadri-girijatmaj': {
        name: 'Lenyadri Girijatmaj (Ashtavinayak)',
        location: 'Junnar, Pune',
        image: './lenyadri-girijatmaj-ganpati-ashtavinayak.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Lenyadri_Caves_Girijatmaj.jpg',
        description: 'Cave-temple of Ashtavinayak; scenic steps and rock-cut architecture.',
        bestTime: '6:00 AM - 6:30 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:30 PM\nEvening: 3:00 PM - 6:30 PM',
        dailyVisitors: '9,000+ devotees daily',
        historicalSignificance: 'Rock-cut Buddhist-era caves adapted for Ganesha worship.',
        services: { 'aarti': 2000, 'abhishek': 4000, 'special-puja': 6000 }
    },
    'pali-ballaleshwar': {
        name: 'Pali Ballaleshwar (Ashtavinayak)',
        location: 'Sudhagad Pali, Raigad',
        image: './Pali Ballaleshwar (Ashtavinayak).png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Pali_Ballaleshwar.jpg',
        description: 'Ashtavinayak temple where Ganesha is worshipped as Ballaleshwar.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '10,000+ devotees daily',
        historicalSignificance: 'Story of young devotee Ballal and Ganesha’s grace.',
        services: { 'aarti': 2300, 'abhishek': 4700, 'special-puja': 7000 }
    },
    'mahad-varadvinayak': {
        name: 'Mahad Varadvinayak (Ashtavinayak)',
        location: 'Khalapur, Raigad',
        image: './Mahad Varadvinayak (Ashtavinayak).png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Varadvinayak_Mahad.jpg',
        description: 'Ashtavinayak temple granting boons (Varadvinayak).',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '9,000+ devotees daily',
        historicalSignificance: 'Popular for sankalp and new beginnings.',
        services: { 'aarti': 2000, 'abhishek': 4200, 'special-puja': 6800 }
    },
    'kalaram-nashik': {
        name: 'Kalaram Temple',
        location: 'Panchavati, Nashik',
        image: './Kalaram Temple.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Kalaram_Temple_Nashik.jpg',
        description: 'Historic Rama temple in Panchavati with black stone idol of Lord Rama.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '8,000+ devotees daily',
        historicalSignificance: 'Associated with Ramayana sites in Nashik.',
        services: { 'aarti': 1800, 'abhishek': 3500, 'special-puja': 6000 }
    },
    'ramtek-nagpur': {
        name: 'Ramtek Temple',
        location: 'Ramtek, Nagpur',
        image: './Ramtek Temple.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Ramtek_Temple.jpg',
        description: 'Hill-top temple dedicated to Lord Rama near Nagpur.',
        bestTime: '5:30 AM - 9:30 PM',
        darshanTimings: 'Morning: 5:30 AM - 12:00 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '6,000+ devotees daily',
        historicalSignificance: 'Believed that Lord Rama stayed here during exile.',
        services: { 'aarti': 1700, 'abhishek': 3200, 'special-puja': 5800 }
    },
    'ambajogai-yogeshwari': {
        name: 'Ambajogai Yogeshwari',
        location: 'Ambajogai, Beed',
        image: './Ambajogai Yogeshwari.png',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Yogeshwari_Temple_Ambajogai.jpg',
        description: 'Shakti temple of Yogeshwari Devi with rich carvings and traditions.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '7,000+ devotees daily',
        historicalSignificance: 'Major pilgrimage in Marathwada region.',
        services: { 'aarti': 2200, 'abhishek': 4300, 'special-puja': 7000 }
    },
    'narsobawadi-datta': {
        name: 'Narsobawadi Datta Mandir',
        location: 'Narsobachi Wadi, Sangli',
        image: 'https://source.unsplash.com/400x300/?dattatreya,idol',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Narsobawadi_Temple.jpg',
        description: 'Seat of Shri Narasimha Saraswati (Dattatreya) on the banks of Krishna-Panchganga confluence.',
        bestTime: '5:00 AM - 9:30 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '8,000+ devotees daily',
        historicalSignificance: 'Key Datta Peetha; serene riverfront.',
        services: { 'aarti': 1800, 'abhishek': 3400, 'special-puja': 5800 }
    },
    'mumbadevi': {
        name: 'Mumbadevi',
        location: 'Mumbai, Mumbai',
        image: 'https://source.unsplash.com/400x300/?durga,mahalakshmi',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Mumbadevi_Temple.jpg',
        description: 'Kuldevi of Mumbai; ancient shrine in the heart of the city.',
        bestTime: '6:00 AM - 9:00 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '12,000+ devotees daily',
        historicalSignificance: 'Mumbai is named after Goddess Mumba.',
        services: { 'aarti': 1500, 'abhishek': 2900, 'special-puja': 5200 }
    },
    'babulnath': {
        name: 'Babulnath',
        location: 'Mumbai, Mumbai',
        image: 'https://source.unsplash.com/400x300/?shiva,idol',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Babulnath_Temple.jpg',
        description: 'Historic Shiva temple near Girgaon Chowpatty.',
        bestTime: '5:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '9,000+ devotees daily',
        historicalSignificance: 'Important Shaivite shrine in Mumbai.',
        services: { 'aarti': 1700, 'abhishek': 3200, 'special-puja': 5600 }
    },
    'mumbai-mahalakshmi': {
        name: 'Mahalakshmi Temple (Mumbai)',
        location: 'Mumbai, Mumbai',
        image: 'https://source.unsplash.com/400x300/?mahalakshmi,idol',
        fallbackImage: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mahalakshmi_Temple_Mumbai.jpg',
        description: 'Famous Mahalakshmi temple by the sea in Mumbai.',
        bestTime: '6:00 AM - 10:00 PM',
        darshanTimings: 'Morning: 6:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '20,000+ devotees daily',
        historicalSignificance: 'Prominent Shakti temple with scenic Arabian Sea backdrop.',
        services: { 'aarti': 2200, 'abhishek': 4400, 'special-puja': 7200 }
    },
    // Missing Jyotirlingas
    'aundha-nagnath': {
        name: 'Aundha Nagnath Jyotirlinga',
        location: 'Aundha, Hingoli',
        image: './aundha.png',
        description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva; noted for its ancient architecture and spiritual significance. This sacred temple is believed to be the place where Lord Shiva appeared as Nagnath.',
        bestTime: '5:00 AM - 9:30 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '12,000+ devotees daily',
        historicalSignificance: 'Ancient Jyotirlinga temple dating back to the Yadava period, revered by saints across traditions for its divine energy.',
        services: {
            'aarti': 3000,
            'abhishek': 7000,
            'darshan-mukh': 5000,
            'darshan-charan': 5000,
            'special-puja': 10000,
            'rudrabhishek': 15000,
            'mahapuja': 20000
        }
    },
    'parli-vaijnath': {
        name: 'Parli Vaijnath Jyotirlinga',
        location: 'Parli, Beed',
        image: './parli jyotirling.png',
        description: 'Sacred Jyotirlinga temple believed to bestow relief from ailments and suffering. Lord Vaijnath is worshipped here as the Lord of healing and divine grace.',
        bestTime: '5:00 AM - 9:30 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 9:30 PM',
        dailyVisitors: '9,000+ devotees daily',
        historicalSignificance: 'Associated with legends of Lord Vishnu and Lord Shiva, this temple is known for its healing powers and spiritual significance.',
        services: {
            'aarti': 2500,
            'abhishek': 6000,
            'darshan-mukh': 4000,
            'darshan-charan': 4000,
            'special-puja': 9000,
            'mahamrityunjaya': 12000,
            'laghurudra': 18000
        }
    },
    // Missing Major Temples
    'shani-shingnapur': {
        name: 'Shani Shingnapur',
        location: 'Shani Shingnapur, Ahmednagar',
        image: './shani.png',
        description: 'World-famous Shani temple where Lord Shani is worshipped in the form of a sacred black stone. The village is renowned for houses without doors, symbolizing the divine protection of Lord Shani.',
        bestTime: '5:00 AM - 9:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '15,000+ devotees daily',
        historicalSignificance: 'Believed to be the place where Lord Shani descended to earth, the temple is famous for its unique tradition of houses without doors and complete trust in divine protection.',
        services: {
            'aarti': 1500,
            'abhishek': 3000,
            'darshan-mukh': 2000,
            'darshan-charan': 2000,
            'special-puja': 5000,
            'shani-puja': 8000,
            'sade-sati': 15000
        }
    },
    'jyotiba-wadi': {
        name: 'Jyotiba Wadi Ratnagiri',
        location: 'Wadi Ratnagiri, Kolhapur',
        image: './jotiba.png',
        description: 'Hilltop temple of Lord Jyotiba with grand yatra celebrations. Lord Jyotiba is considered an incarnation of Lord Shiva and is worshipped as the protector of the region.',
        bestTime: '5:00 AM - 10:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '10,000+ devotees daily',
        historicalSignificance: 'Associated with Navnath and Dattatreya traditions, this temple is famous for its grand annual fairs and spiritual significance in the Konkan region.',
        services: {
            'aarti': 2000,
            'abhishek': 4000,
            'darshan-mukh': 3000,
            'darshan-charan': 3000,
            'special-puja': 7000,
            'navnath-puja': 10000,
            'chaitra-yatra': 25000
        }
    },
    'kunkeshwar-shiva': {
        name: 'Kunkeshwar Shiva Temple',
        location: 'Kunkeshwar, Sindhudurg',
        image: './kunkeshwartemple.png',
        description: 'Beautiful sea-side Shiva temple on the Konkan coast with serene views of the Arabian Sea. The temple offers a unique spiritual experience with the sound of waves.',
        bestTime: '5:30 AM - 8:30 PM (All Days)',
        darshanTimings: 'Morning: 5:30 AM - 12:30 PM\nEvening: 4:00 PM - 8:30 PM',
        dailyVisitors: '5,000+ devotees daily',
        historicalSignificance: 'Built by the Yadav kings, this temple represents the rich coastal heritage of Maharashtra and offers a peaceful spiritual retreat by the sea.',
        services: {
            'aarti': 1500,
            'abhishek': 3000,
            'darshan-mukh': 2000,
            'darshan-charan': 2000,
            'special-puja': 6000,
            'sea-puja': 8000,
            'full-moon-puja': 12000
        }
    },
    'bhuleshwar-shiva': {
        name: 'Bhuleshwar Shiva Temple',
        location: 'Bhuleshwar, Pune',
        image: './bhuleshwar.png',
        description: 'Fortified hill-top Shiva temple with unique architecture and intricate carvings. The temple offers panoramic views and a mystical spiritual atmosphere.',
        bestTime: '6:00 AM - 9:00 PM (All Days)',
        darshanTimings: 'Morning: 6:00 AM - 12:00 PM\nEvening: 4:00 PM - 9:00 PM',
        dailyVisitors: '4,000+ devotees daily',
        historicalSignificance: 'Legend links it to the Pandavas during their exile, notable for its classical carvings and unique architectural style.',
        services: {
            'aarti': 1500,
            'abhishek': 3000,
            'darshan-mukh': 2000,
            'darshan-charan': 2000,
            'special-puja': 5000,
            'hill-puja': 7500,
            'pandav-puja': 10000
        }
    },
    // Missing Shakti Peetha
    'mahur-renuka': {
        name: 'Mahur Renuka Mata',
        location: 'Mahur, Nanded',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Renuka_Mata_Temple.jpg',
        description: 'Sacred Shakti Peetha dedicated to Goddess Renuka, mother of Lord Parashurama. The temple is one of the three and a half Shakti Peethas of Maharashtra, offering divine feminine energy.',
        bestTime: '5:00 AM - 10:00 PM (All Days)',
        darshanTimings: 'Morning: 5:00 AM - 12:30 PM\nEvening: 4:00 PM - 10:00 PM',
        dailyVisitors: '8,000+ devotees daily',
        historicalSignificance: 'One of the three and a half Shakti Peethas of Maharashtra, associated with the legend of Goddess Renuka and Lord Parashurama.',
        services: {
            'aarti': 2000,
            'abhishek': 4000,
            'darshan-mukh': 3000,
            'darshan-charan': 3000,
            'special-puja': 8000,
            'shakti-puja': 12000,
            'renuka-havan': 15000
        }
    }
};

// Pujari/Guru data per temple
const templePujaris = {
    'shirdi-sai': [
        { name: 'Shri Ramkrishna Bhusari', role: 'Chief Pujari', experience: '28+ years', specialization: 'Kakad Aarti, Shej Aarti', avatar: './pujari.jpg' },
        { name: 'Shri Manohar Kulkarni', role: 'Senior Pujari', experience: '20+ years', specialization: 'Abhishek, Bhajan', avatar: './pujari.jpg' }
    ],
    'tuljapur-bhavani': [
        { name: 'Shri Shivkumar Deshmukh', role: 'Mahant', experience: '30+ years', specialization: 'Navratri Mahapuja', avatar: './pujari.jpg' },
        { name: 'Shri Prasad Jagtap', role: 'Pujari', experience: '14+ years', specialization: 'Chandika Havan', avatar: './pujari.jpg' }
    ],
    'pandharpur-vitthal': [
        { name: 'Shri Vitthalrao Bhosale', role: 'Chief Pujari', experience: '26+ years', specialization: 'Mahaprasad, Palkhi', avatar: './pujari.jpg' },
    ],
    'trimbakeshwar': [
        { name: 'Shri Mahesh Guruji', role: 'Chief Pujari', experience: '24+ years', specialization: 'Rudra Abhishek, Kalsarpa', avatar: './pujari.jpg' },
        { name: 'Shri Ajinkya Joshi', role: 'Pujari', experience: '10+ years', specialization: 'Laghu Rudra, Graha Shanti', avatar: './pujari.jpg' }
    ],
    'siddhivinayak': [
        { name: 'Shri Anil Athavale', role: 'Chief Pujari', experience: '22+ years', specialization: 'Ganesh Aarti, Sankashti', avatar: './pujari.jpg' },
        { name: 'Shri Ketan Gokhale', role: 'Pujari', experience: '11+ years', specialization: 'Abhishek, Modak Prasad', avatar: './pujari.jpg' }
    ],
    'mahabaleshwar': [
        { name: 'Shri Pradeep Shastri', role: 'Pujari', experience: '18+ years', specialization: 'Abhishek, Rudra', avatar: './pujari.jpg' }
    ],
    'renuka-mahur': [
        { name: 'Shri Rameshwar Kulkarni', role: 'Mahant', experience: '27+ years', specialization: 'Navratri Utsav', avatar: './pujari.jpg' }
    ],
    'saptashrungi-vani': [
        { name: 'Shri Shankar Shastri', role: 'Chief Pujari', experience: '19+ years', specialization: 'Durga Saptashati', avatar: './pujari.jpg' }
    ],
    'bhimashankar': [
        { name: 'Shri Uday Guruji', role: 'Pujari', experience: '16+ years', specialization: 'Mahashivratri Puja', avatar: './pujari.jpg' }
    ],
    'dagdusheth-halwai': [
        { name: 'Shri Haridas Bhide', role: 'Pujari', experience: '21+ years', specialization: 'Ganeshotsav Seva', avatar: './pujari.jpg' }
    ],
    'grishneshwar': [
        { name: 'Shri Nitin Shastri', role: 'Chief Pujari', experience: '23+ years', specialization: 'Rudrabhishek', avatar: './pujari.jpg' }
    ]
};

// DOM Content Loaded
// Configurable API base for GitHub Pages / external hosting
// Priority: URL query (?api=...), window.API_BASE, localStorage('API_BASE'), then ''
const API_BASE = (() => {
    try {
        const params = new URLSearchParams(window.location.search);
        const q = params.get('api');
        if (q) {
            localStorage.setItem('API_BASE', q);
            return q;
        }
        if (typeof window !== 'undefined' && window.API_BASE) return window.API_BASE;
        const stored = localStorage.getItem('API_BASE');
        if (stored) return stored;
        // If running under github.io, default to localhost:3001
        if (location.hostname.endsWith('github.io')) {
            return 'http://localhost:3001';
        }
        return '';
    } catch {
        return '';
    }
})();

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    // Avatar dropdown
    const navUser = document.getElementById('navUser');
    const avatarMenu = document.getElementById('avatarMenu');
    if (navUser && avatarMenu) {
        navUser.addEventListener('click', function(e){
            e.stopPropagation();
            avatarMenu.style.display = (avatarMenu.style.display === 'block' ? 'none' : 'block');
        });
        document.addEventListener('click', function(){
            avatarMenu.style.display = 'none';
        });
        const menuProfile = document.getElementById('menuProfile');
        const menuAdmin = document.getElementById('menuAdmin');
        const menuLogin = document.getElementById('menuLogin');
        const menuLogout = document.getElementById('menuLogout');
        if (menuLogin) {
            menuLogin.addEventListener('click', function(e){
                e.preventDefault();
                // Open auth modal directly
                const modal = document.getElementById('authModal');
                if (modal) {
                    modal.style.display = 'flex';
                    const lf = document.getElementById('loginForm');
                    const rf = document.getElementById('registerForm');
                    const tl = document.getElementById('tabLogin');
                    const tr = document.getElementById('tabRegister');
                    if (lf && rf) { lf.style.display = ''; rf.style.display = 'none'; }
                    if (tl && tr) { tl.classList.add('is-active'); tr.classList.remove('is-active'); }
                } else {
                    window.location.href = 'index.html';
                    setTimeout(() => {
                        const modal2 = document.getElementById('authModal');
                        if (modal2) modal2.style.display = 'flex';
                    }, 200);
                }
            });
        }
        if (menuLogout) {
            menuLogout.addEventListener('click', function(e){
                e.preventDefault();
                localStorage.removeItem('authToken'); localStorage.removeItem('authUser');
                window.location.href = 'index.html';
            });
        }
        if (menuProfile) {
            menuProfile.addEventListener('click', function(){
                window.location.href = 'profile.html';
            });
        }
        if (menuAdmin) {
            menuAdmin.addEventListener('click', function(){
                window.location.href = 'admin.html';
            });
        }
    }

    // Intercept Booking menu clicks to open user's booking info
    const bookingLinks = Array.from(document.querySelectorAll('a[href$="#booking"], a[href*="#booking"]'));
    bookingLinks.forEach(link => {
        link.addEventListener('click', function(e){
            // If this is the temple page booking section link inside the page, let it work
            const isSamePageBooking = this.getAttribute('href') === '#booking' && window.location.pathname.includes('temple.html');
            if (isSamePageBooking) return;
            e.preventDefault();
            const token = localStorage.getItem('authToken');
            if (token) {
                window.location.href = 'profile.html#bookings';
            } else {
                // Trigger login modal
                const showLoginModal = () => {
                    const modal = document.getElementById('authModal');
                    if (modal) {
                        modal.style.display = 'flex';
                        const lf = document.getElementById('loginForm');
                        const rf = document.getElementById('registerForm');
                        const tl = document.getElementById('tabLogin');
                        const tr = document.getElementById('tabRegister');
                        if (lf && rf) { lf.style.display = ''; rf.style.display = 'none'; }
                        if (tl && tr) { tl.classList.add('is-active'); tr.classList.remove('is-active'); }
                    }
                };
                if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
                    window.location.href = 'index.html';
                    setTimeout(showLoginModal, 200);
                } else {
                    showLoginModal();
                }
            }
        });
    });
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Check if we're on temple detail page
    if (window.location.pathname.includes('temple.html')) {
        loadTempleDetails();
        setupBookingForm();
        renderPujariSection();
    }

    // Setup inquiry form
    setupInquiryForm();

    // If on home page, generate collage for hero background
    if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
        patchExternalImages();
        generateHeroCollageBackground();
        setupAuthUI();
        protectAdminLink();
        updateNavForAuth();
        setupTempleSearch();
        setupTempleFilters();
        addMoreTemplesToGrid();
        addInquiryTempleOptions();
    }
});

// Dynamically append additional temples to the grid (cards)
function addMoreTemplesToGrid(){
    const grid = document.querySelector('.temples-grid');
    if (!grid) return;
    const ids = [
        'shani-shingnapur','jyotiba-wadi','kunkeshwar-shiva','bhuleshwar-shiva',
        'morgaon-mayureshwar','theur-chintamani','ranjangaon-mahaganapati','ozar-vigneshwara','lenyadri-girijatmaj',
        'pali-ballaleshwar','mahad-varadvinayak','kalaram-nashik','ramtek-nagpur',
        'ambajogai-yogeshwari'
    ];
    ids.forEach((id, idx) => {
        const t = templeData[id]; if (!t) return;
        const card = document.createElement('div');
        const city = (t.location.split(',')[0] || '').trim().toLowerCase();
        const district = (t.location.split(',').slice(-1)[0] || '').trim().toLowerCase();
        card.className = 'temple-card';
        card.setAttribute('data-city', city);
        card.setAttribute('data-district', district);
        card.setAttribute('data-aos','fade-up');
        card.setAttribute('data-aos-delay', String(100 + (idx%5)*50));
        card.setAttribute('data-aos-duration','700');
        card.onclick = () => openTempleDetail(id);
        card.innerHTML = `
            <div class="temple-image">
                <img src="${t.image}" alt="${t.name}" onerror="this.onerror=null; this.src='${t.fallbackImage || t.image}'">
                <div class="temple-overlay"><i class="fas fa-eye"></i></div>
            </div>
            <div class="temple-content">
                <h3>${t.name}</h3>
                <p class="temple-location"><i class="fas fa-map-marker-alt"></i> ${t.location}</p>
                <p class="temple-history">${t.description}</p>
                <div class="temple-features">
                    <span class="feature">Aarti</span>
                    <span class="feature">Abhishek</span>
                    <span class="feature">Puja</span>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

// Add new temples to Contact form temple dropdown
function addInquiryTempleOptions(){
    const sel = document.getElementById('temple');
    if (!sel) return;
    const ids = [
        'shani-shingnapur','jyotiba-wadi','kunkeshwar-shiva','bhuleshwar-shiva',
        'morgaon-mayureshwar','theur-chintamani','ranjangaon-mahaganapati','ozar-vigneshwara','lenyadri-girijatmaj',
        'pali-ballaleshwar','mahad-varadvinayak','kalaram-nashik','ramtek-nagpur',
        'ambajogai-yogeshwari','narsobawadi-datta','mumbadevi','babulnath','mumbai-mahalakshmi'
    ];
    ids.forEach(id => {
        const t = templeData[id]; if (!t) return;
        const opt = document.createElement('option');
        opt.value = id; opt.textContent = t.name;
        sel.appendChild(opt);
    });
}
// Temple section filters by text and district/city
function setupTempleFilters(){
    const searchInput = document.getElementById('templeSearch');
    const districtSelect = document.getElementById('districtSelect');
    const grid = document.querySelector('.temples-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.temple-card'));
    const apply = () => {
        const q = (searchInput?.value || '').toLowerCase().trim();
        const district = (districtSelect?.value || '').toLowerCase();
        cards.forEach(card => {
            const text = (card.textContent || '').toLowerCase();
            const d = (card.dataset.district || '').toLowerCase();
            const c = (card.dataset.city || '').toLowerCase();
            const matchText = !q || text.includes(q) || d.includes(q) || c.includes(q);
            const matchDistrict = !district || d === district || c === district;
            card.style.display = (matchText && matchDistrict) ? '' : 'none';
        });
    };
    if (searchInput) {
        let t; searchInput.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 180); });
    }
    if (districtSelect) districtSelect.addEventListener('change', apply);
    apply();
}
function setupTempleSearch(){
    const input = document.getElementById('navSearchInput');
    if (!input) return;
    const grid = document.querySelector('.temples-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.temple-card'));
    const getText = (card) => (card.textContent || '').toLowerCase();
    let timer;
    input.addEventListener('input', function(){
        const q = (this.value || '').toLowerCase().trim();
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (!q) {
                cards.forEach(c => c.style.display = '');
                return;
            }
            cards.forEach(c => {
                const match = getText(c).includes(q);
                c.style.display = match ? '' : 'none';
            });
        }, 120);
    });
}
function updateNavForAuth(){
    const token = localStorage.getItem('authToken');
    const openAuth = document.getElementById('openAuth');
    const navAvatar = document.getElementById('navAvatar');
    const menuLogin = document.getElementById('menuLogin');
    const menuLogout = document.getElementById('menuLogout');
    const profileLink = document.getElementById('menuProfile');
    if (profileLink) {
        profileLink.style.display = token ? '' : 'none';
    }
    if (openAuth) {
        openAuth.textContent = token ? 'Logout' : 'Login';
        if (token) {
            openAuth.onclick = (e) => { e.preventDefault(); localStorage.removeItem('authToken'); localStorage.removeItem('authUser'); location.reload(); };
        } else {
            openAuth.onclick = null;
        }
    }
    if (menuLogin && menuLogout) {
        if (token) {
            menuLogin.style.display = 'none';
            menuLogout.style.display = '';
        } else {
            menuLogin.style.display = '';
            menuLogout.style.display = 'none';
        }
    }
    // Set navbar avatar (uses default gravatar for now)
    if (navAvatar) {
        navAvatar.src = 'https://www.gravatar.com/avatar/?d=mp&s=80';
        try {
            const user = JSON.parse(localStorage.getItem('authUser') || '{}');
            if (user && user.name) {
                navAvatar.title = user.name;
            }
        } catch {}
    }
}

// Open temple detail page
function openTempleDetail(templeId) {
    // Store temple ID in sessionStorage for temple.html to use
    sessionStorage.setItem('selectedTemple', templeId);
    // Navigate to temple detail page
    window.location.href = 'temple.html';
}

// Load temple details on temple.html
function loadTempleDetails() {
    const templeId = sessionStorage.getItem('selectedTemple') || 'shirdi-sai';
    const temple = templeData[templeId];
    
    if (!temple) {
        console.error('Temple data not found for ID:', templeId);
        return;
    }

    // Update page title
    document.title = `${temple.name} - Maharashtra Temples`;

    // Update temple information
    document.getElementById('templeName').textContent = temple.name;
    document.getElementById('templeLocation').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${temple.location}`;
    document.getElementById('templeDescription').textContent = temple.description;
    const mainImg = document.getElementById('templeMainImage');
    if (mainImg) {
        mainImg.src = temple.image;
        mainImg.alt = temple.name;
        mainImg.onerror = function(){ this.onerror = null; this.src = temple.fallbackImage || this.src; };
    }

    // Update temple details
    document.getElementById('bestTime').textContent = temple.bestTime;
    document.getElementById('darshanTimings').innerHTML = temple.darshanTimings.replace(/\n/g, '<br>');
    document.getElementById('dailyVisitors').textContent = temple.dailyVisitors;
    document.getElementById('historicalSignificance').textContent = temple.historicalSignificance;

    // Update service options with prices
    const serviceSelect = document.getElementById('serviceType');
    if (serviceSelect) {
        serviceSelect.innerHTML = '<option value="">Select Service</option>';
        Object.entries(temple.services).forEach(([key, price]) => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = getServiceName(key) + ` (₹${price})`;
            serviceSelect.appendChild(option);
        });
    }
}

// Render per-temple pujari/guru information
function renderPujariSection() {
    const container = document.getElementById('pujariContainer');
    if (!container) return;
    container.innerHTML = '';

    const templeId = sessionStorage.getItem('selectedTemple') || 'shirdi-sai';
    const list = templePujaris[templeId] || [];

    if (!list.length) {
        container.innerHTML = '<p style="color:#7f8c8d">Details will be updated soon.</p>';
        return;
    }

    list.forEach(p => {
        const card = document.createElement('div');
        card.className = 'pujari-card';
        card.innerHTML = `
            <div class="pujari-image">
                <img src="${p.avatar}" alt="${p.name}">
            </div>
            <div class="pujari-info">
                <h4>${p.name}</h4>
                <p>${p.role}</p>
                <p>Experience: ${p.experience}</p>
                <p>Specialization: ${p.specialization}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Get service name from key
function getServiceName(key) {
    const serviceNames = {
        'aarti': 'Aarti',
        'abhishek': 'Abhishek',
        'darshan-mukh': 'Darshan - Mukh',
        'darshan-charan': 'Darshan - Charan',
        'special-puja': 'Special Puja',
        'rudrabhishek': 'Rudrabhishek',
        'mahapuja': 'Maha Puja',
        'mahamrityunjaya': 'Maha Mrityunjaya',
        'laghurudra': 'Laghurudra',
        'shani-puja': 'Shani Puja',
        'sade-sati': 'Sade Sati Puja',
        'navnath-puja': 'Navnath Puja',
        'chaitra-yatra': 'Chaitra Yatra',
        'sea-puja': 'Sea Puja',
        'full-moon-puja': 'Full Moon Puja',
        'hill-puja': 'Hill Puja',
        'pandav-puja': 'Pandav Puja',
        'shakti-puja': 'Shakti Puja',
        'renuka-havan': 'Renuka Havan'
    };
    return serviceNames[key] || key;
}

// Format time slot for display
function formatTimeSlot(timeSlot) {
    const timeSlotNames = {
        'morning-6am': '6:00 AM - 8:00 AM',
        'morning-8am': '8:00 AM - 10:00 AM',
        'morning-10am': '10:00 AM - 12:00 PM',
        'evening-4pm': '4:00 PM - 6:00 PM',
        'evening-6pm': '6:00 PM - 8:00 PM',
        'evening-8pm': '8:00 PM - 9:00 PM'
    };
    return timeSlotNames[timeSlot] || timeSlot;
}

// Setup booking form functionality
function setupBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    const serviceType = document.getElementById('serviceType');
    const peopleCount = document.getElementById('peopleCount');
    const travelOptions = document.querySelectorAll('input[name="travel"]');
    
    if (!bookingForm) return;

    // Update cost when service or people count changes
    function updateCost() {
        const selectedService = serviceType.value;
        const people = parseInt(peopleCount.value) || 1;
        const templeId = sessionStorage.getItem('selectedTemple') || 'shirdi-sai';
        const temple = templeData[templeId];
        
        if (!temple || !selectedService) {
            document.getElementById('serviceCost').textContent = '₹0';
            document.getElementById('peopleCountDisplay').textContent = '1';
            document.getElementById('totalCost').textContent = '₹0';
            return;
        }

        const servicePrice = temple.services[selectedService] || 0;
        const totalServiceCost = servicePrice * people;
        
        // Calculate travel cost
        let travelCost = 0;
        const selectedTravel = document.querySelector('input[name="travel"]:checked');
        if (selectedTravel && selectedTravel.value === 'assisted') {
            // Distance-based travel cost (simplified)
            const distanceCosts = {
                'shirdi-sai': 1500,
                'tuljapur-bhavani': 1200,
                'pandharpur-vitthal': 1000,
                'trimbakeshwar': 800,
                'siddhivinayak': 500,
                'mahabaleshwar': 2000,
                'renuka-mahur': 1800,
                'saptashrungi-vani': 900,
                'bhimashankar': 700,
                'dagdusheth-halwai': 400,
                'grishneshwar': 1300,
                // New temples
                'aundha-nagnath': 1400,
                'parli-vaijnath': 1100,
                'shani-shingnapur': 900,
                'jyotiba-wadi': 1600,
                'kunkeshwar-shiva': 1800,
                'bhuleshwar-shiva': 600,
                'mahur-renuka': 1700
            };
            travelCost = distanceCosts[templeId] || 1000;
        }

        const totalCost = totalServiceCost + travelCost;

        // Update display
        document.getElementById('serviceCost').textContent = `₹${totalServiceCost}`;
        document.getElementById('peopleCountDisplay').textContent = people;
        document.getElementById('travelCost').textContent = `₹${travelCost}`;
        document.getElementById('totalCost').textContent = `₹${totalCost}`;
    }

    // Add event listeners
    serviceType.addEventListener('change', updateCost);
    peopleCount.addEventListener('input', updateCost);
    travelOptions.forEach(option => {
        option.addEventListener('change', updateCost);
    });

    // Set minimum date to today
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Handle form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        const bookingData = Object.fromEntries(formData.entries());
        
        // Add temple information
        const templeId = sessionStorage.getItem('selectedTemple') || 'shirdi-sai';
        const temple = templeData[templeId];
        bookingData.templeName = temple.name;
        bookingData.templeLocation = temple.location;
        
        // Calculate final cost
        const servicePrice = temple.services[bookingData.serviceType] || 0;
        const people = parseInt(bookingData.peopleCount) || 1;
        const totalServiceCost = servicePrice * people;
        
        let travelCost = 0;
        if (bookingData.travel === 'assisted') {
            const distanceCosts = {
                'shirdi-sai': 1500,
                'tuljapur-bhavani': 1200,
                'pandharpur-vitthal': 1000,
                'trimbakeshwar': 800,
                'siddhivinayak': 500,
                'mahabaleshwar': 2000,
                'renuka-mahur': 1800,
                'saptashrungi-vani': 900,
                'bhimashankar': 700,
                'dagdusheth-halwai': 400,
                'grishneshwar': 1300,
                // New temples
                'aundha-nagnath': 1400,
                'parli-vaijnath': 1100,
                'shani-shingnapur': 900,
                'jyotiba-wadi': 1600,
                'kunkeshwar-shiva': 1800,
                'bhuleshwar-shiva': 600,
                'mahur-renuka': 1700
            };
            travelCost = distanceCosts[templeId] || 1000;
        }
        
        bookingData.totalCost = totalServiceCost + travelCost;
        bookingData.serviceCost = totalServiceCost;
        bookingData.travelCost = travelCost;
        
        // Persist to backend (requires login)
        api('/api/bookings', bookingData).then(resp => {
            if (resp && resp.booking) {
                showBookingConfirmation(bookingData, resp.sms);
            } else if (resp && resp.status === 409 && resp.code === 'BOOKING_CONFLICT') {
                // Show booking conflict error
                showBookingConflictError(resp, bookingData);
            } else {
                alert((resp && resp.message) || 'Please login to save booking');
            }
        });
    });
}

// Show booking conflict error
function showBookingConflictError(errorResp, bookingData) {
    const conflict = errorResp.conflict || {};
    const conflictMessage = `
        <div style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 5px 20px rgba(0,0,0,0.1); max-width: 550px; margin: 2rem auto; text-align: center;">
            <div style="color: #e74c3c; font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h2 style="color: #2c3e50; margin-bottom: 1rem;">⏰ Time Slot Already Booked</h2>
            <div style="background: #fff3cd; padding: 1rem; border-radius: 8px; margin: 1rem 0; border-left: 4px solid #ffc107;">
                <p style="color: #856404; margin: 0; font-weight: 500;">
                    <strong>This slot is already booked by another user.</strong>
                </p>
            </div>
            <div style="text-align: left; margin: 1.5rem 0; background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                <p style="margin: 0.5rem 0;"><strong>Selected Details:</strong></p>
                <p style="margin: 0.5rem 0;">📍 <strong>Temple:</strong> ${conflict.templeName || bookingData.templeName}</p>
                <p style="margin: 0.5rem 0;">🕐 <strong>Service:</strong> ${getServiceName(conflict.serviceType || bookingData.serviceType)}</p>
                <p style="margin: 0.5rem 0;">📅 <strong>Date:</strong> ${conflict.bookingDate || bookingData.bookingDate}</p>
                <p style="margin: 0.5rem 0;">⏰ <strong>Time Slot:</strong> ${formatTimeSlot(conflict.timeSlot || bookingData.timeSlot)}</p>
            </div>
            <div style="background: #d1ecf1; padding: 1rem; border-radius: 8px; margin: 1rem 0; border-left: 4px solid #17a2b8;">
                <p style="color: #0c5460; margin: 0;">
                    <strong>💡 Please choose a different:</strong><br>
                    • Time slot (morning/evening)<br>
                    • Date<br>
                    • Or come later
                </p>
            </div>
            <p style="color: #7f8c8d; margin-top: 1rem; font-size: 0.9rem;">
                <strong>Marathi:</strong> हा टाइम स्लॉट आधीच बुक केलेला आहे. कृपया वेगळा टाइम स्लॉट किंवा तारीख निवडा.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: #e74c3c; color: white; border: none; padding: 12px 24px; border-radius: 5px; cursor: pointer; margin-top: 1rem; font-size: 1rem; font-weight: 500;">
                <i class="fas fa-times"></i> Close
            </button>
        </div>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    overlay.innerHTML = conflictMessage;
    
    document.body.appendChild(overlay);
    
    // Don't auto-remove, let user close manually
}

// Show booking confirmation
function showBookingConfirmation(bookingData, smsStatus) {
    const confirmationMessage = `
        <div style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 5px 20px rgba(0,0,0,0.1); max-width: 500px; margin: 2rem auto; text-align: center;">
            <div style="color: #27ae60; font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2 style="color: #2c3e50; margin-bottom: 1rem;">Booking Confirmed!</h2>
            <div style="text-align: left; margin: 1.5rem 0;">
                <p><strong>Temple:</strong> ${bookingData.templeName}</p>
                <p><strong>Service:</strong> ${getServiceName(bookingData.serviceType)}</p>
                <p><strong>Date:</strong> ${bookingData.bookingDate}</p>
                <p><strong>Time:</strong> ${formatTimeSlot(bookingData.timeSlot)}</p>
                <p><strong>People:</strong> ${bookingData.peopleCount}</p>
                <p><strong>Total Cost:</strong> ₹${bookingData.totalCost}</p>
            </div>
            <p style="color: #7f8c8d; margin-top: 1rem;">
                ${smsStatus && smsStatus.sent ? `✅ SMS sent to your mobile: ${smsStatus.to || ''}` : `📩 You will receive a confirmation SMS and email shortly.`}
            </p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: #f39c12; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 1rem;">
                Close
            </button>
        </div>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    overlay.innerHTML = confirmationMessage;
    
    document.body.appendChild(overlay);
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (overlay.parentElement) {
            overlay.remove();
        }
    }, 10000);
}

// ---------------- AUTH + API ----------------
function setupAuthUI() {
    const modal = document.getElementById('authModal');
    const closeBtn = document.getElementById('closeAuth');
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (!modal) return;

    const setMode = (mode) => {
        if (mode === 'login') {
            tabLogin.classList.add('is-active');
            tabRegister.classList.remove('is-active');
            loginForm.style.display = '';
            registerForm.style.display = 'none';
        } else {
            tabLogin.classList.remove('is-active');
            tabRegister.classList.add('is-active');
            loginForm.style.display = 'none';
            registerForm.style.display = '';
        }
    };

    // If there is a dedicated open button, wire it; otherwise nav “Login” opens the modal
    const openBtn = document.getElementById('openAuth');
    if (openBtn) openBtn.addEventListener('click', e => { e.preventDefault(); modal.style.display = 'flex'; setMode('login'); });
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    tabLogin.addEventListener('click', () => setMode('login'));
    tabRegister.addEventListener('click', () => setMode('register'));

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const res = await api('/api/auth/login', { email, password });
        if (res && res.token) {
            localStorage.setItem('authToken', res.token);
            localStorage.setItem('authUser', JSON.stringify(res.user));
            modal.style.display = 'none';
            alert('Logged in as ' + res.user.name);
            updateNavForAuth();
        } else {
            alert((res && res.message) || 'Login failed');
        }
    });

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const phone = document.getElementById('regPhone').value.trim();
        const ageVal = document.getElementById('regAge').value.trim();
        const gender = document.getElementById('regGender').value;
        const age = ageVal ? Number(ageVal) : null;
        const res = await api('/api/auth/register', { name, email, password, phone, gender, age });
        if (res && res.token) {
            localStorage.setItem('authToken', res.token);
            localStorage.setItem('authUser', JSON.stringify(res.user));
            modal.style.display = 'none';
            alert('Welcome, ' + res.user.name);
            updateNavForAuth();
        } else {
            alert((res && res.message) || 'Registration failed');
        }
    });
}

async function api(path, body) {
    try {
        const token = localStorage.getItem('authToken');
        const url = API_BASE ? (API_BASE + path) : path;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { 'Authorization': 'Bearer ' + token } : {})
            },
            body: JSON.stringify(body || {})
        });
        const data = await res.json();
        // Include status code for error handling
        if (!res.ok) {
            data.status = res.status;
        }
        return data;
    } catch (e) {
        return { message: 'Network error', status: 500 };
    }
}

function protectAdminLink(){
    const link = document.getElementById('adminLink');
    if (!link) return;
    link.addEventListener('click', function(e){
        const token = localStorage.getItem('authToken');
        if(!token){
            e.preventDefault();
            alert('Please login with an admin account.');
        }
    });
}

// Setup inquiry form
function setupInquiryForm() {
    const inquiryForm = document.getElementById('inquiryForm');
    if (!inquiryForm) return;

    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(inquiryForm);
        const inquiryData = Object.fromEntries(formData.entries());
        
        // Save to backend
        fetch('/api/inquiries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inquiryData)
        }).then(r => r.json()).then(() => {
            showInquiryConfirmation(inquiryData);
        }).catch(() => {
            showInquiryConfirmation(inquiryData);
        });
        
        // Reset form
        inquiryForm.reset();
    });
}

// Show inquiry confirmation
function showInquiryConfirmation(inquiryData) {
    const confirmationMessage = `
        <div style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 5px 20px rgba(0,0,0,0.1); max-width: 500px; margin: 2rem auto; text-align: center;">
            <div style="color: #3498db; font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-envelope-open"></i>
            </div>
            <h2 style="color: #2c3e50; margin-bottom: 1rem;">Inquiry Sent!</h2>
            <p style="color: #7f8c8d; margin: 1rem 0;">
                Thank you for your inquiry, ${inquiryData.name}! 
                We will get back to you within 24 hours.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 1rem;">
                Close
            </button>
        </div>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    overlay.innerHTML = confirmationMessage;
    
    document.body.appendChild(overlay);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (overlay.parentElement) {
            overlay.remove();
        }
    }, 8000);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Add loading animation for temple cards
function addLoadingAnimation() {
    const templeCards = document.querySelectorAll('.temple-card');
    templeCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize loading animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
        addLoadingAnimation();
    }
});

// Generate collage from local images and set as hero background
function generateHeroCollageBackground() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    // Use cached collage if available
    const cachedUrl = sessionStorage.getItem('heroCollageDataUrl');
    if (cachedUrl) {
        setHeroBackground(heroSection, cachedUrl);
        return;
    }

    const imagePaths = [
        './bhimshankar_jyotirlinga.jpeg',
        './dagduset.jpg',
        './ghrushneswar.jpg',
        './mahabaleshwar.jpeg',
        './renuka mata ,mahur.jpeg',
        './renuka mata ,mahur.jpeg',
        './sai baba.jpeg',
        './SAPTSHRUNGI MATAJI NEW LOOK.jpeg',
        './shidhivinayak.jpg',
        './trambak.jpeg',
        './tuljapur bhavani.jpeg',
        './vitthal.jpg'
    ];

    loadImages(imagePaths).then(images => {
        const dataUrl = drawCollage(images, 1920, 1080, 4, 3);
        if (dataUrl) {
            sessionStorage.setItem('heroCollageDataUrl', dataUrl);
            setHeroBackground(heroSection, dataUrl);
        }
    }).catch(() => {
        // Silent fail; keep default background
    });
}

function setHeroBackground(heroSection, dataUrl) {
    const gradient = 'linear-gradient(rgba(230, 126, 34, 0.35), rgba(123, 30, 30, 0.45))';
    heroSection.style.backgroundImage = `${gradient}, url('${dataUrl}')`;
    heroSection.style.backgroundSize = 'cover';
    heroSection.style.backgroundPosition = 'center';
}

function loadImages(paths) {
    const promises = paths.map(src => new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Failed to load ' + src));
        img.src = src;
        img.crossOrigin = 'anonymous';
    }));
    return Promise.all(promises);
}

function drawCollage(images, width, height, cols, rows) {
    try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return '';

        // Background fill (subtle cream)
        ctx.fillStyle = '#fff7e6';
        ctx.fillRect(0, 0, width, height);

        const cellW = Math.floor(width / cols);
        const cellH = Math.floor(height / rows);

        images.slice(0, cols * rows).forEach((img, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = col * cellW;
            const y = row * cellH;

            // Draw with cover behavior maintaining aspect ratio
            const scale = Math.max(cellW / img.width, cellH / img.height);
            const drawW = img.width * scale;
            const drawH = img.height * scale;
            const dx = x + (cellW - drawW) / 2;
            const dy = y + (cellH - drawH) / 2;
            ctx.drawImage(img, dx, dy, drawW, drawH);

            // Add soft gold border separators
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
            ctx.lineWidth = 3;
            ctx.strokeRect(x + 1.5, y + 1.5, cellW - 3, cellH - 3);
        });

        return canvas.toDataURL('image/jpeg', 0.85);
    } catch (e) {
        return '';
    }
}
function proxifyImageUrl(url) {
    if (!url) return url;
    if (/^https?:\/\//i.test(url)) {
        const base = API_BASE || '';
        return base + '/img-proxy?url=' + encodeURIComponent(url);
    }
    return url;
}

function patchExternalImages() {
    try {
        const keys = Object.keys(templeData || {});
        keys.forEach(k => {
            const t = templeData[k];
            if (!t) return;
            if (t.image) t.image = proxifyImageUrl(t.image);
            if (t.fallbackImage) t.fallbackImage = proxifyImageUrl(t.fallbackImage);
        });
        const navAvatarEl = document.getElementById('navAvatar');
        if (navAvatarEl && /^https?:\/\//i.test(navAvatarEl.src)) {
            navAvatarEl.src = proxifyImageUrl(navAvatarEl.src);
        }
    } catch {}
}

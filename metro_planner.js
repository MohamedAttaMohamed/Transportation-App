(function () {
  const stationNames = {
    'helwan': { ar: 'حلوان', en: 'Helwan' },
    'ain-helwan': { ar: 'عين حلوان', en: 'Ain Helwan' },
    'helwan-university': { ar: 'جامعة حلوان', en: 'Helwan University' },
    'wadi-hof': { ar: 'وادي حوف', en: 'Wadi Hof' },
    'hadayek-helwan': { ar: 'حدائق حلوان', en: 'Hadayek Helwan' },
    'el-maasara': { ar: 'المعصرة', en: 'El-Maasara' },
    'tora-el-asmant': { ar: 'طرة الأسمنت', en: 'Tora El-Asmant' },
    'kozika': { ar: 'كوتسيكا', en: 'Kozzika' },
    'tora-el-balad': { ar: 'طرة البلد', en: 'Tora El-Balad' },
    'sakanat-el-maadi': { ar: 'ثكنات المعادي', en: 'Sakanat El-Maadi' },
    'maadi': { ar: 'المعادي', en: 'Maadi' },
    'hadayek-el-maadi': { ar: 'حدائق المعادي', en: 'Hadayek El-Maadi' },
    'dar-el-salam': { ar: 'دار السلام', en: 'Dar El-Salam' },
    'el-zahraa': { ar: 'الزهراء', en: 'El-Zahraa' },
    'mar-girgis': { ar: 'مار جرجس', en: 'Mar Girgis' },
    'el-malek-el-saleh': { ar: 'الملك الصالح', en: 'El-Malek El-Saleh' },
    'sayeda-zeinab': { ar: 'السيدة زينب', en: 'Sayeda Zeinab' },
    'saad-zaghloul': { ar: 'سعد زغلول', en: 'Saad Zaghloul' },
    'sadat': { ar: 'السادات', en: 'Sadat (Tahrir)' },
    'nasser': { ar: 'ناصر', en: 'Nasser' },
    'orabi': { ar: 'عرابي', en: 'Orabi' },
    'al-shohadaa': { ar: 'الشهداء', en: 'Al-Shohadaa (Ramses)' },
    'ghamra': { ar: 'غمرة', en: 'Ghamra' },
    'el-demerdash': { ar: 'الدمرداش', en: 'El-Demerdash' },
    'manshiet-el-sadr': { ar: 'منشية الصدر', en: 'Manshiet El-Sadr' },
    'kobri-el-qobba': { ar: 'كوبري القبة', en: 'Kobri El-Qobba' },
    'hammamat-el-qobba': { ar: 'حمامات القبة', en: 'Hammamat El-Qobba' },
    'saray-el-qobba': { ar: 'سراي القبة', en: 'Saray El-Qobba' },
    'hadayeq-el-zaitoun': { ar: 'حدائق الزيتون', en: 'Hadayeq El-Zaitoun' },
    'helmeyet-el-zaitoun': { ar: 'حلمية الزيتون', en: 'Helmeyet El-Zaitoun' },
    'el-matareyya': { ar: 'المطرية', en: 'El-Matareyya' },
    'ain-shams': { ar: 'عين شمس', en: 'Ain Shams' },
    'ezbet-el-nakhl': { ar: 'عزبة النخل', en: 'Ezbet El-Nakhl' },
    'el-marg': { ar: 'المرج', en: 'El-Marg' },
    'new-el-marg': { ar: 'المرج الجديدة', en: 'New El-Marg' },
    'shubra-el-kheima': { ar: 'شبرا الخيمة', en: 'Shubra El-Kheima' },
    'kolleyet-el-zeraa': { ar: 'كلية الزراعة', en: 'Kolleyet El-Zeraa' },
    'mezallat': { ar: 'المظلات', en: 'Mezallat' },
    'khalafawy': { ar: 'الخلفاوي', en: 'Khalafawy' },
    'st-teresa': { ar: 'سانت تريزا', en: 'St. Teresa' },
    'rod-el-farag': { ar: 'روض الفرج', en: 'Rod El-Farag' },
    'masarra': { ar: 'مسرة', en: 'Masarra' },
    'attaba': { ar: 'العتبة', en: 'Attaba' },
    'mohamed-naguib': { ar: 'محمد نجيب', en: 'Mohamed Naguib' },
    'opera': { ar: 'الأوبرا', en: 'Opera' },
    'dokki': { ar: 'الدقي', en: 'Dokki' },
    'bohouth': { ar: 'البحوث', en: 'Bohouth' },
    'cairo-university': { ar: 'جامعة القاهرة', en: 'Cairo University' },
    'faisal': { ar: 'فيصل', en: 'Faisal' },
    'giza': { ar: 'الجيزة', en: 'Giza' },
    'omm-el-misryeen': { ar: 'أم المصريين', en: 'Omm El-Misryeen' },
    'sakiat-mekki': { ar: 'ساقية مكي', en: 'Sakiat Mekki' },
    'el-mounib': { ar: 'المنيب', en: 'El-Mounib' },
    'adly-mansour': { ar: 'عدلي منصور', en: 'Adly Mansour' },
    'haykestep': { ar: 'الهايكستب', en: 'Haykestep' },
    'omar-ibn-el-khattab': { ar: 'عمر بن الخطاب', en: 'Omar Ibn El-Khattab' },
    'qobaa': { ar: 'قباء', en: 'Qobaa' },
    'hisham-barakat': { ar: 'هشام بركات', en: 'Hisham Barakat' },
    'el-nozha': { ar: 'النزهة', en: 'El-Nozha' },
    'nadi-el-shams': { ar: 'نادي الشمس', en: 'Nadi El-Shams' },
    'alf-maskan': { ar: 'ألف مسكن', en: 'Alf Maskan' },
    'heliopolis': { ar: 'هليوبوليس', en: 'Heliopolis' },
    'haroun': { ar: 'هارون', en: 'Haroun' },
    'al-ahram': { ar: 'الأهرام', en: 'Al-Ahram' },
    'koleyet-el-banat': { ar: 'كلية البنات', en: 'Koleyet El-Banat' },
    'stadium': { ar: 'الاستاد', en: 'Cairo Stadium' },
    'fair-zone': { ar: 'أرض المعارض', en: 'Fair Zone' },
    'abbassia': { ar: 'العباسية', en: 'Abbassia' },
    'abdo-pasha': { ar: 'عبده باشا', en: 'Abdo Pasha' },
    'el-geish': { ar: 'الجيش', en: 'El-Geish' },
    'bab-el-shaaria': { ar: 'باب الشعرية', en: 'Bab El-Shaaria' },
    'maspero': { ar: 'ماسبيرو', en: 'Maspero' },
    'safaa-hegazy': { ar: 'صفاء حجازي', en: 'Safaa Hegazy' },
    'kit-kat': { ar: 'الكيت كات', en: 'Kit Kat' },
    'sudan': { ar: 'السودان', en: 'Sudan' },
    'imbaba': { ar: 'إمبابة', en: 'Imbaba' },
    'el-bohy': { ar: 'البوهي', en: 'El-Bohy' },
    'el-qawmia-el-arabia': { ar: 'القومية العربية', en: 'El-Qawmia El-Arabia' },
    'ring-road': { ar: 'الطريق الدائري', en: 'Ring Road' },
    'rod-el-farag-corridor': { ar: 'محور روض الفرج', en: 'Rod El-Farag Corridor' },
    'el-tawfikia': { ar: 'التوفيقية', en: 'El-Tawfikia' },
    'wadi-el-nile': { ar: 'وادي النيل', en: 'Wadi El-Nile' },
    'gamaat-el-dowal': { ar: 'جامعة الدول العربية', en: 'Gamaat El-Dowal' },
    'boulak-el-dakrour': { ar: 'بولاق الدكرور', en: 'Boulak El-Dakrour' },
  };

  const line1 = [
    'helwan', 'ain-helwan', 'helwan-university', 'wadi-hof', 'hadayek-helwan',
    'el-maasara', 'tora-el-asmant', 'kozika', 'tora-el-balad', 'sakanat-el-maadi',
    'maadi', 'hadayek-el-maadi', 'dar-el-salam', 'el-zahraa', 'mar-girgis',
    'el-malek-el-saleh', 'sayeda-zeinab', 'saad-zaghloul', 'sadat', 'nasser',
    'orabi', 'al-shohadaa', 'ghamra', 'el-demerdash', 'manshiet-el-sadr',
    'kobri-el-qobba', 'hammamat-el-qobba', 'saray-el-qobba', 'hadayeq-el-zaitoun',
    'helmeyet-el-zaitoun', 'el-matareyya', 'ain-shams', 'ezbet-el-nakhl',
    'el-marg', 'new-el-marg',
  ];

  const line2 = [
    'shubra-el-kheima', 'kolleyet-el-zeraa', 'mezallat', 'khalafawy', 'st-teresa',
    'rod-el-farag', 'masarra', 'al-shohadaa', 'attaba', 'mohamed-naguib', 'sadat',
    'opera', 'dokki', 'bohouth', 'cairo-university', 'faisal', 'giza',
    'omm-el-misryeen', 'sakiat-mekki', 'el-mounib',
  ];

  const line3Base = [
    'adly-mansour', 'haykestep', 'omar-ibn-el-khattab', 'qobaa', 'hisham-barakat',
    'el-nozha', 'nadi-el-shams', 'alf-maskan', 'heliopolis', 'haroun', 'al-ahram',
    'koleyet-el-banat', 'stadium', 'fair-zone', 'abbassia', 'abdo-pasha',
    'el-geish', 'bab-el-shaaria', 'attaba', 'nasser', 'maspero', 'safaa-hegazy',
    'kit-kat',
  ];

  const metroLines = [
    { id: 'line1', ar: 'الخط الأول', en: 'Line 1', color: '#2372b8', routes: [line1] },
    { id: 'line2', ar: 'الخط الثاني', en: 'Line 2', color: '#b64745', routes: [line2] },
    {
      id: 'line3',
      ar: 'الخط الثالث',
      en: 'Line 3',
      color: '#2e7a62',
      routes: [
        [...line3Base, 'sudan', 'imbaba', 'el-bohy', 'el-qawmia-el-arabia', 'ring-road', 'rod-el-farag-corridor'],
        [...line3Base, 'el-tawfikia', 'wadi-el-nile', 'gamaat-el-dowal', 'boulak-el-dakrour', 'cairo-university'],
      ],
    },
  ];

  const stationLines = new Map();
  const lineNeighbors = new Map();
  const metroLinesById = new Map(metroLines.map((l) => [l.id, l]));

  function addLineStation(stationId, lineId) {
    if (!stationLines.has(stationId)) stationLines.set(stationId, new Set());
    stationLines.get(stationId).add(lineId);
    if (!lineNeighbors.has(stationId)) lineNeighbors.set(stationId, new Map());
    if (!lineNeighbors.get(stationId).has(lineId)) lineNeighbors.get(stationId).set(lineId, new Set());
  }

  for (const line of metroLines) {
    for (const route of line.routes) {
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i];
        const b = route[i + 1];
        addLineStation(a, line.id);
        addLineStation(b, line.id);
        lineNeighbors.get(a).get(line.id).add(b);
        lineNeighbors.get(b).get(line.id).add(a);
      }
    }
  }

  const metroStations = Object.entries(stationNames)
    .map(([id, names]) => ({
      id,
      ar: names.ar,
      en: names.en,
      lineIds: [...(stationLines.get(id) || [])],
    }))
    .sort((a, b) => a.ar.localeCompare(b.ar, 'ar'));

  const metroStationsById = new Map(metroStations.map((s) => [s.id, s]));

  function compareStates(a, b) {
    const as = a.stopCount + a.transferCount * 5;
    const bs = b.stopCount + b.transferCount * 5;
    return as - bs || a.transferCount - b.transferCount || a.stopCount - b.stopCount;
  }

  function findMetroRoute(originId, destinationId) {
    if (originId === destinationId || !stationLines.has(originId) || !stationLines.has(destinationId)) {
      return null;
    }

    const queue = [...stationLines.get(originId)].map((lineId) => ({
      stationId: originId,
      lineId,
      stopCount: 0,
      transferCount: 0,
      path: [{ stationId: originId, lineId }],
    }));
    const best = new Map();

    while (queue.length > 0) {
      queue.sort(compareStates);
      const cur = queue.shift();
      const key = `${cur.stationId}:${cur.lineId}`;
      const prev = best.get(key);
      if (prev && compareStates(prev, cur) <= 0) continue;
      best.set(key, cur);

      if (cur.stationId === destinationId) {
        const legs = [];
        for (const step of cur.path) {
          const last = legs[legs.length - 1];
          if (!last || last.lineId !== step.lineId) {
            legs.push({ lineId: step.lineId, stationIds: [step.stationId] });
          } else if (last.stationIds[last.stationIds.length - 1] !== step.stationId) {
            last.stationIds.push(step.stationId);
          }
        }
        return {
          originId,
          destinationId,
          stopCount: cur.stopCount,
          transferCount: cur.transferCount,
          legs,
        };
      }

      const neighbors = lineNeighbors.get(cur.stationId)?.get(cur.lineId) || new Set();
      for (const nId of neighbors) {
        queue.push({
          stationId: nId,
          lineId: cur.lineId,
          stopCount: cur.stopCount + 1,
          transferCount: cur.transferCount,
          path: [...cur.path, { stationId: nId, lineId: cur.lineId }],
        });
      }

      for (const nextLineId of stationLines.get(cur.stationId) || []) {
        if (nextLineId === cur.lineId) continue;
        queue.push({
          stationId: cur.stationId,
          lineId: nextLineId,
          stopCount: cur.stopCount,
          transferCount: cur.transferCount + 1,
          path: [...cur.path, { stationId: cur.stationId, lineId: nextLineId }],
        });
      }
    }
    return null;
  }

  window.MeshwarkMetro = {
    metroLines,
    metroLinesById,
    metroStations,
    metroStationsById,
    findMetroRoute,
  };
})();

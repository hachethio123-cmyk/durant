
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/ThemeProvider";

type Chapter = {
  titleAr: string;
  titleEn: string;
  periodAr: string;
  periodEn: string;
  descriptionAr: string;
  descriptionEn: string;
  factAr: string;
  factEn: string;
};

type Civilization = {
  id: string;
  emoji: string;
  ar: string;
  en: string;
  continent: string;
  year: string;
  color: string;
  descriptionAr: string;
  descriptionEn: string;
  searchTerm: string;
  chapters: Chapter[];
};

type ArtifactImage = {
  url: string;
  title: string;
  pageUrl: string;
};

const civilizations: Civilization[] = [
  {
    id: "egypt",
    emoji: "𓂀",
    ar: "مصر القديمة",
    en: "Ancient Egypt",
    continent: "Africa",
    year: "3100 BC",
    color: "#eab76b",
    searchTerm: "Ancient Egypt archaeological temple pyramid",
    descriptionAr:
      "اكتشف أسرار الحضارة المصرية القديمة، من توحيد القطرين إلى بناء الأهرامات وعصر الدولة الحديثة.",
    descriptionEn:
      "Explore ancient Egypt, from unification to the pyramids and the New Kingdom.",
    chapters: [
      {
        titleAr: "بداية الحضارة المصرية",
        titleEn: "The Beginning of Ancient Egypt",
        periodAr: "حوالي 3100 ق.م",
        periodEn: "Around 3100 BC",
        descriptionAr:
          "ارتبط توحيد مصر العليا والسفلى بالملك نارمر وفق التأريخ التقليدي، وبدأ عصر الأسرات المبكرة.",
        descriptionEn:
          "The unification of Upper and Lower Egypt is traditionally associated with King Narmer.",
        factAr:
          "ساعد نهر النيل على استقرار السكان وازدهار الزراعة وقيام الحضارة المصرية.",
        factEn:
          "The Nile supported agriculture and the growth of Egyptian civilization."
      },
      {
        titleAr: "عصر بناة الأهرامات",
        titleEn: "The Age of Pyramid Builders",
        periodAr: "الدولة القديمة",
        periodEn: "Old Kingdom",
        descriptionAr:
          "شهدت مصر تطورًا كبيرًا في العمارة الملكية، ومن أشهر إنجازاتها أهرامات الجيزة.",
        descriptionEn:
          "Royal architecture developed remarkably, including the pyramids of Giza.",
        factAr: "هرم خوفو هو أكبر أهرامات الجيزة.",
        factEn: "The Great Pyramid was built for King Khufu."
      },
      {
        titleAr: "الدولة الوسطى",
        titleEn: "The Middle Kingdom",
        periodAr: "عصر النهضة المصرية",
        periodEn: "An Age of Renewal",
        descriptionAr:
          "شهدت مصر استعادة الوحدة والاستقرار، وازدهرت الزراعة والتجارة والأدب.",
        descriptionEn:
          "Egypt experienced reunification, stability and cultural development.",
        factAr: "يُعرف عصر الدولة الوسطى بازدهار الأدب المصري القديم.",
        factEn: "The Middle Kingdom is known for its flourishing literature."
      },
      {
        titleAr: "الدولة الحديثة",
        titleEn: "The New Kingdom",
        periodAr: "عصر القوة والاتساع",
        periodEn: "An Age of Power",
        descriptionAr:
          "أصبحت مصر قوة إقليمية كبرى، وازدهرت العمارة والفنون في عهد ملوك مثل حتشبسوت وتحتمس الثالث ورمسيس الثاني.",
        descriptionEn:
          "Egypt became a major regional power under rulers including Hatshepsut and Ramesses II.",
        factAr: "من أشهر آثار الدولة الحديثة معابد الكرنك وأبو سمبل.",
        factEn: "Karnak and Abu Simbel are among its famous monuments."
      }
    ]
  },
  {
    id: "mesopotamia",
    emoji: "𒀭",
    ar: "بلاد الرافدين",
    en: "Mesopotamia",
    continent: "Asia",
    year: "3500 BC",
    color: "#d6a66b",
    searchTerm: "Mesopotamia Babylon archaeological ruins",
    descriptionAr:
      "رحلة إلى أرض دجلة والفرات، حيث المدن القديمة والكتابة المسمارية.",
    descriptionEn:
      "Travel to the land of the Tigris and Euphrates, ancient cities and cuneiform writing.",
    chapters: [
      {
        titleAr: "نشأة المدن السومرية",
        titleEn: "The Sumerian Cities",
        periodAr: "الألف الرابع ق.م",
        periodEn: "Fourth Millennium BC",
        descriptionAr:
          "ظهرت مدن سومرية مهمة في جنوب بلاد الرافدين، وازدهرت الزراعة والتجارة.",
        descriptionEn:
          "Important Sumerian cities emerged in southern Mesopotamia.",
        factAr: "تُعد الكتابة المسمارية من أقدم نظم الكتابة المعروفة.",
        factEn: "Cuneiform is among the earliest known writing systems."
      },
      {
        titleAr: "الإمبراطورية الأكدية",
        titleEn: "The Akkadian Empire",
        periodAr: "حوالي 2334 ق.م",
        periodEn: "Around 2334 BC",
        descriptionAr:
          "أسس سرجون الأكدي دولة واسعة النفوذ في بلاد الرافدين.",
        descriptionEn:
          "Sargon of Akkad established a powerful state in Mesopotamia.",
        factAr: "ارتبط سرجون بقيام واحدة من أقدم الإمبراطوريات المعروفة.",
        factEn: "Sargon is associated with one of the earliest known empires."
      },
      {
        titleAr: "بابل وحمورابي",
        titleEn: "Babylon and Hammurabi",
        periodAr: "الألف الثاني ق.م",
        periodEn: "Second Millennium BC",
        descriptionAr:
          "اشتهرت بابل في عهد حمورابي الذي ارتبط اسمه بمجموعة قوانين شهيرة.",
        descriptionEn:
          "Babylon flourished under Hammurabi, famous for his law collection.",
        factAr: "تُعد شريعة حمورابي من أشهر مجموعات القوانين القديمة.",
        factEn:
          "The Code of Hammurabi is one of antiquity's best-known legal collections."
      }
    ]
  },
  {
    id: "greece",
    emoji: "🏛️",
    ar: "اليونان القديمة",
    en: "Ancient Greece",
    continent: "Europe",
    year: "800 BC",
    color: "#8bbcf5",
    searchTerm: "Ancient Greece Acropolis archaeological site",
    descriptionAr:
      "اكتشف عالم الفلسفة والفنون والمدن اليونانية القديمة.",
    descriptionEn:
      "Explore philosophy, arts and the ancient Greek city-states.",
    chapters: [
      {
        titleAr: "المدن اليونانية",
        titleEn: "Greek City-States",
        periodAr: "العصر القديم",
        periodEn: "Archaic Period",
        descriptionAr:
          "ظهرت مدن مستقلة مثل أثينا وإسبرطة، ولكل منها نظامها السياسي والاجتماعي.",
        descriptionEn:
          "Independent city-states such as Athens and Sparta developed distinct systems.",
        factAr: "كانت أثينا من أبرز مراكز الفلسفة والفنون.",
        factEn: "Athens became a major center of philosophy and arts."
      },
      {
        titleAr: "العصر الكلاسيكي",
        titleEn: "The Classical Age",
        periodAr: "القرن الخامس ق.م",
        periodEn: "Fifth Century BC",
        descriptionAr:
          "ازدهرت الفلسفة والمسرح والفنون والعمارة في عدد من المدن اليونانية.",
        descriptionEn:
          "Philosophy, drama, art and architecture flourished.",
        factAr: "من أشهر فلاسفة اليونان سقراط وأفلاطون وأرسطو.",
        factEn:
          "Famous philosophers included Socrates, Plato and Aristotle."
      },
      {
        titleAr: "العصر الهلنستي",
        titleEn: "The Hellenistic Age",
        periodAr: "بعد فتوحات الإسكندر",
        periodEn: "After Alexander",
        descriptionAr:
          "انتشرت الثقافة اليونانية وتفاعلت مع ثقافات مناطق واسعة من العالم القديم.",
        descriptionEn:
          "Greek culture spread and interacted with cultures across a wide region.",
        factAr: "أصبحت الإسكندرية مركزًا علميًا وثقافيًا بارزًا.",
        factEn: "Alexandria became a major center of scholarship."
      }
    ]
  },
  {
    id: "maya",
    emoji: "☀️",
    ar: "حضارة المايا",
    en: "Maya Civilization",
    continent: "North America",
    year: "2000 BC",
    color: "#8bc79b",
    searchTerm: "Maya civilization Tikal Palenque archaeological site",
    descriptionAr:
      "استكشف مدن المايا ومعارفهم في الفلك والرياضيات والعمارة.",
    descriptionEn:
      "Explore Maya cities and their achievements in astronomy, mathematics and architecture.",
    chapters: [
      {
        titleAr: "البدايات",
        titleEn: "Early Beginnings",
        periodAr: "الفترة التكوينية",
        periodEn: "Formative Period",
        descriptionAr:
          "تطورت مجتمعات المايا في أمريكا الوسطى وظهرت تجمعات سكانية وزراعية.",
        descriptionEn:
          "Maya communities developed across Mesoamerica.",
        factAr: "كانت الذرة من أهم المحاصيل الزراعية لدى المايا.",
        factEn: "Maize was a major crop."
      },
      {
        titleAr: "العصر الكلاسيكي",
        titleEn: "The Classic Period",
        periodAr: "250–900 م تقريبًا",
        periodEn: "Around 250–900 AD",
        descriptionAr:
          "ازدهرت المدن والعمارة والكتابة والمعرفة الفلكية.",
        descriptionEn:
          "Cities, architecture, writing and astronomical knowledge flourished.",
        factAr: "من المدن المعروفة تيكال وبالينكي.",
        factEn: "Tikal and Palenque were important Maya cities."
      },
      {
        titleAr: "استمرار الحضارة",
        titleEn: "A Continuing Civilization",
        periodAr: "العصور اللاحقة",
        periodEn: "Later Periods",
        descriptionAr:
          "استمرت مجتمعات المايا وثقافاتهم في مناطق مختلفة حتى العصور الحديثة.",
        descriptionEn:
          "Maya communities and cultures continued across many regions.",
        factAr: "لا تزال شعوب المايا وثقافاتهم حاضرة اليوم.",
        factEn: "Maya peoples and cultures remain vibrant today."
      }
    ]
  },
  {
    id: "inca",
    emoji: "⛰️",
    ar: "حضارة الإنكا",
    en: "Inca Civilization",
    continent: "South America",
    year: "1438 AD",
    color: "#d6a66b",
    searchTerm: "Inca Machu Picchu archaeological site",
    descriptionAr:
      "اكتشف إمبراطورية الأنديز ومدن الجبال وشبكات الطرق.",
    descriptionEn:
      "Discover the Andean Empire, mountain cities and road networks.",
    chapters: [
      {
        titleAr: "نشأة الإنكا",
        titleEn: "The Rise of the Inca",
        periodAr: "منطقة كوسكو",
        periodEn: "Cusco Region",
        descriptionAr:
          "نشأت مملكة الإنكا في منطقة الأنديز حول مدينة كوسكو.",
        descriptionEn:
          "The Inca kingdom emerged in the Andes around Cusco.",
        factAr: "كانت كوسكو مركزًا سياسيًا مهمًا للإنكا.",
        factEn: "Cusco was an important political center."
      },
      {
        titleAr: "اتساع الإمبراطورية",
        titleEn: "Imperial Expansion",
        periodAr: "القرن الخامس عشر",
        periodEn: "Fifteenth Century",
        descriptionAr:
          "امتدت سلطة الإنكا على مناطق واسعة من غرب أمريكا الجنوبية.",
        descriptionEn:
          "Inca rule expanded across large parts of western South America.",
        factAr: "أنشأ الإنكا شبكة واسعة من الطرق.",
        factEn: "The Inca built an extensive road network."
      },
      {
        titleAr: "ماتشو بيتشو",
        titleEn: "Machu Picchu",
        periodAr: "العالم الجبلي",
        periodEn: "The Mountain World",
        descriptionAr:
          "تعرف على العمارة الحجرية المميزة للإنكا في جبال الأنديز.",
        descriptionEn:
          "Explore the remarkable stone architecture of the Andes.",
        factAr: "ماتشو بيتشو من أشهر المواقع الأثرية المرتبطة بالإنكا.",
        factEn:
          "Machu Picchu is one of the best-known Inca archaeological sites."
      }
    ]
  },
  {
    id: "china",
    emoji: "🐉",
    ar: "الصين القديمة",
    en: "Ancient China",
    continent: "Asia",
    year: "1600 BC",
    color: "#e58b8b",
    searchTerm: "Ancient China archaeological artifacts terracotta army",
    descriptionAr:
      "تعرف على الأسر الحاكمة والاختراعات والتطور الحضاري الصيني.",
    descriptionEn:
      "Discover Chinese dynasties, inventions and cultural achievements.",
    chapters: [
      {
        titleAr: "أسرة شانغ",
        titleEn: "Shang Dynasty",
        periodAr: "حوالي 1600–1046 ق.م",
        periodEn: "Around 1600–1046 BC",
        descriptionAr:
          "شهدت الصين تطورًا في صناعة البرونز والكتابة في عهد شانغ.",
        descriptionEn:
          "Bronze production and writing developed during the Shang period.",
        factAr: "تُعد نقوش عظام العرافة مصدرًا مهمًا لدراسة هذه الفترة.",
        factEn:
          "Oracle bone inscriptions are an important historical source."
      },
      {
        titleAr: "أسرة تشين",
        titleEn: "Qin Dynasty",
        periodAr: "221 ق.م",
        periodEn: "221 BC",
        descriptionAr:
          "وحّد تشين شي هوانغ أجزاء واسعة من الصين وأسس أول إمبراطورية صينية موحدة.",
        descriptionEn:
          "Qin Shi Huang unified large parts of China.",
        factAr: "ارتبط اسمه بجيش التماثيل الطينية.",
        factEn: "He is associated with the Terracotta Army."
      },
      {
        titleAr: "أسرة هان",
        titleEn: "Han Dynasty",
        periodAr: "206 ق.م – 220 م",
        periodEn: "206 BC – 220 AD",
        descriptionAr:
          "شهدت الصين توسعًا وازدهارًا في التجارة والإدارة والثقافة.",
        descriptionEn:
          "Trade, administration and culture flourished.",
        factAr: "ارتبط طريق الحرير بتبادل السلع والأفكار.",
        factEn:
          "The Silk Road connected regions through trade and exchange."
      }
    ]
  },
  {
    id: "rome",
    emoji: "🦅",
    ar: "روما القديمة",
    en: "Ancient Rome",
    continent: "Europe",
    year: "27 BC",
    color: "#c4a7ed",
    searchTerm: "Ancient Rome Colosseum Roman Forum archaeology",
    descriptionAr:
      "استكشف تاريخ روما من المدينة القديمة إلى الإمبراطورية.",
    descriptionEn:
      "Explore Rome from its early history to the imperial age.",
    chapters: [
      {
        titleAr: "بداية روما",
        titleEn: "Early Rome",
        periodAr: "التأسيس التقليدي: 753 ق.م",
        periodEn: "Traditional Foundation: 753 BC",
        descriptionAr:
          "تطورت روما من مدينة في شبه الجزيرة الإيطالية إلى قوة مهمة.",
        descriptionEn:
          "Rome developed from a city in Italy into an influential power.",
        factAr: "بدأ التاريخ السياسي الروماني التقليدي بفترة ملكية.",
        factEn: "Roman tradition describes an early period of kingship."
      },
      {
        titleAr: "الجمهورية الرومانية",
        titleEn: "The Roman Republic",
        periodAr: "509–27 ق.م",
        periodEn: "509–27 BC",
        descriptionAr:
          "شهدت روما نظامًا جمهوريًا وتوسعات واسعة في البحر المتوسط.",
        descriptionEn:
          "Rome developed republican institutions and expanded across the Mediterranean.",
        factAr: "كان مجلس الشيوخ مؤسسة مؤثرة في الحياة السياسية.",
        factEn: "The Senate was an influential political institution."
      },
      {
        titleAr: "الإمبراطورية الرومانية",
        titleEn: "The Roman Empire",
        periodAr: "من 27 ق.م",
        periodEn: "From 27 BC",
        descriptionAr:
          "بدأ العصر الإمبراطوري مع أغسطس، وامتد النفوذ الروماني عبر مناطق واسعة.",
        descriptionEn:
          "The imperial period began under Augustus.",
        factAr:
          "ترك الرومان آثارًا مهمة في القانون والعمارة والهندسة.",
        factEn:
          "Roman legacies include law, architecture and engineering."
      }
    ]
  },
  {
    id: "oceania",
    emoji: "🌿",
    ar: "حضارات أستراليا الأصلية",
    en: "Indigenous Australian Cultures",
    continent: "Oceania",
    year: "Ancient",
    color: "#86c9b1",
    searchTerm: "Indigenous Australian rock art heritage",
    descriptionAr:
      "تعرف على ثقافات السكان الأصليين وتراثهم الممتد عبر آلاف السنين.",
    descriptionEn:
      "Discover Indigenous Australian cultures and their enduring heritage.",
    chapters: [
      {
        titleAr: "جذور عميقة",
        titleEn: "Deep Roots",
        periodAr: "تاريخ ممتد لآلاف السنين",
        periodEn: "A History Spanning Millennia",
        descriptionAr:
          "تضم أستراليا ثقافات أصلية متنوعة ذات صلات عميقة بالأرض والتقاليد.",
        descriptionEn:
          "Australia has diverse Indigenous cultures with deep connections to land and tradition.",
        factAr:
          "تُعد ثقافات السكان الأصليين من أقدم الثقافات الحية المستمرة.",
        factEn:
          "These are among the world's oldest continuing living cultures."
      },
      {
        titleAr: "الفنون والمعرفة",
        titleEn: "Art and Knowledge",
        periodAr: "تراث متنوع",
        periodEn: "A Diverse Heritage",
        descriptionAr:
          "تطورت أشكال متنوعة من الفن والرواية الشفوية والمعرفة البيئية.",
        descriptionEn:
          "Art, oral traditions and environmental knowledge developed in many communities.",
        factAr: "تختلف اللغات والتقاليد بين مجتمعات السكان الأصليين.",
        factEn:
          "Languages and traditions vary across Indigenous communities."
      },
      {
        titleAr: "الاستمرار والحضور",
        titleEn: "Continuity Today",
        periodAr: "حتى اليوم",
        periodEn: "Living Cultures",
        descriptionAr:
          "تستمر مجتمعات السكان الأصليين في الحفاظ على لغاتها وثقافاتها وتطويرها.",
        descriptionEn:
          "Indigenous communities continue to maintain and develop their cultures and languages.",
        factAr: "هذا التراث جزء حي من المجتمع الأسترالي المعاصر.",
        factEn:
          "This heritage remains part of contemporary Australian society."
      }
    ]
  }
];

export default function TimeMachinePage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [selected, setSelected] = useState("egypt");
  const [journey, setJourney] = useState(false);
  const [stage, setStage] = useState(0);

  const [artifactImage, setArtifactImage] =
    useState<ArtifactImage | null>(null);

  const [artifactLoading, setArtifactLoading] = useState(false);

  const [artifactError, setArtifactError] = useState(false);

  const t = (ar: string, en: string) =>
    isArabic ? ar : en;

  const active =
    civilizations.find((item) => item.id === selected) ??
    civilizations[0];

  const currentChapter = active.chapters[stage] ?? active.chapters[0];

  useEffect(() => {
    document.title = isArabic
      ? "آلة الزمن | DURANT"
      : "Time Machine | DURANT";
  }, [isArabic]);

  // Load a real historical image from Wikimedia Commons.
  useEffect(() => {
    if (!journey || !currentChapter) return;

    const controller = new AbortController();

    async function loadArtifact() {
      setArtifactLoading(true);
      setArtifactError(false);
      setArtifactImage(null);

      try {
        const searchText = [
          active.searchTerm,
          isArabic ? currentChapter.titleAr : currentChapter.titleEn
        ].join(" ");

        const params = new URLSearchParams({
          action: "query",
          generator: "search",
          gsrsearch: searchText,
          gsrnamespace: "6",
          gsrlimit: "10",
          prop: "imageinfo",
          iiprop: "url",
          iiurlwidth: "1400",
          format: "json",
          origin: "*"
        });

        const response = await fetch(
          `https://commons.wikimedia.org/w/api.php?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Wikimedia request failed");
        }

        const data = await response.json();

        const pages = Object.values(
          data.query?.pages ?? {}
        ) as Array<{
          title?: string;
          imageinfo?: Array<{
            thumburl?: string;
            url?: string;
          }>;
        }>;

        const result = pages.find((page) => {
          const image = page.imageinfo?.[0];
          const url = image?.thumburl ?? image?.url;

          return (
            Boolean(url) &&
            /\.(jpg|jpeg|png|webp)(\?|$)/i.test(url ?? "")
          );
        });

        if (result) {
          const imageUrl =
            result.imageinfo?.[0]?.thumburl ??
            result.imageinfo?.[0]?.url;

          if (imageUrl) {
            setArtifactImage({
              url: imageUrl,
              title: result.title ?? "Wikimedia Commons",
              pageUrl:
                "https://commons.wikimedia.org/wiki/" +
                encodeURIComponent(result.title ?? "").replace(
                  /%3A/g,
                  ":"
                )
            });
          } else {
            setArtifactError(true);
          }
        } else {
          setArtifactError(true);
        }
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error("Artifact image loading failed:", error);
          setArtifactError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setArtifactLoading(false);
        }
      }
    }

    loadArtifact();

    return () => controller.abort();
  }, [
    journey,
    active.id,
    active.searchTerm,
    currentChapter,
    isArabic
  ]);

  function beginJourney() {
    setStage(0);
    setArtifactImage(null);
    setJourney(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function closeJourney() {
    setJourney(false);
    setStage(0);
    setArtifactImage(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function changeCivilization(id: string) {
    setSelected(id);
    setStage(0);
  }

  function nextChapter() {
    setStage((value) =>
      Math.min(value + 1, active.chapters.length - 1)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function previousChapter() {
    setStage((value) => Math.max(value - 1, 0));

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  const progress = Math.round(
    ((stage + 1) / active.chapters.length) * 100
  );

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#080f20] text-white"
    >
      <style jsx global>{`
        @keyframes durant-time-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes durant-time-enter {
          from {
            opacity: 0;
            transform: translateY(24px) scale(.98);
            filter: blur(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes durant-time-pulse {
          0%, 100% {
            opacity: .35;
            transform: scale(.96);
          }

          50% {
            opacity: .8;
            transform: scale(1.04);
          }
        }

        @keyframes durant-time-stars {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-35px);
          }
        }

        @keyframes durant-time-glow {
          0%, 100% {
            opacity: .25;
          }

          50% {
            opacity: .65;
          }
        }

        .durant-time-globe {
          animation: durant-time-spin 36s linear infinite;
        }

        .durant-time-enter {
          animation: durant-time-enter .7s ease-out both;
        }

        .durant-time-pulse {
          animation: durant-time-pulse 4s ease-in-out infinite;
        }

        .durant-time-stars {
          animation: durant-time-stars 18s linear infinite alternate;
        }

        .durant-time-glow {
          animation: durant-time-glow 4s ease-in-out infinite;
        }

        .durant-time-card {
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease,
            box-shadow .35s ease;
        }

        .durant-time-card:hover {
          transform: translateY(-5px);
        }

        .durant-time-image {
          transition: transform .7s ease;
        }

        .durant-time-image:hover {
          transform: scale(1.045);
        }

        @media (prefers-reduced-motion: reduce) {
          .durant-time-globe,
          .durant-time-pulse,
          .durant-time-enter,
          .durant-time-stars,
          .durant-time-glow {
            animation: none !important;
          }

          .durant-time-card,
          .durant-time-image {
            transition: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />

        <div className="durant-time-stars absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#9eb8e8_1px,transparent_1px)] [background-size:35px_35px]" />
      </div>

      {/* NAVIGATION */}
      <nav className="relative z-30 flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-10">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 font-black tracking-[.2em]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-xl text-cyan-200">
            D
          </span>

          DURANT
        </Link>

        {journey ? (
          <button
            onClick={closeJourney}
            className="rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-white/70 transition hover:border-red-300/40 hover:text-white"
          >
            {t("إنهاء الرحلة", "END JOURNEY")}
          </button>
        ) : (
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-white/70 transition hover:border-cyan-300/50 hover:text-white"
          >
            {t("العودة للمنصة", "BACK TO DASHBOARD")}
          </Link>
        )}
      </nav>

      {journey ? (
        /* ==================================
           JOURNEY MODE
        ================================== */
        <section
          key={`${selected}-${stage}`}
          className="durant-time-enter relative mx-auto max-w-7xl px-5 py-10 sm:px-10"
        >
          {/* AMBIENT LIGHT */}
          <div
            className="pointer-events-none absolute left-1/2 top-64 h-96 w-96 -translate-x-1/2 rounded-full blur-[120px]"
            style={{
              backgroundColor: active.color,
              opacity: 0.13
            }}
          />

          {/* JOURNEY HEADER */}
          <header className="relative mb-10 text-center">
            <p className="text-[10px] font-black tracking-[.4em] text-cyan-300">
              DURANT TIME MACHINE · {active.continent}
            </p>

            <div className="durant-time-pulse mx-auto my-6 flex h-24 w-24 items-center justify-center rounded-full border border-cyan-200/30 bg-white/[.04] text-6xl shadow-[0_0_80px_rgba(34,211,238,.12)]">
              {active.emoji}
            </div>

            <p className="text-xs font-bold tracking-widest text-cyan-200/70">
              {t("المحطة", "CHAPTER")} {stage + 1} /{" "}
              {active.chapters.length}
            </p>

            <h1 className="mt-4 text-3xl font-black sm:text-5xl">
              {isArabic
                ? currentChapter.titleAr
                : currentChapter.titleEn}
            </h1>

            <p className="mt-3 text-sm font-bold text-cyan-200">
              {isArabic
                ? currentChapter.periodAr
                : currentChapter.periodEn}
            </p>
          </header>

          {/* ==================================
              CINEMATIC GALLERY
          ================================== */}
          <div className="relative mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">

            {/* CINEMATIC RECONSTRUCTION */}
            <article className="group relative min-h-[300px] overflow-hidden rounded-[26px] border border-cyan-200/20 bg-[#101d35] shadow-[0_20px_70px_rgba(0,0,0,.35)] sm:min-h-[390px]">
              <div
                className="absolute inset-0 transition duration-700 group-hover:scale-105"
                style={{
                  background: `
                    radial-gradient(ellipse at 50% 35%, ${active.color}66, transparent 48%),
                    linear-gradient(145deg, #263d5c, #101b32 55%, #080f20)
                  `
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080f20] via-black/10 to-black/10" />

              <div className="durant-time-glow absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.12),transparent_65%)]" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="absolute h-64 w-64 rounded-full blur-3xl opacity-30"
                  style={{ backgroundColor: active.color }}
                />

                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/[.05] text-8xl shadow-[0_0_90px_rgba(34,211,238,.14)] backdrop-blur-sm">
                  {active.emoji}
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex rounded-full border border-cyan-200/30 bg-black/40 px-3 py-1 text-[9px] font-black tracking-widest text-cyan-200">
                  CINEMATIC RECONSTRUCTION
                </span>

                <h2 className="mt-4 text-xl font-black">
                  {isArabic
                    ? currentChapter.titleAr
                    : currentChapter.titleEn}
                </h2>

                <p className="mt-2 text-xs leading-6 text-white/60">
                  {t(
                    "مشهد سينمائي تمهيدي لإعادة تصوير هذه الحقبة. ستُضاف الصورة المولّدة بالذكاء الاصطناعي عند توفرها.",
                    "Cinematic scene placeholder for this historical period. AI-generated reconstruction artwork will be added when available."
                  )}
                </p>
              </div>
            </article>

            {/* REAL ARCHAEOLOGICAL IMAGE */}
            <article className="relative min-h-[300px] overflow-hidden rounded-[26px] border border-white/10 bg-[#101b30] shadow-[0_20px_70px_rgba(0,0,0,.35)] sm:min-h-[390px]">
              {artifactImage ? (
                <>
                  <img
                    src={artifactImage.url}
                    alt={artifactImage.title}
                    loading="lazy"
                    className="durant-time-image absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080f20] via-transparent to-black/10" />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-flex rounded-full border border-emerald-200/30 bg-black/50 px-3 py-1 text-[9px] font-black tracking-widest text-emerald-200">
                      REAL HISTORICAL IMAGE
                    </span>

                    <p className="mt-4 line-clamp-2 text-sm font-black text-white">
                      {artifactImage.title.replace("File:", "")}
                    </p>

                    <a
                      href={artifactImage.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-xs font-bold text-cyan-200 underline underline-offset-4 transition hover:text-white"
                    >
                      {t(
                        "عرض مصدر الصورة",
                        "VIEW IMAGE SOURCE"
                      )}
                    </a>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-7 text-center">
                  <div className="durant-time-pulse flex h-24 w-24 items-center justify-center rounded-full border border-cyan-200/20 bg-cyan-300/[.05] text-5xl">
                    🏛️
                  </div>

                  <p className="mt-6 text-sm font-black text-white/80">
                    {artifactLoading
                      ? t(
                          "نبحث عن صورة أثرية حقيقية...",
                          "Searching for a real historical image..."
                        )
                      : t(
                          "الصورة الأثرية غير متاحة حاليًا",
                          "Historical image unavailable"
                        )}
                  </p>

                  <p className="mt-3 max-w-xs text-xs leading-7 text-white/40">
                    {artifactLoading
                      ? t(
                          "نبحث في أرشيف ويكيميديا كومنز عن صورة مناسبة لهذه الحضارة.",
                          "Searching Wikimedia Commons for an image related to this civilization."
                        )
                      : t(
                          "يمكنك الانتقال إلى المحطة التالية أو إعادة المحاولة لاحقًا.",
                          "You can continue to the next chapter or try again later."
                        )}
                  </p>

                  {artifactError && (
                    <button
                      onClick={() => setStage((value) => value)}
                      className="mt-4 rounded-xl border border-cyan-200/20 px-4 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300/10"
                    >
                      {t("إعادة المحاولة", "TRY AGAIN")}
                    </button>
                  )}
                </div>
              )}
            </article>
          </div>

          {/* HISTORICAL EXPLANATION */}
          <div className="relative mx-auto mt-7 grid max-w-6xl gap-5 lg:grid-cols-[1fr_300px]">
            <article className="rounded-[26px] border border-white/10 bg-white/[.035] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-black tracking-[.3em] text-cyan-300">
                  {t("القصة التاريخية", "HISTORICAL STORY")}
                </span>

                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-[10px] font-bold text-white/50">
                  {isArabic
                    ? currentChapter.periodAr
                    : currentChapter.periodEn}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-black">
                {isArabic
                  ? currentChapter.titleAr
                  : currentChapter.titleEn}
              </h2>

              <p className="mt-5 text-sm leading-9 text-blue-100/75 sm:text-base">
                {isArabic
                  ? currentChapter.descriptionAr
                  : currentChapter.descriptionEn}
              </p>
            </article>

            {/* DID YOU KNOW */}
            <aside className="relative overflow-hidden rounded-[26px] border border-cyan-200/20 bg-gradient-to-br from-[#14294a] to-[#0c172b] p-6">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-20 blur-3xl"
                style={{ backgroundColor: active.color }}
              />

              <div className="relative">
                <span className="text-3xl">💡</span>

                <p className="mt-4 text-xs font-black tracking-widest text-cyan-300">
                  {t("هل تعلم؟", "DID YOU KNOW?")}
                </p>

                <p className="mt-4 text-sm leading-8 text-white/80">
                  {isArabic
                    ? currentChapter.factAr
                    : currentChapter.factEn}
                </p>
              </div>
            </aside>
          </div>

          {/* JOURNEY PROGRESS */}
          <div className="relative mx-auto mt-9 max-w-6xl">
            <div className="mb-3 flex justify-between text-[10px] text-white/40">
              <span>
                {t("تقدم الرحلة", "JOURNEY PROGRESS")}
              </span>

              <span>{progress}%</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* CHAPTER INDICATORS */}
          <div className="relative mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-3">
            {active.chapters.map((chapter, index) => (
              <button
                key={`${active.id}-${index}`}
                onClick={() => setStage(index)}
                aria-label={
                  isArabic
                    ? `الانتقال إلى ${chapter.titleAr}`
                    : `Go to ${chapter.titleEn}`
                }
                aria-current={index === stage ? "step" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === stage
                    ? "w-12 bg-cyan-300"
                    : index < stage
                      ? "w-5 bg-cyan-300/40"
                      : "w-5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* CONTROLS */}
          <div className="relative mx-auto mt-8 flex w-full max-w-6xl items-center justify-between gap-3">
            <button
              disabled={stage === 0}
              onClick={previousChapter}
              className="rounded-xl border border-white/15 px-5 py-3 text-xs font-bold transition hover:border-cyan-300/40 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {t("السابق", "PREVIOUS")}
            </button>

            <span className="hidden text-[10px] font-black tracking-widest text-white/30 sm:block">
              DURANT · LEARN BEYOND TIME
            </span>

            {stage < active.chapters.length - 1 ? (
              <button
                onClick={nextChapter}
                className="rounded-xl bg-cyan-300 px-5 py-3 text-xs font-black text-[#081326] transition hover:-translate-y-1 hover:bg-white"
              >
                {t("المحطة التالية", "NEXT CHAPTER")} →
              </button>
            ) : (
              <button
                onClick={closeJourney}
                className="rounded-xl bg-cyan-300 px-5 py-3 text-xs font-black text-[#081326] transition hover:-translate-y-1 hover:bg-white"
              >
                {t("إنهاء الرحلة", "FINISH JOURNEY")} ✦
              </button>
            )}
          </div>

          <p className="relative mt-12 text-center text-[10px] font-black tracking-[.3em] text-white/20">
            DURANT · LEARN BEYOND TIME
          </p>
        </section>
      ) : (
        /* ==================================
           DESTINATION SELECTION
        ================================== */
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-10">
          <header className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.07] px-4 py-2 text-[10px] font-black tracking-[.3em] text-cyan-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              DURANT · HISTORICAL EXPERIENCE
            </div>

            <h1 className="mt-7 text-4xl font-black sm:text-6xl">
              {t("آلة الزمن", "TIME MACHINE")}

              <span className="mt-3 block bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-2xl text-transparent sm:text-4xl">
                {t(
                  "رحلة إلى أعماق التاريخ",
                  "A JOURNEY THROUGH HISTORY"
                )}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-blue-100/60">
              {t(
                "العالم أمامك.. وكل حضارة تحمل قصة. اختر وجهتك وافتح بوابة الزمن.",
                "The world is before you. Every civilization has a story. Choose your destination and open the time portal."
              )}
            </p>
          </header>

          {/* GLOBE */}
          <section className="relative mx-auto mt-12 flex min-h-[320px] max-w-3xl items-center justify-center">
            <div className="durant-time-pulse absolute h-80 w-80 rounded-full border border-cyan-300/15" />

            <div className="absolute h-64 w-64 rounded-full border border-dashed border-cyan-200/20" />

            <div className="durant-time-globe relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border border-cyan-200/30 bg-gradient-to-br from-[#23527a] via-[#12304e] to-[#071326] shadow-[0_0_90px_rgba(34,211,238,.17)] sm:h-64 sm:w-64">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 30% 35%,#5ba98c 0%,transparent 25%),radial-gradient(ellipse at 65% 55%,#4b9a7d 0%,transparent 25%),radial-gradient(ellipse at 42% 75%,#4a8d75 0%,transparent 17%)"
                }}
              />

              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-black/30 via-transparent to-white/10" />

              <span className="relative text-6xl">🌍</span>
            </div>
          </section>

          {/* CIVILIZATIONS */}
          <section className="mt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-black tracking-[.3em] text-cyan-300">
                  SELECT YOUR DESTINATION
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  {t("اختر الحضارة", "Choose a Civilization")}
                </h2>
              </div>

              <p className="text-xs text-white/40">
                {civilizations.length}{" "}
                {t("حضارات", "CIVILIZATIONS")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {civilizations.map((civilization) => {
                const isActive = selected === civilization.id;

                return (
                  <button
                    key={civilization.id}
                    onClick={() =>
                      changeCivilization(civilization.id)
                    }
                    aria-pressed={isActive}
                    className={`durant-time-card group relative overflow-hidden rounded-2xl border p-5 text-start ${
                      isActive
                        ? "border-cyan-300/60 bg-cyan-300/[.10] shadow-[0_0_30px_rgba(34,211,238,.10)]"
                        : "border-white/10 bg-white/[.035] hover:border-white/25 hover:bg-white/[.07]"
                    }`}
                  >
                    <div
                      className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-10 blur-2xl transition group-hover:opacity-30"
                      style={{
                        backgroundColor: civilization.color
                      }}
                    />

                    <div className="relative flex items-center justify-between">
                      <span className="text-3xl">
                        {civilization.emoji}
                      </span>

                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
                      )}
                    </div>

                    <h3 className="relative mt-5 text-base font-black">
                      {isArabic
                        ? civilization.ar
                        : civilization.en}
                    </h3>

                    <p className="relative mt-2 text-[11px] text-white/45">
                      {civilization.continent}
                    </p>

                    <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-[10px] font-bold text-white/40">
                        DURANT WORLD
                      </span>

                      <span className="text-[10px] font-black text-cyan-200">
                        {civilization.year}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* SELECTED DESTINATION */}
          <section className="relative mt-8 overflow-hidden rounded-[28px] border border-cyan-200/20 bg-gradient-to-br from-[#14294a] to-[#0c172b] p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-10 blur-[70px]"
              style={{
                backgroundColor: active.color
              }}
            />

            <div className="relative flex flex-col items-center gap-7 sm:flex-row">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-white/[.05] text-6xl shadow-2xl">
                {active.emoji}
              </div>

              <div className="min-w-0 flex-1 text-center sm:text-start">
                <p className="text-[10px] font-black tracking-[.3em] text-cyan-300">
                  {active.continent} · {active.year}
                </p>

                <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                  {isArabic ? active.ar : active.en}
                </h3>

                <p className="mt-3 text-sm leading-8 text-blue-100/60">
                  {isArabic
                    ? active.descriptionAr
                    : active.descriptionEn}
                </p>

                <p className="mt-3 text-xs text-cyan-200/70">
                  {active.chapters.length}{" "}
                  {t(
                    "محطات تاريخية",
                    "HISTORICAL CHAPTERS"
                  )}
                </p>
              </div>

              <button
                onClick={beginJourney}
                className="shrink-0 rounded-xl bg-cyan-300 px-8 py-4 text-xs font-black text-[#081326] shadow-lg shadow-cyan-950/30 transition hover:-translate-y-1 hover:bg-white"
              >
                {t("افتح بوابة الزمن", "ENTER TIME PORTAL")}
                <span className="ms-3">✦</span>
              </button>
            </div>
          </section>

          <footer className="mt-16 border-t border-white/10 pt-7 text-center">
            <p className="text-[10px] font-black tracking-[.35em] text-white/30">
              DURANT · LEARN BEYOND TIME
            </p>

            <p className="mt-3 text-xs text-white/35">
              {t(
                "التاريخ ليس مجرد ماضٍ.. بل رحلة تستحق أن تعيشها.",
                "History is not just the past. It is a journey worth experiencing."
              )}
            </p>
          </footer>
        </div>
      )}
    </main>
  );
}

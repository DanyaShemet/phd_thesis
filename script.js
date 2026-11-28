const sections = [
  {
    key: "articles",
    eyebrow: "Категорія 01",
    title: "Статті",
    description:
      "Наукові статті, опубліковані або підготовлені до подання",
    items: [
      {
        title:
          "ПІДГОТОВКА МАЙБУТНІХ УЧИТЕЛІВ ІНФОРМАТИКИ ДО ІНТЕГРАЦІЇ ШТУЧНОГО ІНТЕЛЕКТУ У НАВЧАЛЬНИЙ ПРОЦЕС НА ПРИКЛАДІ ЧАТ-БОТА",
        description:
          "Шемет Д. А. Відкрите освітнє е-середовище сучасного університету. 2025. № 19. С. 255–271.",
        status: "Опубліковано",
        href: "https://openedu.kubg.edu.ua/journal/index.php/openedu/article/view/608",
        extraLinks: [
          {
            label: "DOI: 10.28925/2414-0325.2025.1917",
            href: "https://doi.org/10.28925/2414-0325.2025.1917",
          },
          {
            label: "ResearchGate",
            href: "https://www.researchgate.net/publication/398148587_PREPARING_FUTURE_COMPUTER_SCIENCE_TEACHERS_FOR_THE_INTEGRATION_OF_ARTIFICIAL_INTELLIGENCE_INTO_THE_EDUCATIONAL_PROCESS_THE_CASE_OF_A_CHATBOT?_tp=eyJjb250ZXh0Ijp7InBhZ2UiOiJwcm9maWxlIiwicHJldmlvdXNQYWdlIjpudWxsLCJwb3NpdGlvbiI6InBhZ2VDb250ZW50In19",
          },
        ],
        tags: ["AI в освіті"],
      },
      {
        title:
          "ПОЛІТИКА ВИКОРИСТАННЯ ШТУЧНОГО ІНТЕЛЕКТУ У ПРОЦЕСІ НАПИСАННЯ НАУКОВИХ РОБІТ ДЛЯ СТУДЕНТІВ ТА ОСВІТЯН-НАУКОВЦІВ",
        description:
          "Стаття у виданні Perspectives.",
        status: "Опубліковано",
        href: "https://perspectives.pp.ua/index.php/vno/article/view/31283",
        extraLinks: [
          {
            label: "DOI: 10.52058/2786-6165-2025-10(40)-2410-2424",
            href: "https://doi.org/10.52058/2786-6165-2025-10(40)-2410-2424",
          },
          {
            label: "ResearchGate",
            href: "https://www.researchgate.net/publication/397614878_POLITIKA_VIKORISTANNA_STUCNOGO_INTELEKTU_U_PROCESI_NAPISANNA_NAUKOVIH_ROBIT_DLA_STUDENTIV_TA_OSVITAN-NAUKOVCIV?_tp=eyJjb250ZXh0Ijp7InBhZ2UiOiJwcm9maWxlIiwicHJldmlvdXNQYWdlIjpudWxsLCJwb3NpdGlvbiI6InBhZ2VDb250ZW50In19",
          },
        ],
        tags: ["AI policy"],
      },
      {
        title:
          "ЕВОЛЮЦІЯ ОСВІТНІХ ЦІЛЕЙ НАВЧАННЯ ШКІЛЬНОЇ ІНФОРМАТИКИ В ЕПОХУ ШТУЧНОГО ІНТЕЛЕКТУ",
        description:
          "Стаття у журналі «Проблеми сучасного підручника». Автори: Марія Умрик, Даніїл Шемет. 2026. № 37. С. 106–118.",
        status: "Опубліковано",
        href: "https://ipvid.org.ua/index.php/psp/article/view/917",
        extraLinks: [
          {
            label: "DOI: 10.32405/2411-1309-2026-37-106-118",
            href: "https://doi.org/10.32405/2411-1309-2026-37-106-118",
          },
        ],
        tags: ["AI в освіті"],
      },
      {
        title:
          "Retrieval-Augmented Generation: архітектура, класифікація та застосування в освітньому процесі при підготовці майбутніх вчителів інформатики",
        description:
          "Стаття в роботі.",
        status: "В роботі",
        href: "#",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title:
          "Декларування використання штучного інтелекту в студентських наукових роботах",
        description:
          "Стаття в роботі.",
        status: "В роботі",
        href: "#",
        tags: ["AI policy"],
      },
    ],
  },
  {
    key: "abstracts",
    eyebrow: "Категорія 02",
    title: "Тези",
    description:
      "Матеріали конференцій, тези доповідей та збірники",
    items: [
      {
        title:
          "ІНТЕГРАЦІЯ ШТУЧНОГО ІНТЕЛЕКТУ В ОСВІТНІЙ ПРОЦЕС ПІДГОТОВКИ МАЙБУТНІХ УЧИТЕЛІВ ІНФОРМАТИКИ НА ПРИКЛАДІ НАВЧАЛЬНОГО ЧАТ-БОТА",
        description:
          "Тези у збірнику I-TEACH 2025.",
        status: "Опубліковано",
        href: "https://teachers.karazin.ua/wp-content/uploads/2025/12/Zbirnyk_tez_I-TEACH_2025.pdf",
      },
      {
        title: "RAG підхід: архітектура та застосування в освітньому процесі",
        description:
          "Тези у збірнику 2026. Автори: Шемет Даніїл, Умрик Марія.",
        status: "Опубліковано",
        href: "https://enpuirb.udu.edu.ua/server/api/core/bitstreams/3372ad1e-02fb-4270-8896-495a44b5dce3/content",
      },
    ],
  },
  {
    key: "dissertation",
    eyebrow: "Категорія 03",
    title: "Робота над дисертацією",
    description:
      "Розділи, нотатки, чернетки, матеріали до захисту та супровідні документи.",
    items: [
      {
        title: "Силабус",
        description:
          "Силабус курсу - Проєктування систем RAG для освітніх потреб",
        status: "Документ",
        href: "Силабус.docx",
      },
      {
        title: "Курс «Проєктування систем RAG для освітніх потреб»",
        description:
          "Навчальний курс, релевантний до тематики дисертації та практичної роботи з RAG-системами для освітнього середовища.",
        status: "Навчальні матеріали",
        href: "https://dle.udu.edu.ua/course/view.php?id=1763",
      },
      {
        title: "Danylo Shemet certificate of participation and contribution as a speaker",
        description:
          "Сертифікат участі та внеску як спікера з теми проєктування RAG-систем і Ethical AI. Declaration Form.",
        status: "Сертифікат",
        href: "certificate-rag-ethical-ai-shemet.pdf",
      },
      {
        title: " Сертифікат учасника і спікера на конференції Актуальні проблеми вищої освіти",
        description:
            "Сертифікат участі та внеску як спікера на конференції Актуальні проблеми вищої освіти",
        status: "Сертифікат",
        href: "itest-certificate.pdf",
      },
      {
        title: "Оцінка використання ШІ в науковій роботі",
        description: "Сервіс для декларування студентами використання ШІ в науковій діяльності, який генерує ПДФ декларацію для подальшого використання її при захисті. Сервіс був розроблений як приклад реалізації політики використання ШІ на рівні університету",
        status: "Сервіс",
        href: "https://gen-ai-politics.vercel.app/",
      },
    ],
  },
  {
    key: "literature",
    eyebrow: "Категорія 04",
    title: "Література",
    description:
      "Ключові джерела, бібліографія, книги, статті та огляди, які використовуються в роботі.",
    items: [
      {
        title:
          "Gao Y., Xiong Y., Gao X. et al. Retrieval-Augmented Generation for Large Language Models: A Survey",
        description:
          "arXiv. 2023. Оглядова праця з класифікацією підходів RAG для великих мовних моделей.",
        status: "Література",
        href: "https://arxiv.org/abs/2312.10997",
        tags: ["RAG"],
      },
      {
        title:
          "Lewis P., Perez E., Piktus A. et al. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
        description:
          "Advances in Neural Information Processing Systems. 2020. Vol. 33. P. 9459–9474.",
        status: "Література",
        href: "https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html",
        extraLinks: [
          {
            label: "PDF",
            href: "https://proceedings.neurips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf",
          },
        ],
        tags: ["RAG"],
      },
      {
        title:
          "Міністерство освіти і науки України. Рекомендації щодо відповідального використання штучного інтелекту в закладах вищої освіти",
        description:
          "Нормативно-методичний документ щодо відповідального використання штучного інтелекту у вищій освіті.",
        status: "Література",
        href: "https://mon.gov.ua/static-objects/mon/sites/1/news/2025/04/24/shi-v-zakladakh-vyshchoi-osvity-24-04-2025.pdf",
        tags: ["Нормативні документи"],
      },
      {
        title:
          "О.В. Зайцев, О.В. Борисов, С.О. Румянцев. Застосування Retrieval-Augmented Generation у системах штучного інтелекту",
        description:
          "Публікація про застосування RAG у системах штучного інтелекту в контексті Computer-integrated technologies: education, science, production.",
        status: "Література",
        href: "https://cit.lntu.edu.ua/index.php/cit/article/view/872",
        tags: ["RAG"],
      },
      {
        title: "Miao F., Cukurova M. AI Competency Framework for Teachers",
        description:
          "Paris: UNESCO, 2024. DOI: 10.54675/ZJTE2084. Рамка компетентностей учителів щодо використання штучного інтелекту.",
        status: "Література",
        href: "https://www.unesco.org/en/articles/ai-competency-framework-teachers",
        extraLinks: [
          {
            label: "DOI: 10.54675/ZJTE2084",
            href: "https://doi.org/10.54675/ZJTE2084",
          },
        ],
        tags: ["Політики", "Компетентності & AI"],
      },
      {
        title:
          "Ministerstvo osvity i nauky Ukrainy. Win-win: Ukraina zatverdyla Stratehiiu tsyfrovoho rozvytku, innovatsii i tekhnolohii do 2030 roku",
        description:
          "Матеріал МОН України про стратегію цифрового розвитку, інновацій і технологій до 2030 року.",
        status: "Література",
        href: "https://mon.gov.ua/news/winwin-ukraina-zatverdyla-stratehiiu-tsyfrovoho-rozvytku-innovatsii-do-2030-roku",
        tags: ["Нормативні документи"],
      },
      {
        title:
          "Spirin, O. M., & Oleksiuk, V. P. Dosvid ta perspektyvy vykorystannia tekhnolohii ShI u navchanni maibutnikh uchyteliv informatyky",
        description:
          "Досвід і перспективи використання технологій штучного інтелекту в навчанні майбутніх учителів інформатики.",
        status: "Література",
        href: "https://eprints.zu.edu.ua/38131/1/thesis_Spirin_Oleksiuk.pdf",
        tags: ["Компетентності & AI"],
      },
      {
        title:
          "Umryk, M. A., Morze, N. V., & Smyrnova-Trybulska, Ye. M. Rozvytok kompetentnostei osvitian u haluzi vykorystannia shtuchnoho intelektu v tsyfrovomu suspilstvi",
        description:
          "Дослідження розвитку компетентностей освітян у сфері використання штучного інтелекту в цифровому суспільстві.",
        status: "Література",
        href: "https://doi.org/10.28925/2414-0325.2025.1813",
        tags: ["Компетентності & AI"],
      },
      {
        title: "Council of the European Union. Council Recommendation of 22 May 2018 on Key Competences for Lifelong Learning (2018/C 189/01)",
        description: "Official Journal of the European Union. 2018.",
        status: "Література",
        href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018H0604(01)",
        tags: ["Нормативні документи"],
      },
      {
        title: "Кабінет Міністрів України. Про схвалення Концепції розвитку цифрових компетентностей та затвердження плану заходів з її реалізації",
        description: "Розпорядження від 03.03.2021 № 167-р.",
        status: "Література",
        href: "https://zakon.rada.gov.ua/laws/show/167-2021-%D1%80",
        tags: ["Нормативні документи"],
      },
      {
        title: "European Commission, Joint Research Centre. DigComp 3.0: European Digital Competence Framework – Fifth Edition",
        description: "2025. Європейська рамка цифрової компетентності, п’яте видання.",
        status: "Література",
        href: "https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp/digcomp-30_en",
        tags: ["Цифрові компетентності"],
      },
      {
        title: "Redecker C. European Framework for the Digital Competence of Educators: DigCompEdu",
        description: "Luxembourg: Publications Office of the European Union, 2017.",
        status: "Література",
        href: "https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digcompedu_en",
        tags: ["Цифрові компетентності"],
      },
      {
        title: "UNESCO. UNESCO ICT Competency Framework for Teachers. Version 3",
        description: "Paris: UNESCO, 2018.",
        status: "Література",
        href: "https://www.unesco.org/en/digital-competencies-skills/ict-cft",
        tags: ["Цифрові компетентності"],
      },
      {
        title: "Miao F., Shiohira K., Lao N. AI Competency Framework for Students",
        description: "Paris: UNESCO, 2024.",
        status: "Література",
        href: "https://www.unesco.org/en/articles/ai-competency-framework-students",
        tags: ["Політики", "Компетентності & AI"],
      },
      {
        title: "Міністерство освіти і науки України. Про затвердження професійного стандарту «Вчитель закладу загальної середньої освіти»",
        description: "Наказ від 29.08.2024 № 1225.",
        status: "Література",
        href: "https://mon.gov.ua/npa/pro-zatverdzhennia-profesiinoho-standartu-vchytel-zakladu-zahalnoi-serednoi-osvity",
        tags: ["Нормативні документи"],
      },
      {
        title: "UNESCO. Recommendation on the Ethics of Artificial Intelligence",
        description: "Ухвалено 23 листопада 2021 року.",
        status: "Література",
        href: "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence",
        tags: ["Політики", "Етика та безпека ШІ"],
      },
      {
        title: "Miao F., Holmes W. Guidance for Generative AI in Education and Research",
        description: "Paris: UNESCO, 2023. DOI: 10.54675/EWZM9535.",
        status: "Література",
        href: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research",
        extraLinks: [
          {
            label: "DOI: 10.54675/EWZM9535",
            href: "https://doi.org/10.54675/EWZM9535",
          },
        ],
        tags: ["Політики", "AI в освіті"],
      },
      {
        title: "Верховна Рада України. Про захист персональних даних",
        description: "Закон України від 01.06.2010 № 2297-VI.",
        status: "Література",
        href: "https://zakon.rada.gov.ua/laws/show/2297-17",
        tags: ["Нормативні документи", "Етика та безпека ШІ"],
      },
      {
        title: "Ng D. T. K., Leung J. K. L., Chu S. K. W., Qiao M. S. Conceptualizing AI Literacy: An Exploratory Review",
        description: "Computers and Education: Artificial Intelligence. 2021. Vol. 2. Article 100041. DOI: 10.1016/j.caeai.2021.100041.",
        status: "Література",
        href: "https://doi.org/10.1016/j.caeai.2021.100041",
        tags: ["Компетентності & AI"],
      },
      {
        title: "Sperling K., Stenberg C.-J., McGrath C., Åkerfeldt A., Heintz F., Stenliden L. In Search of Artificial Intelligence (AI) Literacy in Teacher Education: A Scoping Review",
        description: "Computers and Education Open. 2024. Vol. 6. Article 100169. DOI: 10.1016/j.caeo.2024.100169.",
        status: "Література",
        href: "https://doi.org/10.1016/j.caeo.2024.100169",
        tags: ["Компетентності & AI"],
      },
      {
        title: "Celik I. Towards Intelligent-TPACK: An Empirical Study on Teachers’ Professional Knowledge to Ethically Integrate Artificial Intelligence (AI)-Based Tools into Education",
        description: "Computers in Human Behavior. 2023. Vol. 138. Article 107468. DOI: 10.1016/j.chb.2022.107468.",
        status: "Література",
        href: "https://doi.org/10.1016/j.chb.2022.107468",
        tags: ["Компетентності & AI", "Етика та безпека ШІ"],
      },
      {
        title: "Karpukhin V., Oguz B., Min S. et al. Dense Passage Retrieval for Open-Domain Question Answering",
        description: "Proceedings of EMNLP. 2020. P. 6769–6781. DOI: 10.18653/v1/2020.emnlp-main.550.",
        status: "Література",
        href: "https://aclanthology.org/2020.emnlp-main.550/",
        tags: ["RAG", "Інформаційний пошук"],
      },
      {
        title: "Guu K., Lee K., Tung Z., Pasupat P., Chang M. Retrieval Augmented Language Model Pre-Training",
        description: "Proceedings of ICML. 2020. P. 3929–3938.",
        status: "Література",
        href: "https://proceedings.mlr.press/v119/guu20a.html",
        tags: ["RAG"],
      },
      {
        title: "Robertson S., Zaragoza H. The Probabilistic Relevance Framework: BM25 and Beyond",
        description: "Foundations and Trends in Information Retrieval. 2009. Vol. 3, no. 4. P. 333–389. DOI: 10.1561/1500000019.",
        status: "Література",
        href: "https://doi.org/10.1561/1500000019",
        tags: ["Інформаційний пошук"],
      },
      {
        title: "Es S., James J., Espinosa Anke L., Schockaert S. RAGAs: Automated Evaluation of Retrieval Augmented Generation",
        description: "Proceedings of EACL: System Demonstrations. 2024. P. 150–158. DOI: 10.18653/v1/2024.eacl-demo.16.",
        status: "Література",
        href: "https://aclanthology.org/2024.eacl-demo.16/",
        tags: ["RAG", "Оцінювання RAG"],
      },
      {
        title: "Lang G., Gürpinar T. AI-Powered Learning Support: A Study of Retrieval-Augmented Generation (RAG) Chatbot Effectiveness in an Online Course",
        description: "Information Systems Education Journal. 2025. Vol. 23, no. 2. P. 4–13. DOI: 10.62273/ZKLK5988.",
        status: "Література",
        href: "https://isedj.org/2025-23/n2/ISEDJv23n2p4.html",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title: "Edge D., Trinh H., Cheng N. et al. From Local to Global: A Graph RAG Approach to Query-Focused Summarization",
        description: "arXiv. 2024; оновлено 2025.",
        status: "Література",
        href: "https://arxiv.org/abs/2404.16130",
        tags: ["RAG"],
      },
      {
        title: "Asai A., Wu Z., Wang Y., Sil A., Hajishirzi H. Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection",
        description: "International Conference on Learning Representations. 2024.",
        status: "Література",
        href: "https://proceedings.iclr.cc/paper_files/paper/2024/hash/25f7be9694d7b32d5cc670927b8091e1-Abstract-Conference.html",
        tags: ["RAG"],
      },
      {
        title: "Liu N. F., Lin K., Hewitt J. et al. Lost in the Middle: How Language Models Use Long Contexts",
        description: "Transactions of the Association for Computational Linguistics. 2024. Vol. 12. P. 157–173. DOI: 10.1162/tacl_a_00638.",
        status: "Література",
        href: "https://aclanthology.org/2024.tacl-1.9/",
        tags: ["RAG"],
      },
      {
        title: "Singh A., Ehtesham A., Kumar S., Khoei T. T., Vasilakos A. V. Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG",
        description: "arXiv. 2025; оновлено 2026.",
        status: "Література",
        href: "https://arxiv.org/abs/2501.09136",
        tags: ["RAG"],
      },
      {
        title: "Abootorabi M. M., Zobeiri A., Dehghani M. et al. Ask in Any Modality: A Comprehensive Survey on Multimodal Retrieval-Augmented Generation",
        description: "Findings of the Association for Computational Linguistics: ACL 2025. 2025. P. 16776–16809. DOI: 10.18653/v1/2025.findings-acl.861.",
        status: "Література",
        href: "https://aclanthology.org/2025.findings-acl.861/",
        tags: ["RAG"],
      },
      {
        title: "OWASP Foundation. RAG Security Cheat Sheet",
        description: "OWASP Cheat Sheet Series. Без дати публікації на вебсторінці; дата звернення: 17.10.2026.",
        status: "Література",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html",
        tags: ["RAG", "Етика та безпека ШІ"],
      },
      {
        title: "Zou W., Geng R., Wang B., Jia J. PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models",
        description: "34th USENIX Security Symposium. 2025. P. 3827–3844.",
        status: "Література",
        href: "https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag",
        tags: ["RAG", "Етика та безпека ШІ"],
      },
      {
        title: "Nogueira R., Cho K. Passage Re-ranking with BERT",
        description: "arXiv. 2019.",
        status: "Література",
        href: "https://arxiv.org/abs/1901.04085",
        tags: ["Інформаційний пошук"],
      },
      {
        title: "Thakur N., Reimers N., Rücklé A., Srivastava A., Gurevych I. BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
        description: "Proceedings of the NeurIPS Datasets and Benchmarks Track. 2021. Vol. 1.",
        status: "Література",
        href: "https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/65b9eea6e1cc6bb9f0cd2a47751a186f-Abstract-round2.html",
        tags: ["Інформаційний пошук", "Оцінювання RAG"],
      },
      {
        title: "Li Z., Wang Z., Wang W., Hung K., Xie H., Wang F. L. Retrieval-augmented generation for educational application: A systematic survey",
        description: "Computers and Education: Artificial Intelligence. 2025. Vol. 8. Article 100417. DOI: 10.1016/j.caeai.2025.100417.",
        status: "Література",
        href: "https://doi.org/10.1016/j.caeai.2025.100417",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title: "Swacha J., Gracel M. Retrieval-Augmented Generation (RAG) Chatbots for Education: A Survey of Applications",
        description: "Applied Sciences. 2025. Vol. 15, no. 8. Article 4234. DOI: 10.3390/app15084234.",
        status: "Література",
        href: "https://doi.org/10.3390/app15084234",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title: "Slade J. J., Hyk A., Gurung R. A. R. Transforming Learning: Assessing the Efficacy of a Retrieval-Augmented Generation System as a Tutor for Introductory Psychology",
        description: "Proceedings of the Human Factors and Ergonomics Society Annual Meeting. 2024. Vol. 68, no. 1. P. 1827–1830. DOI: 10.1177/10711813241275509.",
        status: "Література",
        href: "https://doi.org/10.1177/10711813241275509",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title: "Németh R., Tátrai A., Szabó M., Zaletnyik P. T., Tamási Á. Exploring the use of retrieval-augmented generation models in higher education: A pilot study on artificial intelligence-based tutoring",
        description: "Social Sciences & Humanities Open. 2025. Vol. 12. Article 101751. DOI: 10.1016/j.ssaho.2025.101751.",
        status: "Література",
        href: "https://doi.org/10.1016/j.ssaho.2025.101751",
        tags: ["RAG", "AI в освіті"],
      },
      {
        title: "Thoeni A., Fryer L. K. AI chatbots in higher education: Comparing expectations to evidence",
        description: "Computers in Human Behavior Reports. 2026. Vol. 22. Article 101061. DOI: 10.1016/j.chbr.2026.101061.",
        status: "Література",
        href: "https://doi.org/10.1016/j.chbr.2026.101061",
        tags: ["AI в освіті"],
      },
      {
        title: "Russell S., Norvig P. Artificial Intelligence: A Modern Approach",
        description: "4th ed. Pearson, 2021.",
        status: "Література",
        href: "https://aima.cs.berkeley.edu/",
        tags: ["Основи ШІ"],
      },
      {
        title: "OECD. Explanatory Memorandum on the Updated OECD Definition of an AI System",
        description: "OECD Artificial Intelligence Papers. 2024. No. 8. DOI: 10.1787/623da898-en.",
        status: "Література",
        href: "https://doi.org/10.1787/623da898-en",
        tags: ["Основи ШІ", "Політики"],
      },
      {
        title: "Holmes W., Tuomi I. State of the Art and Practice in AI in Education",
        description: "European Journal of Education. 2022. Vol. 57, no. 4. P. 542–570. DOI: 10.1111/ejed.12533.",
        status: "Література",
        href: "https://doi.org/10.1111/ejed.12533",
        tags: ["AI в освіті"],
      },
      {
        title: "Zawacki-Richter O., Marín V. I., Bond M., Gouverneur F. Systematic Review of Research on Artificial Intelligence Applications in Higher Education – Where Are the Educators?",
        description: "International Journal of Educational Technology in Higher Education. 2019. Vol. 16. Article 39. DOI: 10.1186/s41239-019-0171-0.",
        status: "Література",
        href: "https://doi.org/10.1186/s41239-019-0171-0",
        tags: ["AI в освіті"],
      },
      {
        title: "Miao F., Holmes W., Huang R., Zhang H. AI and Education: Guidance for Policy-makers",
        description: "Paris: UNESCO, 2021.",
        status: "Література",
        href: "https://www.unesco.org/en/articles/ai-and-education-guidance-policy-makers",
        tags: ["Політики", "AI в освіті"],
      },
      {
        title: "Kasneci E. et al. ChatGPT for Good? On Opportunities and Challenges of Large Language Models for Education",
        description: "Learning and Individual Differences. 2023. Vol. 103. Article 102274. DOI: 10.1016/j.lindif.2023.102274.",
        status: "Література",
        href: "https://doi.org/10.1016/j.lindif.2023.102274",
        tags: ["AI в освіті"],
      },
      {
        title: "Шемет Д. А. Підготовка майбутніх учителів інформатики до інтеграції штучного інтелекту у навчальний процес на прикладі чат-бота",
        description: "Відкрите освітнє е-середовище сучасного університету. 2025. № 19. С. 255–271. DOI: 10.28925/2414-0325.2025.1917.",
        status: "Література",
        href: "https://doi.org/10.28925/2414-0325.2025.1917",
        tags: ["AI в освіті", "Компетентності & AI"],
      },
      {
        title: "Спірін О. М. Цифрова трансформація освіти: штучний інтелект у сучасному освітньому просторі",
        description: "Вісник НАПН України. 2025. Т. 7, № 2. DOI: 10.37472/v.naes.2025.7221.",
        status: "Література",
        href: "https://doi.org/10.37472/v.naes.2025.7221",
        tags: ["AI в освіті"],
      },
      {
        title: "Морзе Н. В., Бойко М. А., Струтинська О. В., Смирнова-Трибульська Є. М. Якою має бути цифрова компетентність вчителів у галузі використання штучного інтелекту?",
        description: "Відкрите освітнє е-середовище сучасного університету. 2024. № 16. С. 76–91. DOI: 10.28925/2414-0325.2024.166.",
        status: "Література",
        href: "https://doi.org/10.28925/2414-0325.2024.166",
        tags: ["Компетентності & AI", "Цифрові компетентності"],
      },
      {
        title: "Овчарук О. В., Гриценчук О. О., Кравчина О. Є. Використання генеративного штучного інтелекту вчителями для вдосконалення педагогічних практик: світовий та український досвід",
        description: "Імідж сучасного педагога. 2025. № 6 (225). С. 5–10. DOI: 10.33272/2522-9729-2025-6(225)-5-10.",
        status: "Література",
        href: "https://doi.org/10.33272/2522-9729-2025-6(225)-5-10",
        tags: ["AI в освіті", "Компетентності & AI"],
      },
      {
        title: "Морзе Н. В., Умрик М. А., Струтинська О. В. Трансформація методологічної підготовки майбутніх учителів інформатики у процесі впровадження STEAM освіти в епоху штучного інтелекту",
        description: "Міждисциплінарні дослідження складних систем. 2025. № 26. DOI: 10.31392/iscs.2025.26.005.",
        status: "Література",
        href: "https://doi.org/10.31392/iscs.2025.26.005",
        tags: ["AI в освіті", "Компетентності & AI"],
      },
      {
        title: "Клочко О. В. Розвиток критичного мислення майбутніх учителів інформатики та математики з використанням засобів штучного інтелекту",
        description: "Сучасні інформаційні технології та інноваційні методики навчання в підготовці фахівців. 2024. № 72. С. 14–26. DOI: 10.31652/2412-1142-2024-72-14-26.",
        status: "Література",
        href: "https://doi.org/10.31652/2412-1142-2024-72-14-26",
        tags: ["AI в освіті", "Критичне мислення"],
      },
      {
        title: "Овдійчук В. А. Розвиток критичного мислення майбутніх учителів інформатики у процесі фахової підготовки",
        description: "Дисертація доктора філософії. 2024.",
        status: "Література",
        href: "https://www.uacademic.info/ua/document/0824U002366",
        tags: ["Критичне мислення"],
      },
      {
        title: "Оніщенко Д. Інструменти штучного інтелекту в навчанні програмування майбутніх учителів інформатики: критерії добору та дидактична систематизація",
        description: "Відкрите освітнє е-середовище сучасного університету. 2026. № 20. С. 112–126. DOI: 10.28925/2414-0325.2026.209.",
        status: "Література",
        href: "https://doi.org/10.28925/2414-0325.2026.209",
        tags: ["AI в освіті", "Компетентності & AI"],
      },
    ],
  },
];

const sectionsRoot = document.querySelector("#sections");
const sectionFiltersRoot = document.querySelector("#section-filters");
const sectionTemplate = document.querySelector("#section-template");
const itemTemplate = document.querySelector("#item-template");
const state = {
  activeSection: "all",
  activeLiteratureTag: "all",
};

function createChip(label, isActive, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter-chip${isActive ? " is-active" : ""}`;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderSectionFilters() {
  sectionFiltersRoot.innerHTML = "";
  sectionFiltersRoot.appendChild(
    createChip("Усе", state.activeSection === "all", () => {
      state.activeSection = "all";
      renderSectionFilters();
      renderSections();
    }),
  );

  for (const section of sections) {
    sectionFiltersRoot.appendChild(
      createChip(section.title, state.activeSection === section.key, () => {
        state.activeSection = section.key;
        renderSectionFilters();
        renderSections();
      }),
    );
  }
}

function renderItem(item, itemsRoot) {
  const itemNode = itemTemplate.content.cloneNode(true);
  itemNode.querySelector(".entry__title").textContent = item.title;
  itemNode.querySelector(".entry__description").textContent = item.description;

  const statusNode = itemNode.querySelector(".entry__status");
  statusNode.textContent = item.status;
  if (item.status === "В роботі") {
    statusNode.classList.add("entry__status--draft");
  }

  const linkNode = itemNode.querySelector(".entry__link");
  if (item.href && item.href !== "#") {
    linkNode.href = item.href;
  } else {
    linkNode.remove();
  }

  const metaLinksRoot = itemNode.querySelector(".entry__meta-links");
  for (const extraLink of item.extraLinks ?? []) {
    const extraLinkNode = document.createElement("a");
    extraLinkNode.className = "entry__link";
    extraLinkNode.href = extraLink.href;
    extraLinkNode.target = "_blank";
    extraLinkNode.rel = "noreferrer noopener";
    extraLinkNode.textContent = extraLink.label;
    metaLinksRoot.appendChild(extraLinkNode);
  }

  itemsRoot.appendChild(itemNode);
}

function renderLiteratureFilters(section, sectionElement) {
  const tags = [...new Set(section.items.flatMap((item) => item.tags ?? []))].sort(
    (a, b) => a.localeCompare(b, "uk"),
  );
  const filtersNode = document.createElement("div");
  filtersNode.className = "category__filters";
  filtersNode.appendChild(
    createChip("Усі теги", state.activeLiteratureTag === "all", () => {
      state.activeLiteratureTag = "all";
      renderSections();
    }),
  );

  for (const tag of tags) {
    filtersNode.appendChild(
      createChip(tag, state.activeLiteratureTag === tag, () => {
        state.activeLiteratureTag = tag;
        renderSections();
      }),
    );
  }

  sectionElement.insertBefore(
    filtersNode,
    sectionElement.querySelector(".category__items"),
  );
}

function renderSections() {
  sectionsRoot.innerHTML = "";
  const visibleSections =
    state.activeSection === "all"
      ? sections
      : sections.filter((section) => section.key === state.activeSection);

  for (const section of visibleSections) {
    const sectionNode = sectionTemplate.content.cloneNode(true);
    const sectionElement = sectionNode.querySelector(".category");
    sectionNode.querySelector(".category__eyebrow").textContent = section.eyebrow;
    sectionNode.querySelector(".category__title").textContent = section.title;
    sectionNode.querySelector(".category__description").textContent =
      section.description;

    let items = section.items;
    if (section.key === "literature") {
      renderLiteratureFilters(section, sectionElement);
      items =
        state.activeLiteratureTag === "all"
          ? section.items
          : section.items.filter((item) =>
              (item.tags ?? []).includes(state.activeLiteratureTag),
            );
    }

    sectionNode.querySelector(".category__count").textContent =
      `Записів: ${items.length}`;

    const itemsRoot = sectionNode.querySelector(".category__items");
    for (const item of items) {
      renderItem(item, itemsRoot);
    }

    sectionsRoot.appendChild(sectionNode);
  }
}

renderSectionFilters();
renderSections();

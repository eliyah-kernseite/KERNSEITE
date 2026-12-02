import type { FaqItem } from './faq';
import type { ServiceKey } from './services';

/**
 * Regionale Landingpages (Footer-verlinkt).
 *
 * Standortwahrheit wie in `site.ts`: Der Sitz liegt in Erlabrunn bei Würzburg.
 * Würzburg und Schweinfurt sind bediente Orte, nicht Sitz. Jede Seite hat
 * eigenständigen Inhalt; keine Ortsnamen-Klone für weitere Städte. Umliegende
 * Orte werden im Text genannt statt mit eigenen Seiten.
 */
export interface Region {
  readonly slug: string;
  readonly href: string;
  /** Kurzname für Breadcrumb und Footer. */
  readonly label: string;
  readonly seoTitle: string;
  /** Beschreibung für Suchergebnisse, 140–160 Zeichen. */
  readonly metaDescription: string;
  readonly h1: string;
  readonly lead: string;
  /** Foto nur, wenn tatsächlich ein passendes Motiv vorliegt. */
  readonly photo?: 'standort-wuerzburg';
  readonly ctaLabel: string;
  /** Text im Abschluss-Banner, je Region eigenständig. */
  readonly ctaText: string;
  readonly focusTitle: string;
  readonly focus: readonly { readonly title: string; readonly body: string }[];
  readonly areaTitle: string;
  readonly areaText: string;
  readonly relatedServices: readonly ServiceKey[];
  /** Kurztexte der passenden Leistungen, je Region eigenständig. */
  readonly relatedTeasers: Readonly<Partial<Record<ServiceKey, string>>>;
  /** Text zur passenden Referenz, falls vorhanden. */
  readonly referenceText?: string;
  readonly faqs: readonly FaqItem[];
  /** Kleine Keyword-Zeile über der H1 (optional). */
  readonly eyebrow?: string;
  /** Ausführlicher Textabschnitt (optional). */
  readonly deepTitle?: string;
  readonly deepText?: readonly string[];
  /** Verlinkte Branchen mit eigenem Kurztext je Region (optional). */
  readonly industriesTitle?: string;
  readonly industryTeasers?: Readonly<Record<string, string>>;
  /** Ablauf in Schritten (optional, ohne Nummerierung). */
  readonly stepsTitle?: string;
  readonly steps?: readonly { readonly title: string; readonly body: string }[];
  /** Abschnitt zu Kosten (optional). */
  readonly costTitle?: string;
  readonly costText?: string;
}

export const regions: readonly Region[] = [
  {
    slug: 'webdesign-wuerzburg',
    href: '/webdesign-wuerzburg/',
    label: 'Webdesign Würzburg',
    seoTitle: 'Webdesign Würzburg: Homepage erstellen lassen',
    metaDescription:
      'Webdesign in Würzburg: Homepage erstellen lassen beim Webdesigner aus Erlabrunn. Individuelle Websites ab 1.499 €, SEO und Google-Profil, persönlich betreut.',
    eyebrow: 'Webdesigner und Webagentur in Würzburg',
    h1: 'Webdesign und Werbeagentur für Würzburg.',
    lead: 'KERNSEITE sitzt in Erlabrunn, direkt vor den Toren Würzburgs. Wir entwickeln Websites für Unternehmen aus der Region und kümmern uns darum, dass Kunden aus der Umgebung dich finden.',
    photo: 'standort-wuerzburg',
    ctaLabel: 'Dein Projekt besprechen',
    ctaText:
      'Ein erstes Gespräch ist unverbindlich. Gern bei einem Kaffee vor Ort oder ganz einfach am Telefon.',
    focusTitle: 'Was du von uns bekommst',
    focus: [
      {
        title: 'Direkt beim Inhaber',
        body: 'Du sprichst direkt mit Eliyah Korb. Termine vor Ort sind nach Absprache gern möglich, vieles klären wir auch schnell per Telefon oder Video.',
      },
      {
        title: 'Websites, die zu dir passen',
        body: 'Eine Vorlage, bei der nur das Logo getauscht wird, bekommst du bei uns nicht. Struktur, Texte und Gestaltung entstehen für dein Unternehmen und für die Fragen, die deine Kunden wirklich stellen.',
      },
      {
        title: 'Gefunden werden in der Region',
        body: 'Saubere Technik, klare Inhalte und ein gepflegtes Google-Unternehmensprofil helfen, dass dich Menschen aus der Region bei der Suche finden.',
      },
      {
        title: 'Website und mehr, abgestimmt',
        body: 'Website, SEO, Google-Profil und auf Wunsch Video und Social Media. Als kleine Digitalagentur stimmen wir das alles aufeinander ab. Einzelne Bausteine ohne Zusammenhang verkaufen wir nicht.',
      },
    ],
    areaTitle: 'Für Unternehmen aus der ganzen Region',
    areaText:
      'Wir betreuen Unternehmen in allen Stadtteilen, von der Zellerau bis Versbach und von Heidingsfeld bis Lengfeld, und im ganzen Umland: in Erlabrunn, Zellingen, Veitshöchheim, Höchberg, Ochsenfurt, Kitzingen, Karlstadt, Marktheidenfeld und Schweinfurt. Ob Handwerksbetrieb, Praxis, Gastronomie oder Dienstleister: Wir kennen die Region und wissen, wie Kunden hier suchen. Und weil sich vieles digital abstimmen lässt, begleiten wir Projekte genauso gern in ganz Deutschland.',
    deepTitle: 'Webdesign, das Anfragen bringt',
    deepText: [
      'Für die meisten Betriebe in der Region ist die Website der erste Eindruck. Bevor jemand anruft, will er wissen, wer du bist, was du anbietest und ob du in seiner Nähe arbeitest. Sind diese Fragen in wenigen Sekunden beantwortet, kommt die Anfrage. Wenn nicht, klickt er zum nächsten Anbieter.',
      'Darum beginnt jedes Projekt bei KERNSEITE mit deinen Kunden: Wonach suchen sie bei Google, welche Fragen stellen sie am Telefon, und was hält sie bisher davon ab, sich zu melden? Daraus entsteht zuerst die Struktur deiner Website, danach kommen die Texte und am Ende die Gestaltung.',
      'Technisch bauen wir schlanke, schnelle Websites ohne Baukasten und ohne unnötige Plugins. Das hilft bei Google, weil Ladezeit und eine saubere Struktur in die Bewertung einfließen. Und es hilft deinen Besuchern, die unterwegs auf dem Handy nicht warten wollen.',
    ],
    industriesTitle: 'Webdesign für Branchen aus der Region',
    industryTeasers: {
      handwerk:
        'Für Handwerksbetriebe aus der Stadt und dem Landkreis: Leistungen, Einsatzgebiet und Kontaktwege, die auf dem Handy funktionieren.',
      zahnarztpraxen:
        'Praxis-Websites, die Patienten Sicherheit geben und den Weg zum Termin kurz halten.',
      'gastronomie-hotels':
        'Für Restaurants, Weinstuben und Hotels in der Stadt und im Umland, mit Speisekarte, Zimmern und Reservierung.',
      'lokale-dienstleister':
        'Für Dienstleister aus der Region, die zeigen wollen, wer hinter dem Angebot steht.',
      'b2b-mittelstand':
        'Für mittelständische Unternehmen in Mainfranken, deren Leistungen erklärt werden wollen.',
    },
    stepsTitle: 'So läuft dein Projekt mit uns',
    steps: [
      {
        title: 'Kennenlernen vor Ort oder am Telefon',
        body: 'Wir treffen uns bei dir im Betrieb, in der Stadt oder sprechen am Telefon. Du erzählst, was du vorhast, und wir fragen nach, bis das Ziel klar ist.',
      },
      {
        title: 'Angebot mit festem Preis',
        body: 'Danach bekommst du ein schriftliches Angebot mit klarem Umfang. Eine Abrechnung nach Stunden ins Blaue gibt es bei uns nicht.',
      },
      {
        title: 'Entwurf und Texte',
        body: 'Du siehst früh, wie deine Website aussehen wird, und gibst Texte und Gestaltung frei, bevor wir alles umsetzen.',
      },
      {
        title: 'Livegang und Betreuung',
        body: 'Wir schalten die Website live, reichen sie bei Google ein und bleiben auf Wunsch dein Ansprechpartner für Pflege und Änderungen.',
      },
    ],
    costTitle: 'Was kostet eine Homepage bei uns?',
    costText:
      'Eine individuelle Website von KERNSEITE kostet meist zwischen 1.499 und 5.500 Euro netto. Kleinere Betriebe mit wenigen Seiten liegen am unteren Ende, Websites mit vielen Leistungsseiten oder einem Karrierebereich weiter oben. Domain und Hosting kommen separat dazu, die laufende Pflege gibt es ab 50 Euro im Monat. Den genauen Preis legen wir nach dem Kennenlernen schriftlich fest.',
    relatedServices: ['websites', 'seo-geo', 'google'],
    referenceText:
      'Ein Projekt aus der Nachbarschaft: Für Kaya Döner in Himmelstadt führt die Website schnell zu Speisekarte, Angeboten, Anruf und Anfahrt.',
    relatedTeasers: {
      websites:
        'Individuell gestaltete Websites für Betriebe aus der Region, vom ersten Konzept bis zum Start persönlich begleitet.',
      'seo-geo':
        'Damit dich Kunden aus der Stadt und dem Umland finden: saubere Technik, klare Inhalte und Texte, die auch KI-Antwortsysteme verstehen.',
      google:
        'Ein gepflegtes Unternehmensprofil sorgt dafür, dass dein Betrieb bei lokalen Suchanfragen und in Google Maps richtig erscheint.',
    },
    faqs: [
      {
        question: 'Bist du eine Werbeagentur oder ein Webdesigner?',
        answer:
          'Beides passt. Unser Schwerpunkt sind individuelle Websites. Dazu kommen Suchmaschinenoptimierung, das Google-Unternehmensprofil, Branding, Werbeanzeigen, Foto und Video sowie Social Media. Du hast dabei immer einen festen Ansprechpartner.',
      },
      {
        question: 'Können wir uns in Würzburg persönlich treffen?',
        answer:
          'Ja. Unser Sitz ist in Erlabrunn, ganz in der Nähe. Ein Treffen in der Stadt oder bei dir im Betrieb ist nach Absprache gern möglich. Viele Abstimmungen laufen trotzdem bequem per Telefon, Video und gemeinsamer Vorschau.',
      },
      {
        question: 'Was kostet eine Website bei KERNSEITE?',
        answer:
          'Die meisten Unternehmenswebsites liegen zwischen 1.499 und 5.500 Euro netto. Der genaue Preis hängt von Umfang, Seitenanzahl und Funktionen ab. Nach dem ersten Gespräch bekommst du ein klares Angebot.',
      },
      {
        question: 'Für welche Branchen arbeitet ihr in der Region?',
        answer:
          'Für Handwerksbetriebe, Praxen, Gastronomie, Hotels, lokale Dienstleister und mittelständische Unternehmen. Ein Beispiel aus dem Umland ist die Website von Kaya Döner in Himmelstadt. Jede Website entsteht individuell für das jeweilige Unternehmen.',
      },
      {
        question: 'Warum eine Webagentur aus der Region?',
        answer:
          'Weil du deinen Ansprechpartner persönlich treffen kannst und er die Region kennt. Wer weiß, dass Kunden aus Veitshöchheim, Höchberg oder Kitzingen anders suchen als in der Innenstadt, schreibt bessere Texte für die lokale Suche. Und wenn mal etwas dringend ist, ist der Weg kurz.',
      },
      {
        question: 'Wie lange dauert es, eine Homepage erstellen zu lassen?',
        answer:
          'Für eine typische Unternehmenswebsite rechnen wir ab dem Kennenlernen mit einigen Wochen. Die meiste Zeit hängt an Texten, Fotos und Freigaben. Wenn du zügig Rückmeldung gibst, ist deine Website entsprechend früher online.',
      },
      {
        question: 'Wird meine neue Website bei Google in der Region gefunden?',
        answer:
          'Wir legen die Grundlage dafür: schnelle Technik, eigene Seiten für deine Leistungen und Orte, passende Titel und Beschreibungen und ein abgestimmtes Google-Unternehmensprofil. Wie weit oben du landest, hängt auch von der Konkurrenz und deinen Bewertungen ab. Einen bestimmten Platz kann seriös niemand versprechen, wir zeigen dir aber offen, woran wir arbeiten.',
      },
      {
        question: 'Übernehmt ihr Inhalte meiner alten Website?',
        answer:
          'Ja. Wir schauen uns deine bisherige Website an, übernehmen Inhalte, die noch passen, und leiten alte Adressen sauber auf die neuen Seiten weiter. So geht bei Google nichts verloren, was du dir dort schon aufgebaut hast.',
      },
    ],
  },
  {
    slug: 'webdesign-schweinfurt',
    href: '/webdesign-schweinfurt/',
    label: 'Webdesign Schweinfurt',
    seoTitle: 'Webdesign & Werbeagentur Schweinfurt',
    metaDescription:
      'Websites für Unternehmen in Schweinfurt und Umgebung: individuelles Webdesign, SEO und Google-Profil. Persönlich betreut aus dem Raum Würzburg.',
    h1: 'Webdesign für Unternehmen in Schweinfurt.',
    lead: 'Schweinfurt ist eine starke Industrie- und Handwerksstadt. Wir helfen Betrieben aus der Region, das auch online zu zeigen, mit einer Website, die Kunden und Bewerber überzeugt.',
    ctaLabel: 'Projekt in Schweinfurt besprechen',
    ctaText:
      'Erzähl kurz, was dein Betrieb macht und wen du erreichen willst. Den Rest klären wir im persönlichen Gespräch.',
    focusTitle: 'Worauf es in Schweinfurt ankommt',
    focus: [
      {
        title: 'Mittelstand verständlich zeigen',
        body: 'Viele Schweinfurter Unternehmen arbeiten für andere Firmen. Wir beschreiben erklärungsbedürftige Leistungen so klar, dass Einkäufer und Entscheider schnell verstehen, was du kannst.',
      },
      {
        title: 'Fachkräfte gewinnen',
        body: 'Gute Leute suchen online nach Arbeitgebern. Eine Karriereseite mit echten Einblicken und einem einfachen Bewerbungsweg macht deinen Betrieb für sie sichtbar.',
      },
      {
        title: 'Lokal gefunden werden',
        body: 'Ein vollständiges Google-Unternehmensprofil und eine klar aufgebaute Website sorgen dafür, dass dich Kunden aus Schweinfurt und dem Landkreis leichter finden.',
      },
      {
        title: 'Kurze Wege, fester Ansprechpartner',
        body: 'Du arbeitest direkt mit Eliyah Korb zusammen. Termine in Schweinfurt sind nach Absprache möglich, alles Weitere stimmen wir unkompliziert per Telefon und Video ab.',
      },
    ],
    areaTitle: 'Schweinfurt und Umgebung',
    areaText:
      'Wir betreuen Unternehmen in Schweinfurt, Gochsheim, Schwebheim, Werneck, Niederwerrn, Bergrheinfeld und im ganzen Landkreis. Unser Sitz liegt in Erlabrunn bei Würzburg, also mitten in Unterfranken. So verbinden wir persönliche Nähe mit der Erfahrung aus Projekten in der ganzen Region.',
    relatedServices: ['websites', 'google', 'video'],
    relatedTeasers: {
      websites:
        'Eine Website für dein Unternehmen in Schweinfurt, individuell geplant und mit klaren Wegen zu Leistungen und Kontakt.',
      google:
        'Ein vollständiges Google-Profil hilft, dass Kunden aus Schweinfurt und dem Landkreis deinen Betrieb in der lokalen Suche finden.',
      video:
        'Fotos und Filme aus deinem Betrieb zeigen echte Einblicke und machen deinen Auftritt glaubwürdiger als jedes Stockfoto.',
    },
    faqs: [
      {
        question: 'Betreut ihr auch Unternehmen in Schweinfurt?',
        answer:
          'Ja. Wir arbeiten für Unternehmen in Schweinfurt und dem Landkreis. Persönliche Termine sind nach Absprache möglich. Den Großteil stimmen wir per Telefon, Video und gemeinsamer Website-Vorschau ab.',
      },
      {
        question: 'Eignet sich KERNSEITE auch für Industrie und B2B?',
        answer:
          'Ja. Gerade erklärungsbedürftige Leistungen profitieren von einer klaren Website. Wir ordnen dein Angebot so, dass Geschäftskunden schnell finden, was sie suchen, und der Weg zur Anfrage kurz bleibt.',
      },
      {
        question: 'Wie lange dauert ein Website-Projekt?',
        answer:
          'Meist einige Wochen, je nach Umfang und wie schnell Inhalte und Freigaben vorliegen. Den Zeitplan legen wir gemeinsam zu Beginn fest.',
      },
      {
        question: 'Bietet KERNSEITE in Schweinfurt auch Leistungen einer Werbeagentur?',
        answer:
          'Ja. Neben Webdesign gehören Branding, Foto und Video, Social Media und Werbeanzeigen zum Angebot. Für Schweinfurter Betriebe bedeutet das: ein Ansprechpartner für den gesamten Auftritt, von der Website bis zur Anzeige in den sozialen Netzwerken.',
      },
      {
        question: 'Was kostet eine Website für ein Unternehmen aus Schweinfurt?',
        answer:
          'Es gelten dieselben Preise wie überall: Der Orientierungsrahmen liegt meist bei 1.499 bis 5.500 Euro netto, abhängig von Umfang und Funktionen. Termine vor Ort in Schweinfurt sprechen wir vorher gemeinsam ab.',
      },
      {
        question: 'Kann KERNSEITE auch eine Karriereseite für meinen Betrieb erstellen?',
        answer:
          'Ja. Gerade in Schweinfurt suchen viele Betriebe Fachkräfte. Eine Karriereseite mit echten Einblicken, klaren Angaben zu offenen Stellen und einem einfachen Bewerbungsweg kann Teil deiner Website sein oder als eigener Bereich entstehen.',
      },
    ],
  },
];

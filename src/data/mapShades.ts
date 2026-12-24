// Shade codes with an indicative screen colour, sampled from the printed MAP
// shade cards. The colour is a guide for shortlisting only; the physical card
// or a sample board decides. Finishes without an entry have no digital card yet.

export interface ShadeGroup {
  label: string;
  shades: [code: string, hex: string][];
}

export const mapShades: Record<string, ShadeGroup[]> = {
  "cimento": [
    {
      label: "",
      shades: [
        ["AMD-16", "#C3C4C7"], ["AMD-26", "#D5D7D3"], ["AMD-27", "#D3D5D4"], ["AMD-28", "#CCCDCA"],
        ["AMD-29", "#C6C7C2"], ["AMD-30", "#C0BFBD"], ["AMD-31", "#C1B8AF"], ["AMD-32", "#D1D3D2"],
        ["AMD-33", "#C5CDCE"], ["AMD-34", "#D4D6D1"], ["AMD-35", "#C7CCBA"], ["AMD-37", "#F4E9BC"],
        ["AMD-38", "#DBC4A0"], ["AMD-39", "#D5D8CD"], ["AMD-40", "#F7F9EF"], ["AMD-41", "#D6D6CD"],
        ["AMD-42", "#DCD3BF"], ["AMD-43", "#DEBBA0"], ["AMD-44", "#D8D4A7"], ["AMD-45", "#D6D783"],
        ["AMD-46", "#DBA908"], ["AMD-47", "#E5947E"], ["AMD-48", "#56C7C4"], ["AMD-49", "#69B4E7"],
        ["AMD-50", "#988D87"], ["AMD-51", "#D6CCC2"], ["AMD-52", "#E4CFBB"],
      ],
    },
  ],
  "earthcrete": [
    {
      label: "",
      shades: [
        ["ERTH 01", "#CDCDC6"], ["ERTH 02", "#CDCFCC"], ["ERTH 03", "#CDCEC1"], ["ERTH 04", "#C4C4C1"],
        ["ERTH 05", "#C1C2B8"], ["ERTH 06", "#B6BABC"], ["ERTH 07", "#B2B2AB"], ["ERTH 08", "#747474"],
        ["ERTH 09", "#B3B2AE"], ["ERTH 10", "#B0A89A"], ["ERTH 11", "#A1A29D"], ["ERTH 12", "#806D56"],
        ["ERTH 17", "#D4D5C6"], ["ERTH 18", "#B9B5A2"], ["ERTH 19", "#DCDACE"], ["ERTH 20", "#A3A396"],
        ["ERTH 21", "#D9D5C8"], ["ERTH 22", "#A5A699"], ["ERTH 23", "#C9C4B0"], ["ERTH 24", "#BAA66A"],
        ["ERTH 25", "#958673"], ["ERTH 26", "#9B999E"], ["ERTH 27", "#7F6A51"], ["ERTH 28", "#181C1F"],
        ["ERTH 33", "#A5B2AB"], ["ERTH 34", "#DADCC7"], ["ERTH 35", "#8C9893"], ["ERTH 36", "#B6B9A0"],
        ["ERTH 37", "#5F6E7B"], ["ERTH 38", "#ACB589"], ["ERTH 39", "#556163"], ["ERTH 40", "#585A4A"],
        ["ERTH 41", "#D7CFCB"], ["ERTH 42", "#A06150"], ["ERTH 43", "#D4CCC2"], ["ERTH 44", "#915242"],
      ],
    },
  ],
  "limewash": [
    {
      label: "",
      shades: [
        ["ARLW 01", "#D9D2C7"], ["ARLW 02", "#E8E4D8"], ["ARLW 03", "#F2EFDC"], ["ARLW 04", "#D9D3C5"],
        ["ARLW 05", "#C4C4C4"], ["ARLW 06", "#A3A4A6"], ["ARLW 07", "#72777B"], ["ARLW 08", "#EBF3EC"],
        ["ARLW 09", "#D7DDE2"], ["ARLW 10", "#8596A6"], ["ARLW 11", "#DCCEC5"], ["ARLW 12", "#B59A8B"],
        ["ARLW 13", "#8D7971"], ["ARLW 14", "#C9C3B4"], ["ARLW 15", "#C8D2B8"], ["ARLW 16", "#A1A29B"],
        ["ARLW 17", "#F2EDC3"], ["ARLW 18", "#E1D2A5"], ["ARLW 19", "#E1D9B5"], ["ARLW 20", "#BCAC93"],
        ["ARLW 21", "#CFBEA4"], ["ARLW 22", "#BFAE9C"], ["ARLW 23", "#E2C6A5"], ["ARLW 24", "#CEA98D"],
      ],
    },
  ],
  "aar-coat": [
    {
      label: "LC-13, smooth",
      shades: [
        ["LC13-01", "#D4D3CE"], ["LC13-02", "#D9D0C9"], ["LC13-03", "#C8C8C6"], ["LC13-04", "#BDBDB9"],
        ["LC13-05", "#C8C4BC"], ["LC13-06", "#B9B3AC"], ["LC13-07", "#C1C0BE"], ["LC13-08", "#D2C9B8"],
        ["LC13-09", "#C6BBA7"], ["LC13-10", "#C1B6B2"], ["LC13-11", "#978979"], ["LC13-12", "#458A8B"],
      ],
    },
    {
      label: "LC-14, rough",
      shades: [
        ["LC14-01", "#DFDFDD"], ["LC14-02", "#9F9FA1"], ["LC14-03", "#9E9E9C"], ["LC14-04", "#CDC8C2"],
        ["LC14-05", "#818183"], ["LC14-06", "#D1C6C0"], ["LC14-07", "#B7A691"], ["LC14-08", "#BBAEA5"],
        ["LC14-09", "#AFB1A4"], ["LC14-10", "#A1A99A"], ["LC14-11", "#AAA297"], ["LC14-12", "#978D82"],
      ],
    },
    {
      label: "LC-07",
      shades: [
        ["LC07-01", "#F9FDFC"], ["LC07-02", "#E5E9E1"], ["LC07-03", "#E9EBE6"], ["LC07-04", "#D6D3C8"],
        ["LC07-05", "#E4DBCA"], ["LC07-06", "#6A6972"], ["LC07-07", "#A29175"], ["LC07-08", "#2C9E7D"],
        ["LC07-09", "#E35244"], ["LC07-10", "#D9302E"], ["LC07-11", "#D13842"], ["LC07-12", "#784039"],
      ],
    },
  ],
  "oyster": [
    {
      label: "",
      shades: [
        ["AOY-01", "#F5F6F3"], ["AOY-02", "#D2A82E"], ["AOY-03", "#F3E0B7"], ["AOY-04", "#FCE2A1"],
        ["AOY-05", "#C4B689"], ["AOY-06", "#B3CEC6"], ["AOY-07", "#7FB8CA"], ["AOY-08", "#EAB2A6"],
        ["AOY-09", "#ECE1AF"], ["AOY-10", "#E6E9E8"], ["AOY-11", "#A09D9C"], ["AOY-12", "#6D5819"],
        ["AOY-13", "#C2744A"], ["AOY-14", "#667E40"],
      ],
    },
  ],
  "pearl-burst": [
    {
      label: "",
      shades: [
        ["APB-01", "#F3F4F1"], ["APB-02", "#BE993E"], ["APB-03", "#925127"], ["APB-04", "#D8CEBD"],
        ["APB-05", "#D5CDAC"], ["APB-06", "#E8D58E"], ["APB-07", "#90713E"], ["APB-08", "#DCA69D"],
        ["APB-09", "#A65D55"], ["APB-10", "#D29CA9"], ["APB-11", "#BBC0C3"], ["APB-12", "#6B95B9"],
        ["APB-13", "#D1D4D6"], ["APB-14", "#9BA7A7"], ["APB-15", "#6E8452"],
      ],
    },
  ],
  "marmarino": [
    {
      label: "",
      shades: [
        ["AVMN-01", "#E1E3DE"], ["AVMN-02", "#E2E3DC"], ["AVMN-03", "#DAD4B7"], ["AVMN-04", "#CEC596"],
        ["AVMN-05", "#CBCFC9"], ["AVMN-06", "#D1D5D8"], ["AVMN-07", "#BBBFC3"], ["AVMN-08", "#9FA4A8"],
        ["AVMN-09", "#E7E0D4"], ["AVMN-10", "#CDBEAB"], ["AVMN-11", "#CFBDAD"], ["AVMN-12", "#CDBBAE"],
        ["AVMN-13", "#B3AAA1"], ["AVMN-14", "#B3A99A"], ["AVMN-15", "#A5958C"], ["AVMN-16", "#74655F"],
        ["AVMN-17", "#CBD5CC"], ["AVMN-18", "#636E77"], ["AVMN-19", "#DDD8B9"], ["AVMN-20", "#A6ACA2"],
        ["AVMN-21", "#A19F8C"], ["AVMN-22", "#60594F"], ["AVMN-23", "#AAAE9B"], ["AVMN-24", "#3C4144"],
        ["AVMN-25", "#ADC0C7"], ["AVMN-26", "#292927"], ["AVMN-27", "#C4977C"], ["AVMN-28", "#4B2D22"],
        ["AVMN-29", "#DEA966"], ["AVMN-30", "#82603D"], ["AVMN-31", "#DBA08B"], ["AVMN-32", "#3E372F"],
      ],
    },
  ],
  "marbre": [
    {
      label: "",
      shades: [
        ["AMB-01", "#FFFFFF"], ["AMB-02", "#B6B7B2"], ["AMB-03", "#6E6259"], ["AMB-04", "#4A5049"],
        ["AMB-05", "#F8C279"], ["AMB-06", "#DDAE71"], ["AMB-07", "#C2975E"], ["AMB-08", "#987244"],
        ["AMB-09", "#88714E"], ["AMB-10", "#FCBC57"], ["AMB-11", "#A5833A"], ["AMB-12", "#A27A48"],
        ["AMB-13", "#806143"], ["AMB-14", "#90B5EB"], ["AMB-15", "#226058"], ["AMB-16", "#162A20"],
        ["AMB-17", "#02675A"], ["AMB-18", "#DEBC5F"], ["AMB-19", "#C4A057"], ["AMB-20", "#888C5A"],
        ["AMB-21", "#7B7554"], ["AMB-22", "#B68475"], ["AMB-23", "#DF8452"], ["AMB-24", "#8A3624"],
        ["AMB-25", "#774651"],
      ],
    },
  ],
};

/** How many shades of a finish the digital card shows. */
export const shadesShown = (id: string) => (mapShades[id] ?? []).reduce((n, g) => n + g.shades.length, 0);

export const totalShadesShown = Object.keys(mapShades).reduce((n, id) => n + shadesShown(id), 0);

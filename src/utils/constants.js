// Gender Options
export const GENDER_OPTIONS = {
  MALE: { value: "MALE", label: "Male" },
  FEMALE: { value: "FEMALE", label: "Female" },
  BOTH: { value: "BOTH", label: "Male/Female" },
};

export const GENDER_OPTIONS_ARRAY = Object.values(GENDER_OPTIONS);

// Fight Style Options
export const FIGHT_STYLE_OPTIONS = {
  KATA: { value: "KATA", label: "Kata" },
  KUMITE: { value: "KUMITE", label: "Kumite" },
  BOTH: { value: "BOTH", label: "Kata/Kumite" },
};

export const FIGHT_STYLE_OPTIONS_ARRAY = Object.values(FIGHT_STYLE_OPTIONS);

const centerMultilineCellText = {
  lineHeight: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const defaultColDef = {
  wrapHeaderText: true,
  filter: "agTextColumnFilter",
  floatingFilter: true,
  autoHeaderHeight: true,
  minWidth: 80,
  width: 150,
  autoHeight: true,
  wrapText: true,
  cellStyle: centerMultilineCellText,

  // filterParams: {
  //   filterOptions: ['contains', 'startsWith', 'endsWith'],
  //   // defaultOption: 'equals',
  // },
};

export const REQUIRED_HEADERS = [
  "Registration No",
  "Name",
  "Date of Birth",
  "CNIC / B.Form No",
  "City",
  "Province",
  "Club Name",
  "Gender",
  "Weight",
  "Fight Category", // fight style per player
];

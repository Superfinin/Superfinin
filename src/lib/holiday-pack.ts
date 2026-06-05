export const HOLIDAY_PACK = {
  id: "holiday-pack",
  name: "Done-For-You Holiday Content Pack",
  tagline: "40 custom-branded holiday graphics + ready-to-post captions",
  price: 39900, // $399.00 in cents
  deliveryDays: 7,
  revisionsIncluded: 1,
  ownerEmail: "dylan.richeyre@gmail.com",
};

export type HolidayCategory = "Major" | "Business" | "Fun";

export interface Holiday {
  name: string;
  date: string;
  category: HolidayCategory;
}

export const holidays: Holiday[] = [
  // Major Holidays
  { name: "New Year's Day", date: "January 1", category: "Major" },
  { name: "Martin Luther King Jr. Day", date: "3rd Monday of January", category: "Major" },
  { name: "Valentine's Day", date: "February 14", category: "Major" },
  { name: "Presidents Day", date: "3rd Monday of February", category: "Major" },
  { name: "St. Patrick's Day", date: "March 17", category: "Major" },
  { name: "Easter Sunday", date: "Variable (Spring)", category: "Major" },
  { name: "Mother's Day", date: "2nd Sunday of May", category: "Major" },
  { name: "Memorial Day", date: "Last Monday of May", category: "Major" },
  { name: "Father's Day", date: "3rd Sunday of June", category: "Major" },
  { name: "Independence Day", date: "July 4", category: "Major" },
  { name: "Labor Day", date: "1st Monday of September", category: "Major" },
  { name: "Halloween", date: "October 31", category: "Major" },
  { name: "Veterans Day", date: "November 11", category: "Major" },
  { name: "Thanksgiving", date: "4th Thursday of November", category: "Major" },
  { name: "Hanukkah", date: "Variable (December)", category: "Major" },
  { name: "Christmas Eve", date: "December 24", category: "Major" },
  { name: "Christmas Day", date: "December 25", category: "Major" },
  { name: "New Year's Eve", date: "December 31", category: "Major" },

  // Business & Awareness
  { name: "International Women's Day", date: "March 8", category: "Business" },
  { name: "Earth Day", date: "April 22", category: "Business" },
  { name: "Administrative Professionals Day", date: "Last Wednesday of April", category: "Business" },
  { name: "Small Business Week", date: "First week of May", category: "Business" },
  { name: "Back to School Season", date: "August", category: "Business" },
  { name: "World Mental Health Day", date: "October 10", category: "Business" },
  { name: "National Boss Day", date: "October 16", category: "Business" },
  { name: "Black Friday", date: "Day after Thanksgiving", category: "Business" },
  { name: "Small Business Saturday", date: "Saturday after Thanksgiving", category: "Business" },
  { name: "Cyber Monday", date: "Monday after Thanksgiving", category: "Business" },
  { name: "Giving Tuesday", date: "Tuesday after Thanksgiving", category: "Business" },
  { name: "National Women's Small Business Month", date: "October 1", category: "Business" },

  // Fun & Viral
  { name: "Groundhog Day", date: "February 2", category: "Fun" },
  { name: "National Pizza Day", date: "February 9", category: "Fun" },
  { name: "National Random Acts of Kindness Day", date: "February 17", category: "Fun" },
  { name: "April Fools' Day", date: "April 1", category: "Fun" },
  { name: "National Pet Day", date: "April 11", category: "Fun" },
  { name: "Cinco de Mayo", date: "May 5", category: "Fun" },
  { name: "National Best Friend Day", date: "June 8", category: "Fun" },
  { name: "National Ice Cream Day", date: "3rd Sunday of July", category: "Fun" },
  { name: "National Dog Day", date: "August 26", category: "Fun" },
  { name: "National Coffee Day", date: "September 29", category: "Fun" },
];

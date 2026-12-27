import {
  anchor,
  nearby,
  records,
  total,
  money,
  debits,
  type Row,
} from "./service.ts";
export type Finding = { text: string; rows: Row[] };
export function callFinding(w: number): Finding {
  const list = nearby(w);
  return {
    text:
      list.length +
      " call" +
      (list.length === 1 ? "" : "s") +
      " within ±" +
      w +
      " minutes of the 10:10 deposit. " +
      list.map((r) => r.time + " P → Q").join(", ") +
      ".",
    rows: [anchor, ...list],
  };
}
export const ownershipQuestion = "Does Phone P own Account A?";
export const prompts = [
  "Which calls occurred within ten minutes of the ₹5 lakh credit?",
  "How was the ₹5 lakh transferred?",
  "அடுத்த நான்கு நிமிடங்களில் எவ்வளவு பணம் வெளியேறியது?",
  ownershipQuestion,
];
export function answer(q: string): Finding {
  switch (prompts.indexOf(q)) {
    case 0:
      return callFinding(10);
    case 1:
      return {
        text:
          debits
            .map((r) => money(r.value) + " from A to " + r.to + " at " + r.time)
            .join(". ") + ".",
        rows: [anchor, ...debits],
      };
    case 2:
      return {
        text: "A கணக்கிலிருந்து " + money(total(debits)) + " வெளியேறியது.",
        rows: [anchor, ...debits],
      };
    case 3:
      return {
        text: "These records do not establish who owns account A. Timing alone cannot link P to the account.",
        rows: records,
      };
    default:
      return {
        text: "This demo supports the four example questions above. Choose one to continue.",
        rows: [],
      };
  }
}

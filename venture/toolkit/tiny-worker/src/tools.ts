// The worker's one tool: look up the shop's chart of accounts (its list of bookkeeping categories).
// The model can't know which categories this shop uses, so it has to ask, and our code answers.
import type Anthropic from "@anthropic-ai/sdk";

// What the model sees. The name, description and input schema are how it decides when to use the tool.
export const lookupCategoriesTool: Anthropic.Tool = {
  name: "lookupCategories",
  description:
    "Returns the chart of accounts (the list of bookkeeping categories) of the kiryana shop whose books you keep. " +
    "Use it before you suggest a category for any bank line, so the category is one this shop really uses.",
  strict: true, // the API guarantees the input matches the schema below
  input_schema: {
    type: "object",
    properties: {
      type: {
        type: "string",
        enum: ["expense", "income", "all"],
        description: "expense for money going out, income for money coming in, all for every category.",
      },
    },
    required: ["type"],
    additionalProperties: false,
  },
};

type Kind = "expense" | "income" | "equity";
interface Category {
  code: string;
  name: string;
  kind: Kind;
  note: string;
}

// A MADE-UP shop's chart of accounts. A draft from the co-founder as domain expert:
// a qualified accountant must confirm it before any real shopkeeper relies on it.
const CHART: Category[] = [
  { code: "4000", name: "Sales - cash", kind: "income", note: "Goods sold for cash at the counter." },
  { code: "4010", name: "Sales - on credit (udhaar)", kind: "income", note: "Goods sold now, paid later. Collecting udhaar later is not new income." },
  { code: "5000", name: "Stock purchases", kind: "expense", note: "Goods bought from wholesalers and distributors to resell." },
  { code: "6000", name: "Shop rent", kind: "expense", note: "Monthly rent for the shop." },
  { code: "6010", name: "Electricity", kind: "expense", note: "The shop's electricity bill." },
  { code: "6020", name: "Staff wages", kind: "expense", note: "Pay for helpers in the shop." },
  { code: "6030", name: "Transport and delivery", kind: "expense", note: "Rickshaw, loader or fuel to bring stock or deliver orders." },
  { code: "6040", name: "Packing and shoppers", kind: "expense", note: "Plastic shoppers, paper bags and packing material." },
  { code: "6050", name: "Mobile and internet", kind: "expense", note: "The shop's phone and internet packages." },
  { code: "6060", name: "Bank charges", kind: "expense", note: "Fees the bank deducts." },
  { code: "6070", name: "Repairs and maintenance", kind: "expense", note: "Fixing the fridge, shelves, lights and so on." },
  { code: "3000", name: "Owner drawings", kind: "equity", note: "Money the owner takes out for home. Not a shop expense." },
];

// The codes an answer may use.
export const CATEGORY_CODES = CHART.map((c) => c.code);

// Our code runs this when the model asks for the tool. It returns text, because a tool result goes back to the model as text.
export function lookupCategories(input: unknown): string {
  // strict: true should guarantee the shape, but we check anyway: never trust input from a model blindly.
  const type = (input as { type?: unknown } | null)?.type;
  if (type !== "expense" && type !== "income" && type !== "all") {
    throw new Error(`lookupCategories needs type to be expense, income or all, and got ${JSON.stringify(type)}`);
  }
  const categories = type === "all" ? CHART : CHART.filter((c) => c.kind === type);
  return JSON.stringify({ shop: "Made-up Kiryana Store", currency: "PKR", categories });
}

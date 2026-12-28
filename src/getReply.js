import data from "./data.json";

export const PRODUCT_NAMES = data.products.map((product) => product.name);

// Looks for a product as a whole word, so "I want jeans" works but "jeansy" doesn't
const findProduct = (text) =>
  data.products.find((product) =>
    product.keywords.some((keyword) =>
      new RegExp(`(^|\\W)${keyword}(\\W|$)`, "i").test(text)
    )
  );

const listRanges = (product) =>
  product.budgets.map(({ min, max }) => `${min} - ${max}`).join(", ");

// Accepts one amount, such as "800", or a range, such as "500 - 1,000"
const findBudget = (product, amounts) => {
  if (amounts.length > 2) return undefined;
  const low = Math.min(...amounts);
  const high = Math.max(...amounts);
  return product.budgets.find(({ min, max }) => low >= min && high <= max);
};

// Works out the bot's messages. productName is the product the chat is about so far.
export const getReply = (text, productName) => {
  const newProduct = findProduct(text);
  if (newProduct) {
    return {
      productName: newProduct.name,
      texts: [data.askBudget.replace("{ranges}", listRanges(newProduct))],
    };
  }

  const product = data.products.find(({ name }) => name === productName);
  const amounts = (text.match(/\d[\d,]*/g) || []).map((amount) =>
    Number(amount.replaceAll(",", ""))
  );
  if (!product || amounts.length === 0) {
    return { productName, texts: [data.notUnderstood] };
  }

  const budget = findBudget(product, amounts);
  if (!budget) {
    return {
      productName,
      texts: [data.wrongBudget.replace("{ranges}", listRanges(product))],
    };
  }

  return {
    productName,
    hasSuggestions: true,
    texts: [
      data.suggestionsIntro,
      ...budget.suggestions.map(({ name, link }) => `${name}, Link: ${link}`),
    ],
  };
};

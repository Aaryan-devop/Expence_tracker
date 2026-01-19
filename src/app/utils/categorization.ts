// Smart categorization based on keywords
const categoryKeywords: Record<string, string[]> = {
  "Food & Dining": [
    "restaurant", "food", "cafe", "coffee", "starbucks", "mcdonald", "pizza", 
    "burger", "lunch", "dinner", "breakfast", "snack", "meal", "eat", "zomato", 
    "swiggy", "dominos", "kfc", "subway"
  ],
  "Transportation": [
    "uber", "lyft", "taxi", "cab", "bus", "train", "metro", "fuel", "petrol", 
    "gas", "parking", "toll", "ola", "rapido", "auto", "rickshaw", "flight", "airline"
  ],
  "Shopping": [
    "amazon", "flipkart", "mall", "shop", "store", "clothing", "clothes", "shoes", 
    "fashion", "myntra", "ajio", "purchase", "buy", "nike", "adidas", "zara", "h&m"
  ],
  "Entertainment": [
    "movie", "cinema", "netflix", "spotify", "prime", "hotstar", "youtube", 
    "game", "gaming", "concert", "event", "ticket", "theatre", "show"
  ],
  "Bills & Utilities": [
    "electricity", "water", "gas", "internet", "wifi", "phone", "mobile", 
    "recharge", "bill", "utility", "rent", "maintenance", "airtel", "jio", "vi"
  ],
  "Healthcare": [
    "doctor", "hospital", "clinic", "medicine", "pharmacy", "medical", "health", 
    "insurance", "treatment", "checkup", "apollo", "medplus", "netmeds"
  ],
  "Education": [
    "school", "college", "university", "course", "class", "tuition", "book", 
    "study", "exam", "fee", "udemy", "coursera", "education", "learning"
  ],
  "Travel": [
    "hotel", "booking", "airbnb", "vacation", "trip", "travel", "tour", 
    "makemytrip", "goibibo", "oyo", "resort"
  ],
  "Groceries": [
    "grocery", "supermarket", "vegetables", "fruits", "milk", "bigbasket", 
    "dmart", "reliance", "fresh", "blinkit", "instamart", "zepto", "dunzo"
  ]
};

export function autoCategorizeName(description: string): string {
  const lowerDesc = description.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lowerDesc.includes(keyword)) {
        return category;
      }
    }
  }
  
  return "Other";
}

export const expenseCategories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Travel",
  "Groceries",
  "Other"
];

export const paymentModes = [
  "Cash",
  "UPI",
  "Credit Card",
  "Debit Card",
  "Net Banking",
  "Other"
];

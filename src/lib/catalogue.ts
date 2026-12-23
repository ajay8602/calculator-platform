export type CalculatorCategory = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Calculator = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  tags: string[];
  status: "active" | "planned";
};

export const categories: CalculatorCategory[] = [
  { id: "finance", name: "Finance", description: "Make clearer decisions about money.", icon: "wallet" },
  { id: "math-everyday", name: "Math & Everyday", description: "Quick answers for everyday questions.", icon: "calculator" },
  { id: "health-fitness", name: "Health & Fitness", description: "Understand common health measurements.", icon: "heart-pulse" },
  { id: "education", name: "Education", description: "Work out marks, grades, and scores.", icon: "graduation-cap" },
  { id: "it-devops", name: "IT & DevOps", description: "Practical tools for technical work.", icon: "terminal" },
  { id: "business", name: "Business", description: "Understand costs, prices, and margins.", icon: "briefcase-business" },
  { id: "travel", name: "Travel", description: "Plan journeys and estimate travel costs.", icon: "plane" },
];

export const calculators: Calculator[] = [
  { id: "home-loan-emi", name: "Home Loan EMI", description: "Estimate your monthly home loan payment and total interest.", categoryId: "finance", tags: ["home loan", "house loan", "housing loan", "mortgage", "home mortgage", "house mortgage", "property loan", "property mortgage", "real estate loan", "home financing", "emi", "loan emi", "mortgage payment", "loan repayment", "monthly instalment", "monthly installment", "monthly payment", "repayment", "house", "property", "loan"], status: "active" },
  { id: "loan-affordability", name: "Loan Affordability", description: "Estimate a loan amount that fits your monthly budget.", categoryId: "finance", tags: ["loan", "budget", "afford", "borrowing"], status: "planned" },
  { id: "savings-goal", name: "Savings Goal", description: "Work out how much to save regularly to reach a target.", categoryId: "finance", tags: ["saving", "savings", "goal", "target"], status: "planned" },
  { id: "compound-interest", name: "Compound Interest", description: "See how savings or investments may grow over time.", categoryId: "finance", tags: ["interest", "investment", "growth", "sip"], status: "planned" },
  { id: "percentage-discount", name: "Percentage & Discount", description: "Calculate percentage discounts, savings, and final prices.", categoryId: "math-everyday", tags: ["percentage", "percent", "discount", "sale", "price", "markdown", "reduction", "final price", "percentage off"], status: "active" },
  { id: "bmi", name: "BMI Calculator", description: "Calculate body mass index from height and weight.", categoryId: "health-fitness", tags: ["bmi", "weight", "height", "body mass"], status: "planned" },
  { id: "grade-percentage", name: "Grade & Marks Percentage", description: "Convert marks into percentages and scores.", categoryId: "education", tags: ["marks", "grade", "percentage", "score", "exam"], status: "planned" },
  { id: "cidr-subnet", name: "CIDR & Subnet Calculator", description: "Explore network ranges, masks, and usable addresses.", categoryId: "it-devops", tags: ["cidr", "subnet", "network", "ip", "devops"], status: "planned" },
  { id: "fuel-trip-cost", name: "Fuel & Trip Cost", description: "Estimate fuel usage and the cost of a journey.", categoryId: "travel", tags: ["fuel", "trip", "travel", "distance", "petrol"], status: "planned" },
  { id: "profit-margin", name: "Profit Margin", description: "Calculate selling price, profit, and margin.", categoryId: "business", tags: ["profit", "margin", "business", "selling price"], status: "planned" },
];

export const activeCalculators = calculators.filter((item) => item.status === "active");

const scenarios = [
  {
    title: "Monthly Budget Reality",
    context:
      "You earn KES 18,000 per month. After rent, transport, food, and data, you remain with KES 2,000.",
    choices: [
      {
        text: "Save the 2,000",
        outcome: "You start building an emergency buffer.",
        insight: "Opportunity cost",
        tip: "Small consistent savings reduce financial stress.",
        score: 10
      },
      {
        text: "Spend on lifestyle",
        outcome: "You enjoy short term comfort but remain financially exposed.",
        insight: "Consumption tradeoffs",
        tip: "Unplanned spending weakens financial stability.",
        score: -5
      }
    ]
  },

  {
    title: "Inflation Hits Home",
    context:
      "Food prices increase by 20 percent, but your income remains the same. Your monthly expenses are rising.",
    choices: [
      {
        text: "Adjust your budget and cut non essentials",
        outcome: "You manage to stay within budget despite rising prices.",
        insight: "Inflation and purchasing power",
        tip: "Inflation forces smarter spending, not panic.",
        score: 8
      },
      {
        text: "Borrow money to maintain lifestyle",
        outcome: "Your short term comfort increases, but debt pressure rises.",
        insight: "Cost of borrowing during inflation",
        tip: "Borrowing to survive inflation creates long term risk.",
        score: -8
      }
    ]
  },

  {
    title: "The Loan Trap",
    context:
      "You are offered a loan of KES 10,000 with an interest rate of 10 percent per month.",
    choices: [
      {
        text: "Accept the loan immediately",
        outcome: "Your repayments grow quickly and strain your income.",
        insight: "Compound interest and debt cycles",
        tip: "High interest loans multiply financial pressure.",
        score: -10
      },
      {
        text: "Compare loan options or delay borrowing",
        outcome: "You avoid unnecessary debt and protect future income.",
        insight: "Informed financial decision making",
        tip: "Understanding loan terms saves money.",
        score: 10
      }
    ]
  }
];
---
title: What is machine learning?
description: The core idea behind machine learning, and the three main ways machines learn from data.
level: beginner
topic: ml-fundamentals
sidebar:
  order: 1
---

## Why this matters

Spam filters, product recommendations, voice assistants and fraud detection all rely on machine learning. Before learning any particular algorithm, it helps to know what problem ML solves and how it differs from ordinary programming.

## The intuition

In **traditional programming**, you write the rules:

> If the email contains "FREE MONEY" and comes from an unknown sender, mark it as spam.

That works until spammers change their wording. You end up adding rules forever.

In **machine learning**, you show the computer *examples* instead: thousands of emails already labeled "spam" or "not spam." It works out the rules itself. When spammers change tactics, you retrain on new examples rather than rewriting code.

| | Traditional programming | Machine learning |
|---|---|---|
| **Input** | Data + rules | Data + answers (examples) |
| **Output** | Answers | Rules (a *model*) |

## How it works

A machine learning **model** is a function with adjustable knobs, called **parameters**. For example, a model predicting house prices from size might be:

$$
\text{price} = w \cdot \text{size} + b
$$

Here $w$ and $b$ are the parameters. **Training** means finding the values of $w$ and $b$ that make the model's predictions as close as possible to the real prices in your data. After training, you use the model on houses it has never seen. That step is called **inference**.

### The three main kinds of learning

1. **Supervised learning.** Every example comes with the right answer (a *label*). The model learns to map inputs to labels.
   *Examples:* predicting house prices (regression), detecting spam (classification).
2. **Unsupervised learning.** There are no labels. The model finds structure on its own.
   *Examples:* grouping customers by behavior (clustering), compressing data (dimensionality reduction).
3. **Reinforcement learning.** An agent takes actions in an environment and learns from rewards and penalties.
   *Examples:* game-playing AIs, robot control.

Most real-world ML, and most of this track, is supervised learning.

## Worked example

Here's supervised learning in a few lines of Python using scikit-learn:

```python
from sklearn.linear_model import LinearRegression

# Training data: house size (sq ft) -> price ($1000s)
sizes = [[800], [1000], [1200], [1500], [1800]]
prices = [150, 180, 210, 260, 300]

model = LinearRegression()
model.fit(sizes, prices)            # training: learn w and b

print(model.predict([[1300]]))       # inference on an unseen house
print(model.coef_, model.intercept_) # the learned w and b
```

You never told the model "each square foot adds about $150." It learned that from the examples.

## Common pitfalls

- **Assuming ML is always the answer.** If you can write the rules clearly and they rarely change, ordinary code is simpler, cheaper and easier to debug.
- **Forgetting that a model only knows its data.** A model trained on suburban houses will make poor predictions for city apartments.
- **Confusing training with inference.** Training is expensive and happens occasionally; inference is cheap and happens constantly.

## Key takeaways

- ML learns rules from examples instead of having them hand-written.
- A model is a function with parameters; training means finding good parameter values.
- The three main kinds are supervised, unsupervised and reinforcement learning.

## Further reading

- [scikit-learn: Getting started](https://scikit-learn.org/stable/getting_started.html)
- [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)


---
title: "Understanding Gradient Descent in Machine Learning"
description: "Understand gradient descent from intuition and mathematics to Python implementation, optimization variants, and useful learning resources."
pubDate: "2026-07-01"
topics: ["Machine Learning", "Deep Learning", "Optimization", "AI"]
draft: false
---

Gradient descent is one of the most fundamental optimization algorithms in Machine Learning and Deep Learning. It is used to minimize a function by iteratively updating its parameters in the direction that reduces the function's value.

Whenever we train a machine learning model, we want it to make predictions as accurately as possible. However, the model initially starts with parameters that may produce inaccurate predictions.

Gradient descent helps the model improve those parameters by minimizing the loss function.

## 1. Intuition Behind Gradient Descent

Imagine standing on top of a hill in a foggy environment. Your goal is to reach the lowest point in the valley.

You cannot see the entire landscape, but you can determine the direction of the steepest downward slope at your current position.

You take a small step in that direction, check the slope again, and repeat the process until you reach a minimum.

This is the basic intuition behind gradient descent.

In Machine Learning:

- The hill represents the loss function.
- Your current position represents the model parameters.
- The slope represents the gradient.
- The step size represents the learning rate.
- The bottom of the valley represents a minimum of the loss function.

## 2. The Mathematics

Suppose we have a cost function:

$$
J(\theta)
$$

Our objective is to find the parameters $\theta$ that minimize this function.

Gradient descent updates the parameters using the following equation:

$$
\theta := \theta - \alpha \nabla_\theta J(\theta)
$$

For an individual parameter:

$$
\theta_j := \theta_j -
\alpha \frac{\partial J(\theta)}{\partial \theta_j}
$$

Where:

- $\theta$ represents the model parameters.
- $J(\theta)$ represents the cost or loss function.
- $\alpha$ represents the learning rate.
- $\nabla_\theta J(\theta)$ represents the gradient of the loss function.

The gradient tells us the direction in which the function increases most rapidly. Therefore, we subtract it to move towards a lower value.

## 3. Understanding the Learning Rate

The learning rate determines how large a step we take during each parameter update.

Choosing an appropriate learning rate is important for successful training.

### Learning rate too small

The model takes very small steps towards the minimum. Training can become unnecessarily slow.

### Learning rate too large

The model may overshoot the minimum, oscillate, or even diverge instead of converging.

### Appropriate learning rate

The model makes reasonable updates and gradually approaches a minimum.

## 4. A Simple Numerical Example

Consider the following function:

$$
J(\theta) = \theta^2
$$

Its derivative is:

$$
\frac{dJ}{d\theta} = 2\theta
$$

Using gradient descent:

$$
\theta_{new} = \theta_{old} - \alpha(2\theta_{old})
$$

Suppose:

- Initial parameter: $\theta = 4$
- Learning rate: $\alpha = 0.1$

First iteration:

$$
\theta = 4 - 0.1(2 \times 4)
$$

$$
\theta = 3.2
$$

Second iteration:

$$
\theta = 3.2 - 0.1(2 \times 3.2)
$$

$$
\theta = 2.56
$$

The parameter gradually moves towards zero, which is the minimum of this function.

## 5. Implementing Gradient Descent Using Python

Let's implement gradient descent for the same mathematical function.

```python
def gradient_descent(learning_rate=0.1, iterations=20):
    theta = 4.0

    for i in range(iterations):
        gradient = 2 * theta

        theta = theta - learning_rate * gradient

        loss = theta ** 2

        print(
            f"Iteration {i + 1}: "
            f"Theta = {theta:.4f}, "
            f"Loss = {loss:.4f}"
        )

    return theta


gradient_descent()
```

The algorithm repeatedly calculates the gradient and updates the parameter until it approaches the minimum.

## 6. Types of Gradient Descent

There are three commonly discussed variants of gradient descent.

### Batch Gradient Descent

Calculates the gradient using the entire training dataset before updating the model parameters.

**Advantages:**
- Stable gradient estimates.
- Straightforward implementation.

**Disadvantages:**
- Computationally expensive for large datasets.
- Requires processing the entire dataset for each update.

### Stochastic Gradient Descent (SGD)

Updates the model parameters using one randomly selected training example at a time.

**Advantages:**
- Frequent parameter updates.
- Useful for large datasets.

**Disadvantages:**
- Noisy updates.
- Loss may fluctuate during training.

### Mini-Batch Gradient Descent

Calculates gradients using a small batch of training examples.

It combines aspects of batch and stochastic gradient descent and is commonly used when training deep learning models.

## 7. Common Optimization Algorithms

Modern deep learning uses several optimization algorithms built around gradient-based updates.

| Algorithm | Main idea |
|---|---|
| SGD | Updates parameters using gradients |
| Momentum | Uses previous updates to accelerate learning |
| AdaGrad | Adapts learning rates for individual parameters |
| RMSprop | Uses moving averages of squared gradients |
| Adam | Combines momentum and adaptive learning rates |
| AdamW | Separates weight decay from the gradient-based update |

## 8. Useful Resources to Understand Gradient Descent

If you want to understand gradient descent beyond the mathematical definition, these resources provide different perspectives.

### Visual Explanations

**1. 3Blue1Brown – Gradient Descent**

[Watch the explanation](https://www.youtube.com/watch?v=IHZwWFHWa-w)

An excellent visual explanation of how gradient descent helps neural networks learn.

**2. StatQuest – Gradient Descent**

[Watch StatQuest](https://www.youtube.com/@statquest)

Step-by-step explanations of gradient descent, derivatives, optimization, and machine learning concepts.

**3. TensorFlow Playground**

[Explore interactively](https://playground.tensorflow.org/)

Experiment with neural networks directly in your browser and observe how training changes the decision boundary.

### Courses and Technical Articles

**4. Google Machine Learning Crash Course**

[Gradient Descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent)

A practical explanation with interactive exercises covering gradient descent and learning rates.

**5. Stanford CS231n**

[Optimization: Stochastic Gradient Descent](https://cs231n.github.io/optimization-1/)

Detailed course notes covering loss functions, gradients, optimization, and stochastic gradient descent.

**6. Dive into Deep Learning**

[Optimization Algorithms](https://d2l.ai/chapter_optimization/index.html)

A deeper mathematical and practical treatment of gradient descent, momentum, adaptive algorithms, and other optimization techniques.

**7. Sebastian Ruder**

[An Overview of Gradient Descent Optimization Algorithms](https://ruder.io/optimizing-gradient-descent/)

A detailed technical article explaining SGD, Momentum, AdaGrad, RMSprop, and Adam.

**8. MIT Introduction to Machine Learning**

[Gradient Descent Lecture Notes](https://introml.mit.edu/_static/fall24/LectureNotes/chapter_Gradient_Descent.pdf)

Academic notes covering the mathematical foundations and variants of gradient descent.

### Official Documentation

- [PyTorch Optimizers](https://docs.pytorch.org/docs/stable/optim.html)
- [TensorFlow Optimizers](https://www.tensorflow.org/api_docs/python/tf/keras/optimizers)
- [Scikit-learn SGD](https://scikit-learn.org/stable/modules/sgd.html)

## 9. What to Learn Next

After understanding gradient descent, I recommend exploring these related concepts:

1. Derivatives and partial derivatives.
2. Loss functions and cost functions.
3. Chain rule and backpropagation.
4. Stochastic Gradient Descent.
5. Momentum and adaptive optimizers.
6. Learning rate scheduling.
7. Vanishing and exploding gradients.

## Conclusion

Gradient descent is a fundamental building block of modern Machine Learning. Understanding how gradients update model parameters provides a foundation for understanding how neural networks learn.

Rather than memorizing the update equation, try implementing it, experimenting with different learning rates, and observing how the loss changes during training.

That practical understanding will make more advanced optimization techniques much easier to learn.


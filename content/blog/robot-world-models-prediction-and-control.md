---
title: "A robot world model must predict the consequences of actions"
date: "2026-08-22"
description: "PlaNet and the original Dreamer show how learned dynamics support control, and why plausible predictions alone leave the important question unanswered."
author: "Zappd"
draft: false
---

Two predicted videos show a block moving across a table. Both look plausible. In one, the block moves because a robot pushed it. In the other, it moves despite the robot stopping short. The visual quality can be similar while the usefulness for choosing an action differs completely.

A learned world model becomes useful for control when it represents consequences that help an agent choose behavior. Plausibility is only part of that requirement. The prediction must respond meaningfully to the actions under consideration.

Historical work on PlaNet and Dreamer provides a clear way to examine this. These projects studied control with learned latent dynamics. Their contribution concerns how predictions enter action selection, rather than a claim that a generated scene constitutes a complete physical understanding.

## Predicting in a compact state

The [PlaNet paper, first submitted in 2018 and revised in 2019](https://arxiv.org/abs/1811.04551), describes learning dynamics from images and planning in a latent space. Its model combines deterministic and stochastic transitions. Instead of searching directly over complete future images, the agent can reason through a compact internal representation.

The distinction is practical. An image contains many details that need not determine a task's reward. A useful internal representation can concentrate on relationships relevant to future behavior. Whether it succeeds depends on what the learned representation preserves.

Imagine a hypothetical pushing task with a distracting screen in the background. Predicting the screen perfectly would improve visual reconstruction without necessarily helping the push. Losing the small gap between gripper and block could have the opposite effect. It might barely change a picture while destroying the information needed to choose contact.

This is why a prediction metric needs a purpose. An average error over many pixels can conceal an error in the small region that determines the physical outcome. Control demands a connection between what is predicted and what the task requires.

## Using imagined outcomes to learn behavior

The [original Dreamer paper, submitted in 2019 and revised in 2020](https://arxiv.org/abs/1912.01603), describes learning behavior through trajectories imagined in a learned latent state space. It propagates gradients of predicted values through those trajectories. This differs from merely showing a model-generated future to a human viewer.

The predictions influence which behavior the agent learns. Errors therefore have consequences beyond a poor reconstruction. If an imagined action appears to earn reward for the wrong reason, training can favor it. The policy and the learned dynamics need to be assessed together.

These historical results came from the visual control tasks reported in the papers. They should not be read as evidence that a particular current robot can perform an arbitrary manipulation task. Their lasting value is the explicit relationship among model learning, predicted outcomes and behavior optimization.

For robotics readers, that relationship is more informative than the term world model on its own. A system might predict images for perception research, estimate future rewards for planning or support policy learning. Those uses require different evidence even if they share some architecture.

## The controller asks unusual questions

A model trained on recorded experience sees the actions that produced that experience. A planner can ask what happens under another action. As the search becomes more ambitious, it can request predictions in parts of the action space where the model has little relevant evidence.

Consider an imagined model trained mostly on gentle pushes. A planner might discover that a very abrupt movement receives an attractive predicted outcome. That prediction is a reason to investigate the model's support for the action. It is not physical evidence that the abrupt movement works.

The issue is especially sharp because optimization selects appealing predictions. Random prediction errors might average out in a passive evaluation. A controller searching for high predicted reward has a reason to choose the errors that look beneficial. This is an interpretation of the model-control relationship, not a reported result for the illustrative pushing task.

A useful evaluation would compare predicted and observed consequences for the actions the controller actually selects. It would also separate short predictions from longer rollouts. A model can appear accurate at the first step while accumulating an error that changes the eventual decision.

## Test the decision that depends on the prediction

Suppose two candidate pushes look similar initially but differ in whether the block reaches the target. The important comparison is whether the model helps choose the better action under the tested conditions. A visually appealing rollout that reverses that choice fails at the relevant job.

This suggests preserving action candidates, model predictions and actual outcomes together. When the policy fails, the record can reveal whether the model predicted the wrong consequence or whether the decision rule selected poorly despite a useful prediction. Those are different opportunities for improvement.

The [simulation article](/blog/simulation-and-the-reality-gap) examines explicit physical modeling assumptions. Learned dynamics introduces a related but distinct question about which relationships experience has taught the model. More data helps only insofar as it informs the predictions the controller needs.

The next world model demonstration worth examining should expose that decision. Show alternatives, their predicted outcomes and what occurred after execution. The most informative achievement is a better choice supported by an accurate action consequence, even when the internal prediction never becomes a beautiful video.

## Sources

- [Hafner et al., PlaNet, Learning Latent Dynamics for Planning from Pixels, 2018/2019](https://arxiv.org/abs/1811.04551)
- [Hafner et al., original Dreamer, Dream to Control, 2019/2020](https://arxiv.org/abs/1912.01603)

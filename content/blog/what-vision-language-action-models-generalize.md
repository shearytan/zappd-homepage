---
title: "What vision-language-action models actually generalize"
date: "2026-05-11"
description: "RT-2 and the original OpenVLA show why robot generalization needs a more precise vocabulary than understanding the world."
author: "Zappd"
draft: false
---

A robot picking up the object described as an extinct animal is an arresting demonstration. It suggests that knowledge learned through language and images can influence a physical action. It does not tell us whether the same robot could handle that object in a different room, with a different gripper, under a different camera.

Those are separate questions. Vision-language-action models become more interesting when we distinguish them, because their contribution is specific enough to examine rather than merely admire.

Two historical research projects make useful reference points. RT-2 appeared in 2023. OpenVLA appeared in 2024. This article discusses their original approaches and reported evaluations, rather than treating either as a description of the best available model today.

## Why actions entered the model

The [RT-2 project](https://robotics-transformer2.github.io/) describes co-fine-tuning vision-language models on robot trajectories and web vision-language tasks. Robot actions were expressed as tokens so that the training procedure could use a common output format. At execution time, those tokens were decoded into actions in a closed control loop.

That representation connected two kinds of training material that would otherwise look quite different. A visual question answering example teaches a relationship between an image and a response. A robot trajectory associates an observation and instruction with a movement. Sharing a model creates a way for semantic knowledge to influence action selection.

The researchers reported evaluations involving unseen objects, symbols and instructions, including commands that required rudimentary semantic reasoning. The interesting result is that some knowledge beyond the robot demonstrations affected behavior. It should not be expanded into a claim that language training supplies every missing physical skill.

Knowing which object resembles a hammer and controlling contact with that object are distinguishable abilities. A model can improve at the first without becoming dependable at the second.

## OpenVLA made another part inspectable

The [original OpenVLA project page](https://openvla.github.io/) describes a seven billion parameter model trained on 970,000 robot trajectories. Its architecture combines visual encoders with a language model that predicts tokenized actions. The project released code and model checkpoints, allowing other researchers to examine and adapt the approach.

Its page separates direct evaluations on WidowX and Google robots from examples on a Franka robot that used fine-tuned policies. That distinction matters. Performance after adaptation answers a different question from performance without additional target setup training.

The reported generalization categories include visual changes, changed object positions, physical changes to objects and semantic variations. Those categories give a reader a better starting point than the single word "generalist." Each describes something that varied during evaluation. None alone establishes performance across every unfamiliar robot and environment.

For a builder, the useful next question is whether the intended application resembles the conditions actually tested. The model's parameter count cannot answer that question.

## Generalization has several independent axes

Imagine an evaluation in which a robot places a familiar block into a tray. Changing the background tests one kind of variation. Moving the block tests another. Replacing it with a transparent container introduces a different perception problem. Replacing the arm changes the action interpretation and physical response.

This is an illustrative experiment design, not a result from either paper. Its purpose is to show why an aggregate success rate can conceal the distinction a reader cares about. A model could handle new backgrounds while remaining sensitive to object position. It could recognize a new object while failing to grasp its geometry.

We should therefore ask what the training data already contained, what changed at evaluation time, and what additional data or calibration the researchers supplied. "Unseen" needs a noun after it. An unseen instruction is different from an unseen embodiment.

The same discipline applies to demonstrations. A video provides evidence that a particular attempt succeeded under the shown conditions. Without the denominator and trial protocol, it cannot establish how often the behavior succeeds or how broadly it transfers.

## The surrounding system remains part of the result

A policy's output must acquire physical meaning somewhere. The system needs an action convention, an interpretation of scale and a path to the robot controller. Camera observations must match the preprocessing expected by the policy. These are interface requirements implied by connecting observations and actions, rather than optional presentation details.

Suppose two setups interpret the same numerical action differently. One treats it as a small displacement and another as a target position. Identical model outputs no longer describe identical experiments. A comparison that ignores the action interpretation risks crediting or blaming the wrong component.

This is why accessible research releases are valuable beyond the headline result. They let builders inspect assumptions and distinguish a model problem from an integration problem. The useful promise is a starting point that can be tested and adapted, with the remaining work visible.

When reading the next VLA announcement, begin with the evaluation conditions. Identify the robot, camera arrangement, adaptation data and success definition. Then look for separate results for the variations your task will encounter. That reading takes longer than watching a clip, but it tells you which part of the achievement might transfer to your own experiment.

## Sources

- [RT-2 project and research summary, 2023](https://robotics-transformer2.github.io/)
- [OpenVLA project, original model and evaluation categories, 2024](https://openvla.github.io/)

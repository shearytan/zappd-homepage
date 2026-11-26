---
title: "Choose your first robot by narrowing its task"
date: "2026-06-10"
description: "A bounded sorting experiment gives beginners a clearer path than starting with an open-ended helper robot."
author: "Zappd"
draft: false
---

"I want to build a robot that helps at home" is a good reason to become interested in robotics. It is a difficult first specification. The home contains unfamiliar objects, changing arrangements and people who do not behave like carefully placed fixtures.

A more useful first project keeps the motivation and narrows the experiment. Instead of asking a robot to tidy a room, ask it to move one kind of lightweight object between defined areas on a tabletop. The smaller task creates something you can observe, explain and improve.

Narrowing the task is an engineering decision. It determines which uncertainties the project will confront first and which can wait until there is evidence that the basic system works.

## Write the success condition before choosing hardware

Consider a hypothetical tabletop sorter. It receives one foam block at a time in a marked area. Its job is to place that block in a designated tray. The objects and dimensions would need to be chosen within the actual hardware's documented limits.

A candidate experimental success condition might be nine completed placements in ten attempts, each within thirty seconds, without human repositioning after the attempt begins. These are illustrative targets, not established benchmarks or assurances that a particular kit can achieve them.

The details do useful work. "One at a time" removes the need to select an object from a pile. A marked area bounds the starting position. Prohibiting human repositioning prevents an intervention from being silently counted as autonomous success.

Also define what ends an attempt. A dropped object, a timeout and a requested human intervention should remain visible in the record. Otherwise, it becomes easy to remember the successful motions while forgetting how much assistance made them possible.

## Make the environment part of the design

A fixed background or an organized object presentation can feel like making the task artificially easy. It is a way to isolate the question being tested. If the immediate goal is learning how perception connects to action, a cluttered background adds a second problem before the first is understood.

The [2017 domain randomization study by Tobin and colleagues](https://arxiv.org/html/1703.06907v1) investigated transferring visual localization across simulated and real imagery. Its careful treatment of visual conditions illustrates why appearance variation deserves an explicit experiment. It should not enter a beginner project as an invisible change between attempts.

For the sorter, record the camera position and object presentation. Keep them fixed initially. Once the basic task works, change one relevant condition and see whether the outcome changes.

This does not prove reliability outside the experiment. It gives the next question a clear starting point. If performance deteriorates when the block moves toward one edge of the marked area, that observation is more useful than a broad impression that the robot sometimes works.

## Separate seeing, reaching and completing

Suppose the robot fails to place a block in the tray. The failure could begin with an incorrect location estimate, an unreachable target, poor acquisition or unsuccessful release. Calling all of those outcomes a learning problem makes improvement unnecessarily vague.

Break the attempt into observable stages. Did the system identify the intended block? Did it approach the intended location? Did it acquire the block? Did the block end inside the tray after release?

These stages are an editorial suggestion for measurement, not a required software architecture. A beginner can record them in a simple trial log. The point is to preserve enough information to distinguish causes.

The [official ROS 2 action documentation](https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/interfaces/About-Actions.rst) offers a useful software concept here. An ongoing task has a goal, feedback and an eventual result. Even without using ROS, a builder can adopt the idea that starting an activity and completing it deserve different observations.

## Buy for the bounded experiment

Only after defining the task does a hardware comparison become specific. The required work area, object geometry and observation arrangement give the comparison a purpose. A striking demonstration of a different task is less informative than documentation relevant to this one.

Look for accessible setup information and a way to inspect what the system actually measures and commands. Confirm the component configuration and the conditions attached to performance claims. This article does not recommend a particular current product or offer a purchasing shortlist.

It is also worth deciding what you want to learn. If the goal is perception and task coordination, beginning with a documented mechanism can reduce the number of mechanical uncertainties. If the goal is mechanism design, a manually operated test could teach more than adding autonomous perception immediately.

Both are robotics work. The choice should follow the question you want the experiment to answer, rather than the number of technologies a project can fit into its description.

## Expand after the failure is explainable

After repeated bounded trials, add one difficulty that matters to your original motivation. Perhaps the object appears in more positions. Perhaps a second object type arrives. Perhaps the tray moves. Keep the earlier trial conditions so that you can compare the result.

If the robot succeeds only under the original conditions, you have learned something specific about its limits. If it succeeds under the new condition, document that evidence without generalizing beyond it. A ten trial demonstration is a useful small experiment, not proof of unattended household performance.

The first project should leave you with more than a video of movement. It should leave a task definition, a record of attempts and a reason for the next change. That is how an ambitious idea becomes a sequence of questions a builder can actually answer.

## Sources

- [Tobin et al., Domain Randomization, 2017](https://arxiv.org/html/1703.06907v1)
- [ROS 2 actions, official documentation source](https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/interfaces/About-Actions.rst)

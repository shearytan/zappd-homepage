---
title: "Why imitation learning needs more than the next action"
date: "2026-10-30"
description: "ACT predicts action sequences rather than isolated commands. Its temporal design changes how demonstrations should be collected and understood."
author: "Zappd"
draft: false
---

A person pauses before inserting a part. The pause looks unremarkable in a video. In a demonstration dataset, it becomes part of the behavior a robot is asked to learn. Was the person checking alignment, waiting for contact or simply hesitating?

Learning a manipulation skill means learning a temporal pattern as well as a set of positions. The same motion can have a different meaning before contact, during insertion and after completion. Looking at individual frames obscures those relationships.

Action Chunking with Transformers, or ACT, offers a useful historical example of designing around time. Introduced with the ALOHA system in 2023, it predicts a sequence of actions rather than only the next action. The idea deserves attention independently of later large language or vision-language-action models.

## Why predict a chunk

The [ALOHA project page](https://tonyzhaozh.github.io/aloha/) describes imitation learning from teleoperated demonstrations and identifies compounding policy error as a challenge. Small deviations can take the robot into conditions different from those represented in the demonstrations. Action chunking reduces the effective decision horizon by grouping future actions.

A hypothetical insertion illustrates the attraction. Approaching, aligning and beginning insertion are related movements. A model that predicts their short sequence can represent that relationship in one output. It need not treat every command as an unrelated decision made from a single observation.

This does not make the robot immune to unexpected contact. A predicted sequence describes what the policy expects to do. Whether it remains useful depends on what happens during execution and how the system incorporates new observations. The temporal design needs to be understood at that level.

An action chunk is consequently more than a storage convenience. Its duration determines how much future behavior the model commits to describing. That makes chunk length an experimental choice about the task's timing, rather than a universally desirable number to maximize.

## Chunks need not eliminate feedback

The [original ACT paper](https://arxiv.org/html/2304.13705v1) describes temporal ensembling. The policy can predict chunks at successive timesteps, with overlapping predictions contributing to the action selected for the present timestep. This distinguishes predicting a sequence from executing every prediction without reconsideration.

The distinction matters when explaining a demonstration. A viewer might assume that a robot which generates many future actions must run blindly until the chunk ends. Overlapping predictions offer another arrangement. The model can use fresh observations while still representing behavior across a longer interval.

For an imagined disturbance, suppose the object shifts after approach begins. A new observation can lead to a revised prediction. How the system combines that revision with earlier predictions influences the response. The result should be inspected over time, not inferred solely from the chunk size.

Temporal ensembling also makes timing part of data interpretation. The observation associated with a prediction and the physical moment when its command takes effect need to correspond. A sequence of correctly ordered files can still describe the wrong interaction if those associations are offset.

## Demonstrations contain decisions and accidents

ACT's paper models variation in human demonstrations using a conditional variational autoencoder. That design acknowledges that demonstrations need not prescribe one identical sequence for every apparent situation. Different examples can contain different ways of completing the task.

For a builder, the implication is to inspect why demonstrations differ. A meaningful alternate approach and an accidental teleoperation delay are both visible variation, but they offer different learning value. Collecting more examples without examining that distinction can expand the dataset without clarifying the skill.

Consider a hypothetical two-handed task in which one hand holds a container while the other opens it. The stabilizing hand might wait because contact has not been established, or because the operator is adjusting their grip on the input device. Those pauses should not automatically receive the same interpretation.

A useful collection review would watch synchronized observations and commands around transitions. Check what happened immediately before the first contact and before release. These moments reveal whether the demonstration contains a recoverable physical decision or an unexplained interruption in the recording process.

## Completion is a temporal event

A model can imitate a convincing middle portion while mishandling the end. Suppose a part enters its slot, but the gripper withdraws too early. A frame showing the part aligned near the slot would overstate what the learned behavior accomplished.

This suggests evaluating complete attempts with particular attention to transitions. Record whether acquisition was followed by stable transport, whether insertion completed and whether release left the object in the intended state. The useful evidence is the relationship between actions and resulting physical changes.

The original ALOHA results belong to its reported tasks and setup. They do not establish that the same demonstration quantity or policy configuration will work on another robot. The project remains valuable because the method and examples let a reader inspect how temporal structure entered the learning problem.

For the next dataset collection session, review several full demonstrations before increasing the count. Locate pauses, changes of direction and task completion. Decide which variations represent skills worth learning. A cleaner account of what happened over time can be more informative than another folder of nearly identical frames.

## Sources

- [Zhao et al., ALOHA and ACT project, RSS 2023](https://tonyzhaozh.github.io/aloha/)
- [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware, 2023, full paper](https://arxiv.org/html/2304.13705v1)

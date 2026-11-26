---
title: "The missing abstraction layer in robotics"
date: "2026-04-05"
description: "Easier robot creation needs interfaces that preserve engineering assumptions, not merely interfaces that accept ordinary language."
author: "Zappd"
draft: false
---

A builder asks for an arm that sorts small objects on a desk. The sentence is easy to understand. It leaves almost everything necessary to judge the design unresolved. How heavy are the objects? Where can they appear? What counts as a successful placement? How long should the arm operate before someone intervenes?

An interface can accept that sentence without answering any of those questions. This is the distinction that matters when we talk about making robotics easier. Lowering the effort required to issue a request is useful. Lowering the effort required to develop a coherent, inspectable physical system is a much larger ambition.

Robotics needs better ways to carry intent through engineering decisions. Natural language could become one entrance to that process. The quality of the process depends on what survives after the conversation ends.

## Existing abstractions already do real work

Robotics has no shortage of useful interfaces. The [official ROS 2 interface guide](https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/Interfaces-Topics-Services-Actions.rst) distinguishes continuous streams on topics, short request and response services, and longer actions with feedback. These conventions let components communicate without exposing every internal implementation detail.

That is a substantial reduction in complexity. A perception component does not need to know how another component organizes its source files. It needs an agreed message and an interpretation of that message. Yet the existence of a message does not establish that the attached camera measures the right thing or that the mechanism can complete a requested movement.

CAD offers another example. [CadQuery's description of its API layers](https://cadquery.readthedocs.io/en/latest/primer.html) shows how a fluent modeling interface sits above lower level geometry and OpenCascade operations. A builder can describe a sequence of part operations without manipulating every boundary representation entity directly.

These tools already abstract difficult work. The unfinished opportunity lies partly between them. A changed bracket dimension can affect assembly clearance, camera placement and the robot's usable workspace. An interface that simplifies one task still leaves someone responsible for those connections.

## A plausible model can hide an unresolved decision

Consider a hypothetical desktop sorter. Its generated design includes an arm, camera and two trays. Every component looks recognizable. The model renders cleanly. None of that tells us whether the camera can see an object while the gripper approaches it.

The issue is a relationship. Moving the camera might improve visibility while introducing a cable routing problem. Moving the tray might reduce the required reach while making the loading area awkward. The useful output is therefore more than a collection of shapes. It includes the reasons for their arrangement and the conditions under which that arrangement is expected to work.

A better tool could retain the assumption that objects arrive in a fixed tray, connect that assumption to the camera view, and identify which conclusions need revisiting if the tray moves. This is a proposed design direction, not a claim that an existing product automatically performs that reasoning.

It also explains why a single spectacular generation is a weak test. Ask for a revision. Change the object size or the available desk area. Does the system preserve the important relationships, or does the builder have to reconstruct them manually?

## Confidence should attach to evidence

There are different kinds of statements inside a robot design. A hole diameter might come directly from a component drawing. A clearance might be a provisional design choice. A maximum operating load might require analysis and physical testing that have not happened.

An accessible interface should make those differences easier to see. If every output arrives with the same confident tone, beginners receive less help precisely where they need more. They cannot easily tell which decisions are documented and which remain guesses.

For the hypothetical sorter, an inspectable output might say that the motor mounting pattern follows a named component drawing, the camera position is provisional, and contact performance remains untested. That is a more useful handoff than a broad claim that the robot is ready to build.

This does not require exposing every equation at every step. It requires preserving a route to the evidence. A beginner should be able to ask why a choice was made. An experienced builder should be able to replace that choice without losing the rest of the design's logic.

## Measure revisions, not the first prompt

A useful evaluation of a robotics creation tool is a sequence of increasingly specific changes. Start with the desktop sorter. Replace one object with a heavier object. Restrict the available footprint. Substitute a component that can actually be sourced locally. Then examine which assumptions and checks the tool revisits.

The relevant questions are concrete. Does the changed part still mate with its neighbors? Which dimensions changed? Which tests remain valid? Can another person reproduce the result using the recorded component versions?

These are editorial criteria for evaluating a tool, not a published benchmark. They focus attention on the work a builder must otherwise perform after generation. A shorter initial conversation matters less if every subsequent revision requires recovering lost intent.

Zappd's long-term vision includes making this kind of physical creation more accessible through AI-assisted design. It is early in development. Builders interested in that direction can [join the early waitlist](/#top). The engineering challenge worth pursuing is an interface that helps people understand and revise a design as their idea becomes more specific.

## Sources

- [ROS 2 interface roles, official documentation source](https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/Interfaces-Topics-Services-Actions.rst)
- [CadQuery concepts and API layers](https://cadquery.readthedocs.io/en/latest/primer.html)

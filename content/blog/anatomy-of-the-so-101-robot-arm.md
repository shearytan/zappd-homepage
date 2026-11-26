---
title: "Anatomy of the SO-101 open robot arm"
date: "2026-08-27"
description: "The SO-101 shows how CAD, a bill of materials, teleoperation and calibration combine into a usable research platform."
author: "Zappd"
draft: false
---

The photograph of a small robot arm hides most of the work that makes it usable. Printed links establish its shape. Motors make the joints move. A controller connects it to software. A calibration procedure gives the numbers a repeatable physical meaning.

The SO-101 is a useful project to examine because these pieces are documented in public. Its value as a learning platform comes partly from being able to inspect how they connect. This is an anatomy of that system, rather than a build guide or a promise about its performance.

The distinction matters for a first robot. Owning the same visible parts as a demonstration does not reproduce the demonstration's complete setup.

## Start with the revision

The [official SO-ARM100 repository](https://github.com/TheRobotStudio/SO-ARM100) contains documentation for SO-100 and SO-101. It describes SO-101 as a subsequent design with wiring and assembly changes and updated leader arm motors. The repository includes STEP and STL directories and a bill of materials.

This is a reason to record the revision before sourcing parts. Closely related robot names do not establish that every printed component, motor choice and instruction can be mixed. A builder needs the files and documentation for the intended configuration.

The bill of materials also deserves to be read as a component record rather than a permanent price guarantee. Supplier availability, shipping and the exact kit contents can change. A quoted total without those details tells a reader little about what they will actually receive.

For this article, the documented structure is the important point. Editable or exchange CAD files, printable geometry and purchasing references play different roles. Each reduces a different obstacle between a design and a physical unit.

## Leader and follower have different jobs

A leader arm gives a person a physical interface for commanding a follower arm. The follower performs the intended interaction. Similar external geometry can make the relationship intuitive, but the two arms have different mechanical requirements.

The [LeRobot SO-101 documentation](https://huggingface.co/docs/lerobot/so101) specifies six STS3215 motors with 1/345 gearing for the follower. It describes the leader as using differently geared motors so that it supports its own weight while remaining easier to move. Those details belong to the documented setup and should be checked against the version being assembled.

The broader engineering lesson is that a human input device and a working manipulator need not optimize for the same behavior. A follower needs to carry out commands under its task load. A leader needs to give a person a manageable way to demonstrate movements.

That separation makes teleoperation relevant to data collection. A person can provide an example of the task while software records observations and actions. The resulting record still depends on the camera arrangement, calibration and task conditions.

## Calibration connects numbers to motion

The official guide explains calibration as a way to align the position values of leader and follower when they occupy the same physical pose. This makes calibration part of the meaning of the data, rather than an administrative step after assembly. [LeRobot's calibration section](https://huggingface.co/docs/lerobot/so101#calibrate) documents that relationship.

Consider a hypothetical dataset in which a recorded joint value corresponds to one pose on the collection robot and another pose on a second unit. Replaying or learning from those values now carries an ambiguity. A model cannot resolve a disagreement in what the measurement means simply by receiving more examples with the same inconsistency.

Calibration does not, by itself, make two physical units identical. It addresses a defined part of their correspondence. Different cameras, altered parts or a changed workspace can still affect an experiment.

This gives a builder a useful diagnostic order. Before attributing a failure to learning, inspect whether the observations and actions refer to the intended physical quantities. A functioning data pipeline must precede a meaningful policy comparison.

## The camera belongs in the anatomy

A robot arm article can spend pages on motors and still omit the sensor arrangement. For a policy using images, that omission leaves out part of the system being studied. The camera determines which parts of the task are visible and how they appear.

Imagine an object disappearing behind the gripper during approach. That is a property of the observation setup as well as the object and motion. A different camera position changes the evidence available to the policy. Comparing the two setups without recording that difference obscures the experiment.

The same reasoning applies to the work surface and object starting area. A bounded tabletop demonstration has conditions that make its result interpretable. Those conditions should travel with the dataset and evaluation record.

## Accessibility includes the handoff

The SO-101's public documentation lets a builder inspect more than the finished shape. The combination of design files, component references and software procedures creates a path into the project. It also reveals the work that remains after obtaining the hardware.

For a first experiment, preserve a setup record with the robot revision, actual motor configuration, camera placement and calibration identity. Add the task definition and the physical changes made since the reference setup. This is a proposed practical record, not an additional official assembly requirement.

When the experiment fails, that record helps locate the difference. When it succeeds, it gives another builder a starting point for comparison. The most accessible robot is partly the one whose behavior can be investigated after the first exciting movement.

## Sources

- [TheRobotStudio SO-ARM100 repository, SO-101 documentation and files](https://github.com/TheRobotStudio/SO-ARM100)
- [LeRobot SO-101 assembly and calibration documentation](https://huggingface.co/docs/lerobot/so101)

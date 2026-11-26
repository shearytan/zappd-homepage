---
title: "A robot can reach a point and still struggle to move there"
date: "2026-09-03"
description: "Inverse kinematics finds poses. Singularities explain why a reachable pose can leave little useful freedom for the next movement."
author: "Zappd"
draft: false
---

A robot arm extends until its links nearly form a straight line. The tool reaches the mark on the table. Then a small requested movement produces a surprisingly large change at the joints. The target was reachable, but reaching it left the robot in an awkward configuration.

This is one reason a workspace diagram can mislead a new builder. A shaded region usually answers a geometric question about possible positions. A task also needs a tool orientation, an approach and a continuation after contact. The useful working region depends on those demands.

Inverse kinematics and singularities give us a language for investigating the difference. They turn an apparently inconsistent failure into a question about the relationship between joint motion and tool motion.

## Finding a pose

Forward kinematics starts with joint values and calculates the tool pose. Inverse kinematics starts with the requested pose and searches for joint values. Depending on the mechanism and target, there can be several answers or none. The numerical method explained in [Modern Robotics, section 6.2](https://modernrobotics.northwestern.edu/nu-gm-book-resource/6-2-numerical-inverse-kinematics-part-1-of-2/) repeatedly updates an initial guess using the pose error and a Jacobian.

An initial guess therefore participates in the result. A failed numerical search does not establish that no geometric solution exists. Equally, a returned solution does not establish that the physical robot can travel there under all its operating constraints. Those are different questions to investigate.

Consider a hypothetical planar arm with two rotating joints. For some tool positions, the elbow can bend on either side of the line connecting base and tool. Both configurations place the endpoint at the same position. Their surrounding occupied space differs. One elbow arrangement might clear a fixture while the other intersects it.

Choosing between them requires more than endpoint error. The choice affects the motion that comes next and the room available around the rest of the arm. An inverse kinematics result is a candidate configuration for the task, rather than a complete movement instruction.

## What disappears at a singularity

The Jacobian relates joint velocities to instantaneous tool velocity. At a singular configuration its rank drops relative to the maximum available for that mechanism. Some instantaneous movement directions disappear. [Lynch and Park's singularity explanation](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/) illustrates this with straightened planar arms.

The word instantaneous matters. A straight arm can bend and subsequently move its endpoint inward. That does not mean it can produce every desired endpoint velocity at the exactly straight configuration. The local relationship between joint velocity and tool velocity has changed.

Near such a configuration, requesting movement in a poorly available direction can demand large joint velocities. A mathematical solution with no velocity bound can look acceptable while a real controller cannot follow it. Slowing the tool or changing the posture addresses a different problem from improving position accuracy.

This also explains why adding a tiny offset to the destination can sometimes change behavior dramatically. The offset can move the requested configuration away from a difficult local geometry. It is evidence about the configuration, not proof that the original coordinate was corrupted.

## Orientation spends freedom too

Imagine holding a pen over a sheet. Placing the pen tip at a point leaves several orientations available. Requiring the pen to stay vertical removes options. Requiring a particular rotation around its own axis removes another option if that rotation matters to the task.

A robot selected for positional reach might therefore struggle once the tool direction is specified. A useful task description distinguishes orientation requirements that matter from those that merely reproduce a convenient demonstration pose. Unnecessary restrictions can discard configurations that would perform the actual work.

For an imagined dispensing task, the nozzle direction might be essential while rotation around the nozzle is irrelevant. Allowing that rotation gives the solver more possibilities. For a keyed insertion, the corresponding rotation could be essential. Relaxing it would change the task rather than solve it.

This is a practical way to interpret degrees of freedom. They are resources for satisfying simultaneous requirements. Their value depends on which movements the work demands, rather than on a simple ranking of arms by joint count.

## Inspect a sequence, not a destination

A useful investigation would trace the intended approach and departure as well as the final pose. Record joint values and distances to joint limits along that sequence. Look for sudden changes between nearby tool targets, then inspect whether the solver changed between distinct solutions.

These are proposed diagnostic observations, not universal acceptance thresholds. The correct bounds depend on the mechanism and controller. A sequence that looks smooth in tool coordinates can still contain difficult joint behavior, which is why watching only the gripper misses part of the explanation.

The [payload discussion](/blog/robot-arm-payload-starts-at-the-shoulder) examines how posture changes gravitational demand. Kinematics adds another reason posture matters. Even before calculating loads, the chosen configuration determines which nearby motions are available and how joint movement produces them.

The next time an arm reaches a target but hesitates during the approach, preserve the entire joint sequence. Try another valid starting posture in the model and compare the solutions. A reachable destination is useful evidence. A continuous, constrained route through useful configurations is much closer to what the task actually needs.

## Sources

- [Modern Robotics, numerical inverse kinematics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/6-2-numerical-inverse-kinematics-part-1-of-2/)
- [Modern Robotics, singularities](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/)

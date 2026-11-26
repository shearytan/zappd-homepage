---
title: "Why robot arm payload starts at the shoulder"
date: "2026-09-23"
description: "A simple torque example explains why reach, distal mass and operating conditions matter more than a single motor torque number."
author: "Zappd"
draft: false
---

A small gripper can hold an object securely while the arm behind it struggles to lift it. The grip answers one question about the payload. The joints must answer another question about supporting the object, the gripper and the links connecting them.

For a typical serial arm lifting against gravity, the shoulder can carry the consequences of mass distributed much farther along the mechanism. A payload number therefore needs a pose and operating conditions to become meaningful.

A short calculation makes the issue visible. It is an illustrative statics example with invented dimensions and masses. It is not an actuator selection procedure, a validated arm design or an assurance that a mechanism can operate safely.

## Distance changes the required torque

For a downward gravitational force acting at a horizontal distance from a joint axis, the torque magnitude is force multiplied by that perpendicular distance. With mass m, gravitational acceleration g and horizontal distance r, the contribution is m × g × r.

Assume an object has mass 0.20 kilograms and its center of mass is 0.30 meters horizontally from the shoulder. Using g = 9.81 meters per second squared, its gravitational torque contribution is 0.20 × 9.81 × 0.30, or approximately 0.59 newton meters.

Now assume the gripper has mass 0.15 kilograms, with its center of mass 0.25 meters from the same axis. Its contribution is approximately 0.37 newton meters. Finally, assume one equivalent link mass of 0.25 kilograms acts 0.15 meters away. That adds approximately 0.37 newton meters.

Under these simplified assumptions, the total is about 1.32 newton meters. The object contributed less than half. Adding only the payload's contribution would miss most of the gravitational torque in this example.

For a general articulated robot, the geometry is more complex. [Modern Robotics' statics explanation](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/) derives the relationship between an end effector wrench and joint forces or torques through the transpose of the Jacobian. The simple lever calculation here illustrates one restricted case, not the full model.

## The pose belongs beside the payload

The calculation uses horizontal distances. If the arm folds inward, those distances change. If the load moves nearer to an axis, its gravitational contribution about that axis changes. The same object can therefore demand different joint torques at different poses.

This is why a video showing an object held close to the base does not establish performance at maximum extension. The object has not changed, but its leverage has. A useful payload claim needs the configuration and conditions under which it was measured.

The shoulder is also not guaranteed to be the limiting joint in every arm. Axis orientation, transmission design and the task can make another component decisive. The title describes a common way to begin reasoning about a gravity loaded serial arm, rather than a universal ranking of its joints.

The lesson for a builder is to draw the load path before comparing actuator specifications. Include the gripper and downstream structure. Their masses participate in the task even when a product description calls only the object the payload.

## Stall torque is a different measurement

A tempting next step is to find a servo whose advertised torque exceeds 1.32 newton meters and call the example solved. That would attach too much meaning to the calculation and too little meaning to the specification.

The [ROBOTIS XM430-W350 documentation](https://emanual.robotis.com/docs/en/dxl/x/xm430-w350/) explicitly distinguishes stall torque from continuous output and expected real world performance. It describes stall torque as a maximum momentary output and points readers toward performance measurements for a more representative comparison.

Those distinctions matter because holding a load for a period and briefly resisting a load are different operating conditions. The manufacturer's thermal and electrical limits also remain relevant. A stall number is not an invitation to operate indefinitely at that torque.

The illustrative total omitted acceleration, friction, transmission losses and other structural effects. It cannot supply a continuous operating limit or a sufficient design margin. Those require a more complete model, appropriate component documentation and physical validation of the actual system.

## Moving mass can be more useful than adding torque

The example suggests several possible design investigations. Bringing the work closer reduces the assumed lever arm. Reducing gripper mass reduces a load carried by upstream joints. Changing actuator placement can change where mass enters the structure.

Each option has consequences. A lighter gripper might lose useful functionality. A shorter reach might exclude the intended work area. Moving actuation away from a joint introduces a transmission whose behavior must be understood.

The calculation does not choose among them. It explains why they deserve consideration before treating a stronger motor as the only answer. It also helps a builder ask a more useful question about a proposed design change. Which torque contributions decrease, and what new requirements appear elsewhere?

For the next payload demonstration you examine, look for the object's center of mass, the arm pose and the duration of the task. Ask whether the gripper mass is included and whether the claimed performance concerns holding or moving. Those details make the number interpretable. Without them, two payload claims can look comparable while describing very different experiments.

## Sources

- [Lynch and Park, Modern Robotics, statics of open chains](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/)
- [ROBOTIS XM430-W350 specifications and stall torque caveat](https://emanual.robotis.com/docs/en/dxl/x/xm430-w350/)

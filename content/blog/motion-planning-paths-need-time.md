---
title: "A collision-free path still needs a clock"
date: "2026-04-15"
description: "Motion planning and time parameterization solve different problems. Their handoff matters when a robot must carry an object around obstacles."
author: "Zappd"
draft: false
---

Draw a curve around a box and you have described somewhere a robot might go. You have not described how quickly it should move, how it should enter a corner or whether its elbow clears the box while the gripper follows that curve.

A motion planning display can compress those separate questions into one convincing animation. Understanding the intermediate results makes the display more useful. It also helps explain why changing a speed setting can affect behavior without changing the intended destination.

The distinction begins with a path. A path describes a sequence of configurations. A trajectory associates motion with time. The robot ultimately needs commands that can be executed over time, even when the first stage of planning concentrates on geometry.

## The obstacle is larger than the tool sees

Picture a hypothetical arm transferring a small tray around a fixture. The tool can pass the fixture while a forearm link collides with it. After picking up the tray, the occupied space changes again. The geometry of the carried object belongs in the planning problem.

[MoveIt's motion planning documentation](https://moveit.picknik.ai/main/doc/concepts/motion_planning.html) describes collision checks that include self-collisions and attached objects. It also supports constraints on positions, orientations and joints. These capabilities make the planning request more specific than an instruction to move the tool between two coordinates.

The practical question is what the planner was actually told. If the scene contains the fixture but omits the tray, a collision-free result answers the wrong geometric question. If the tray must remain level but no relevant orientation constraint is supplied, a mathematically valid route can still violate the work requirement.

That is a useful place to start debugging. Inspect the represented bodies and constraints before adjusting a search algorithm. A better search cannot avoid an obstacle that the problem description omitted.

## Adding time changes the requirements

Suppose a geometric route bends sharply around the fixture. The route might be traversable slowly. Requesting a very short duration could require joint speeds or accelerations beyond the configured limits. The endpoint and obstacle geometry have not changed, but the requested movement has.

MoveIt describes a pipeline in which adapters can turn kinematic paths into time-parameterized trajectories. Its [time parameterization guide](https://moveit.picknik.ai/main/doc/examples/time_parameterization/time_parameterization_tutorial.html) explains velocity and acceleration limits and runtime scaling. The guide distinguishes this processing from the initial kinematic planning work.

A speed factor consequently needs interpretation. Reducing a configured maximum is not the same operation as proving the hardware can perform a movement under a particular load. Limits supplied to the software remain assumptions about the robot. They must correspond to the actual setup for the resulting timing to have the intended meaning.

For the tray example, the object also creates a task constraint. Even a trajectory within joint limits could move the contents in an unwanted way. Joint feasibility and successful transport should be observed separately. That separation helps identify whether to change timing, tool orientation or the transport arrangement.

## Processing can alter the route

It is tempting to imagine time parameterization as writing timestamps beside an untouched list of positions. Some methods do more. MoveIt's guide explains that Time-Optimal Trajectory Generation fits path segments and resamples them. The resulting waypoints can deviate within a tolerance, so additional collision checking can be necessary.

This is especially relevant near a narrow passage. A small geometric change that looks unimportant on screen can consume much of the available clearance. Checking the initial path alone would leave the later representation unexamined.

The general engineering lesson is to identify which artifact each check covers. Collision checking before processing supports a claim about that input. If later processing changes positions, the evidence must cover the changed positions too. Keeping both artifacts makes an unexpected result easier to investigate.

The same documentation discusses jerk-limited smoothing as a subsequent operation. Jerk describes change in acceleration. A position plot alone conceals this part of the motion. Two trajectories can visit similar positions and still demand different changes in motion over time.

## What to preserve when a movement fails

For a hypothetical transfer trial, keep the starting joint state, scene geometry, attached-object representation and goal constraints. Keep the geometric route and final timed trajectory as separate records. Associate the robot limits and processing configuration with that attempt.

This sounds like extra paperwork until two runs disagree. Then the records let a builder ask a specific question. Did the planner find a different route? Did a constraint change? Did the same path receive different timing? Those explanations point to different changes.

Also compare the commanded trajectory with observed movement. Planning provides a desired result. Tracking tells us how the execution followed it. A collision-free command does not explain a large execution deviation, and a tracking error should not automatically be blamed on the path search.

A useful motion display would let a reader inspect the whole arm, the attached object and a timing plot together. The curve alone is an incomplete explanation. The next meaningful improvement might be an updated object model or a slower transition at one section, even when the route around the fixture already looks correct.

## Sources

- [MoveIt Rolling, motion planning concepts](https://moveit.picknik.ai/main/doc/concepts/motion_planning.html)
- [MoveIt Rolling, time parameterization](https://moveit.picknik.ai/main/doc/examples/time_parameterization/time_parameterization_tutorial.html)

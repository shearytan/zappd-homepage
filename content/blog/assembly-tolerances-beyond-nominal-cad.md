---
title: "Why matching CAD dimensions do not guarantee an assembly"
date: "2026-07-29"
description: "Nominal dimensions hide the variation that determines fit. A simple tolerance stack explains why parts can each be acceptable and still bind together."
author: "Zappd"
draft: false
---

The shaft and hole have the same nominal diameter in CAD. Their modeled faces align perfectly. On the workbench, the shaft refuses to enter the hole. The drawing specified a shared number but left out the range of physical outcomes.

Manufactured dimensions vary. A functional assembly needs a deliberate relationship between those variations. A rotating joint, a locating pin and a removable cover can all require different relationships even when their CAD models initially look similar.

Tolerances turn that relationship into something that can be checked. They also reveal why making every dimension tighter is an expensive and sometimes irrelevant response. The first task is to identify which variation changes the function.

## Nominal size is a reference

Imagine a purely illustrative shaft allowed between 9.95 and 10.00 millimeters and a hole allowed between 10.05 and 10.10 millimeters. The smallest diametral gap is 0.05 millimeters. The largest is 0.15 millimeters. Those values follow from subtracting the extreme shaft and hole sizes.

These invented ranges explain arithmetic, not a suitable fit for a real component. Surface condition, geometry and the intended movement would still need attention. The example's useful lesson is that the assembly has a range even when each drawing has one prominent nominal value.

Prusa's [modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) warns that zero-clearance modeled parts are unlikely to fit as intended and that no single tolerance value works universally. Process and material affect the result. A clearance copied from another printer setup is therefore a starting hypothesis rather than a demonstrated dimension for yours.

The practical question becomes whether the entire permitted range produces the intended behavior. If the largest gap allows too much movement and the smallest gap binds, changing the nominal dimension alone might not resolve the spread.

## Several acceptable parts can create one bad stack

Suppose an imagined mechanism contains a spacer between two mounting faces. The available distance and spacer length each have their own variation. The assembled gap depends on their difference. A small change in both dimensions can combine at the least favorable extremes.

For simple aligned dimensions, worst-case stack analysis adds the relevant extreme deviations according to the geometry. It asks whether the assembly can still function when permitted variations align unfavorably. That is different from assuming every part will land near its nominal size.

An average-looking sample can therefore hide an assembly problem. The first prototype might fit because its particular dimensions happened to complement each other. Replacing one acceptable part can expose the missing allowance. A successful one-off assembly does not establish interchangeability.

This suggests measuring the assembled relationship as well as individual dimensions. If binding depends on a gap between faces, preserve that gap measurement. It provides a direct connection between the drawing and the behavior the builder is trying to explain.

## Bearings make the tradeoff concrete

SKF's [Bearing Installation and Maintenance Guide](https://cdn.skfmediahub.skf.com/api/public/0901d1968024f02a/pdf_preview_medium/0901d1968024f02a_pdf_preview_medium.pdf) explains that shaft and housing fits depend on factors including loading, temperature, bearing clearance and the surrounding parts. Fit selection addresses support and relative movement of the rings, rather than merely whether assembly is possible.

This is a reason to resist one universal instruction such as make every bearing seat tight. The intended operating relationship matters. Tightness that helps retain one component can create another problem if the fit changes the bearing's working condition.

The guide is a reference, not a design manual for a new robot. Its useful contribution here is the list of physical considerations that a nominal hole diameter conceals. A real bearing seat needs the component's applicable requirements and an appropriate manufacturing and inspection plan.

A builder who has only tested whether the bearing can be pushed into place has tested assembly effort. They have not necessarily tested alignment, operating clearance or the resulting motion. Those observations deserve to remain distinct.

## Tolerance belongs to a function

Consider a hypothetical removable sensor cover. Its outer width might have little effect on the measurement. Its locating face could strongly affect sensor orientation. Giving both dimensions identical precision spends effort without explaining which one preserves the function.

A useful drawing review starts with how the part is located and constrained during assembly. Identify the surfaces that establish position, then trace which dimensions influence the required relationship. That reasoning gives the tolerance a purpose that another builder can understand.

It also exposes when geometry needs to change. An adjustable mount might accommodate variation more effectively than a very tight fixed arrangement. A lead-in can make insertion easier while leaving the final locating relationship unchanged. These are design options to investigate, not guaranteed remedies for every fit problem.

Before revising a stubborn assembly, measure the mating parts and the assembled relationship. Compare them with the permitted ranges and the intended motion. Then change the dimension or process that controls the failure. A useful tolerance is a statement about how parts must work together, with enough information to decide whether a replacement belongs in that assembly.

## Sources

- [Prusa, modeling guidance and tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)
- [SKF, Bearing Installation and Maintenance Guide, shaft and housing fits](https://cdn.skfmediahub.skf.com/api/public/0901d1968024f02a/pdf_preview_medium/0901d1968024f02a_pdf_preview_medium.pdf)

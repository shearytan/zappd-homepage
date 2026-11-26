---
title: "Open-source robotics needs more than a code license"
date: "2026-08-11"
description: "LeRobot and OpenVLA illustrate why code, model weights, data and hardware need separate provenance records."
author: "Zappd"
draft: false
---

You find a robot learning repository with a permissive license. The code downloads, the example runs and a model checkpoint is available. Can you now describe the whole system as permissively licensed and reproducible?

There are several artifacts hidden inside that sentence. The training software, downloaded weights, training data and physical robot can each have different terms and different requirements for reproduction. A license attached to one artifact does not explain every other artifact in the experiment.

This matters even before anyone considers distributing a product. A builder deciding what to reuse needs to know what was released, which version was inspected and which parts of the reported result can actually be reconstructed.

## Two releases, different boundaries

The [LeRobot v0.4.0 license file](https://raw.githubusercontent.com/huggingface/lerobot/v0.4.0/LICENSE) contains the Apache License 2.0. This is a version specific observation about that software release. It does not establish the terms of every dataset or model that a user can load through the library.

The [OpenVLA repository](https://github.com/openvla/openvla#pretrained-vlas) makes an explicit distinction. Its code is MIT licensed, while the pretrained models discussed in the README inherit restrictions associated with their underlying Llama 2 base models. The repository's own explanation prevents a reader from treating its code license as a complete description of model use.

These examples are evidence about particular artifacts. They are not a general legal opinion about a planned use. The practical editorial rule is to identify the artifact before attaching a license description to it. "The code is MIT licensed" is more precise than calling every part of the resulting robot MIT licensed.

A model card, dataset record and hardware release can therefore be relevant alongside a software LICENSE file. Each answers a question the others might leave unresolved.

## Downloadable is different from reproducible

Access to an artifact lets someone inspect or run it. Reproducing an experimental result requires enough information to recreate the conditions that produced the result. That includes choices that are easy to omit because they seem ordinary to the original researchers.

Imagine two builders using the same checkpoint with different camera positions. One succeeds and the other fails. Without a record of the observation setup, they cannot immediately tell whether they are testing the same system. A physical arrangement can be as consequential to the comparison as a software dependency.

Now change the action scaling or calibration. The numerical output might be identical while the physical movement differs. A repository can be useful and carefully maintained while still requiring additional setup knowledge for a faithful comparison.

This is an argument for richer records, not a dismissal of open releases. Releasing code and weights gives other builders something substantial to inspect. The next step is making the dependencies of a result visible enough that another person can explain a disagreement.

## Record provenance by artifact

A small provenance record can do useful work without becoming a bureaucratic exercise. For each artifact, record its source, version or revision, applicable license reference and role in the experiment. If a checkpoint was adapted, preserve the identity of both the starting checkpoint and the adapted output.

For data, distinguish the dataset used for training from the examples used for evaluation. For hardware, distinguish the design revision from the physical unit actually assembled. A substituted camera or changed transmission is part of the experimental setup even when the substitution seems harmless.

This proposed record also gives uncertainty a place to live. If a dataset's terms have not been checked, say so. If a hardware part lacks an editable design file, record what is available rather than silently calling the whole release complete.

The point is traceability. A future collaborator should be able to answer which file supplied a capability or introduced a restriction without reconstructing the entire development history through chat messages.

## Reuse has several meanings

A builder might want to inspect an algorithm, reproduce a benchmark, adapt a policy or manufacture a modified mechanism. Those goals require different artifacts. A release sufficient for the first goal can remain incomplete for the last.

This is why binary labels often disappoint. Calling a project open tells a reader less than naming the available code, weights, data documentation and design files. The more precise description also gives maintainers credit for what they actually released without implying that they released everything.

Version references matter for the same reason. A statement about LeRobot v0.4.0 should remain attached to that version. A description of OpenVLA's original checkpoints should name those checkpoints. The reader can then revisit the relevant terms if the project evolves.

## What to publish beside the result

For an accessible robotics experiment, publish a concise environment and artifact manifest beside the reported outcome. Include the hardware revision, calibration context and evaluation conditions as well as software versions. Record departures from the reference setup.

Report unsuccessful attempts under the same protocol. If only the best video survives, another builder cannot compare their repeated trials with the original evidence. A clear denominator and failure definition make a result more useful than an unqualified claim of reproducibility.

Open robotics becomes easier to build upon when the next person can locate both the permission boundary and the experimental boundary. The first tells them what the release says about reuse. The second tells them what they would need to compare the result. Neither boundary fits inside a single badge at the top of a repository.

## Sources

- [LeRobot v0.4.0 LICENSE](https://raw.githubusercontent.com/huggingface/lerobot/v0.4.0/LICENSE)
- [OpenVLA repository, model licensing notes](https://github.com/openvla/openvla#pretrained-vlas)

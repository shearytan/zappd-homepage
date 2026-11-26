export const robotParts = [
  { id: "base", label: "Base assembly", description: "The weighted foundation that supports the arm and its rotating base joint." },
  { id: "shoulder", label: "Shoulder joint", description: "The first rotary joint lifts and lowers the upper link." },
  { id: "upper-link", label: "Upper link", description: "The main arm segment connects the shoulder to the elbow." },
  { id: "elbow", label: "Elbow joint", description: "The elbow joint changes the reach of the arm." },
  { id: "forearm", label: "Forearm link", description: "The second arm segment carries the wrist and gripper." },
  { id: "wrist", label: "Wrist joint", description: "The wrist joint angles the tool at the end of the arm." },
  { id: "gripper", label: "Gripper", description: "Two simple fingers represent the arm's end effector." },
] as const;

export type RobotPartId = (typeof robotParts)[number]["id"];

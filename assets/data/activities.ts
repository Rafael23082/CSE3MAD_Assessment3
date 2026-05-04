export type Activity = {
  titleKey: string;
  descriptionKey: string;
  imagePath: any;
  equipments: {
    toolNameKey: string;
    toolDescriptionKey: string;
    imagePath: any;
  }[];
  instructionsKey: string;
  actionNameKey: string;
};

export const activities: Record<string, Activity> = {
  "Reaction Board Challenge": {
    titleKey: "reactionActivity.title",
    descriptionKey: "reactionActivity.description",
    imagePath: require("../images/speed_8252022_layout_07.jpg"),

    equipments: [
      {
        toolNameKey: "reactionActivity.equipments.0.toolName",
        toolDescriptionKey: "reactionActivity.equipments.0.toolDescription",
        imagePath: require("../images/rm373batch7-18a.jpg"),
      },
    ],

    instructionsKey: "reactionActivity.instructions",
    actionNameKey: "reactionActivity.actionName",
  },

  "Breathing Pace Trainer": {
    titleKey: "breathingActivity.title",
    descriptionKey: "breathingActivity.description",
    imagePath: require("../images/rm373batch7-18a.jpg"),

    equipments: [
      {
        toolNameKey: "breathingActivity.equipments.0.toolName",
        toolDescriptionKey: "breathingActivity.equipments.0.toolDescription",
        imagePath: require("../images/rm373batch7-18a.jpg"),
      },
    ],

    instructionsKey: "breathingActivity.instructions",
    actionNameKey: "breathingActivity.actionName",
  },
};
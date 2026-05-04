import { ActivityContext } from "@/assets/context/activityContext";
import { Activity } from "@/assets/data/activities";
import ActivityGroup from "@/components/activityGroup";
import EquipmentCard from "@/components/equipmentCard";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

type Props = {
  activity: Activity;
  activityName: string;
};

export default function ActivityDetailsContents({ activity }: Props) {
  const theme = useColorScheme();
  const isDark = theme == "dark";
  const colors = isDark ? darkTheme : lightTheme;
  const styles = createStyles(colors);

  const { t } = useTranslation();

  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error("ActivityContext must be used inside ActivityProvider");
  }

  const { key } = context;

  if (!key) return null;

  const equipments = activity.equipments;

  return (
    <View>
      <Text style={styles.welcomeMessage}>
        {t(activity.titleKey)}
      </Text>

      <ActivityGroup
        activityKey={key}
        activityName="placeholder"
        description="placeholder"
        imagePath={activity.imagePath}
        onlyImage={true}
      />

      <Text style={styles.sectionHeader}>
        {t("activityDetails.overview")}
      </Text>

      <Text style={styles.body}>
        {t(activity.descriptionKey)}
      </Text>

      <Text style={styles.sectionHeader}>
        {t("activityDetails.equipmentsNeeded")}
      </Text>

      <View style={styles.equipmentContainer}>
        {equipments.map((equipment, index) => (
          <EquipmentCard
              key={index}
              toolName={t(equipment.toolNameKey)}
              description={t(equipment.toolDescriptionKey)}
              imagePath={equipment.imagePath}
          />
        ))}
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => {
    const styles = StyleSheet.create({
        outerContainer: {
          display: "flex",
          flexDirection: "column",
          flex: 1,
          backgroundColor: colors.backgroundColor,
        },
        container: {
          padding: 24,
          flexGrow: 1
        },
        welcomeMessage: {
          fontFamily: "PoppinsBold",
          fontSize: 22,
          color: colors.primary,
          marginBottom: 24
        },
        sectionHeader: {
            fontFamily: "PoppinsRegular",
            fontSize: 20,
            color: colors.secondary,
            marginTop: 24
        },
        body: {
            fontFamily: "InterRegular",
            color: colors.secondary
        },
        equipmentContainer: {
            marginBottom: 32,
        }
    });
    return styles;
}
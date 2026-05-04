import ActivityGroup from "@/components/activityGroup";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ActivitiesScreen() {
  const theme = useColorScheme();
  const isDark = theme === "dark";
  const colors = isDark ? darkTheme : lightTheme;
  const styles = createStyles(colors);

  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.outerContainer} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.container}>
        
        <Text style={styles.welcomeMessage}>
          {t("activities.title")}
        </Text>

        <ActivityGroup
          activityKey="Reaction Board Challenge"
          activityName={t("reactionActivity.title")}
          description={t("reactionActivity.description")}
          imagePath={require("@/assets/images/speed_8252022_layout_07.jpg")}
          onlyImage={false}
        />

        <ActivityGroup
          activityKey="Breathing Pace Trainer"
          activityName={t("breathingActivity.title")}
          description={t("breathingActivity.description")}
          imagePath={require("@/assets/images/rm373batch7-18a.jpg")}
          onlyImage={false}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  return StyleSheet.create({
    outerContainer: {
      flex: 1,
      backgroundColor: colors.backgroundColor,
    },
    container: {
      padding: 24,
      flexGrow: 1,
    },
    welcomeMessage: {
      fontFamily: "PoppinsBold",
      fontSize: 22,
      color: colors.primary,
      marginBottom: 16,
    },
  });
};
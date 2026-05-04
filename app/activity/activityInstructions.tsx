import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import InstructionGroup from "@/components/InstructionGroup";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ActivityStartInstructionsScreen(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const context = useContext(ActivityContext);
    const {t} = useTranslation();

    if (!context) {
    throw new Error("ActivityContext must be used inside ActivityProvider");
    }

    const { key, setActivityKey } = context;
    const activity = activities[key as ActivityName]
    const instructions = t(activity.instructionsKey, { returnObjects: true }) as string[];

    return(
      <SafeAreaView style={styles.outerContainer} edges={["top"]}>
          <ScrollView contentContainerStyle={styles.container}>
              <Text style={styles.head}>{t(activity.titleKey)}</Text>
              <Text style={styles.sectionHeader}>Instructions</Text>
              {instructions.map((instruction, index) => (
                <InstructionGroup 
                  text={instruction} 
                  videoPath={require("../../assets/images/25481.jpg")} 
                  key={index} 
                  number={index+1} 
                />
              ))}
        </ScrollView>
      </SafeAreaView>
    )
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
        head: {
          fontFamily: "PoppinsBold",
          fontSize: 22,
          color: colors.primary,
          marginBottom: 24
        },
        sectionHeader: {
            fontFamily: "PoppinsRegular",
            fontSize: 20,
            color: colors.secondary,
        }
    });
    return styles;
}
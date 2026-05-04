import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import ActivityDetailsContents from "@/components/activityDetailsContents";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { ScrollView, StyleSheet, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ActivityStartDetailsScreen(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const context = useContext(ActivityContext);

    if (!context) {
    throw new Error("ActivityContext must be used inside ActivityProvider");
    }

    const { key, setActivityKey } = context;
    const activity = activities[key as ActivityName]

    return(
        <SafeAreaView style={styles.outerContainer} edges={["top"]}>
          <ScrollView contentContainerStyle={styles.container}>
            <ActivityDetailsContents activity={activity} activityName={key as ActivityName} />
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
        }
    });
    return styles;
}
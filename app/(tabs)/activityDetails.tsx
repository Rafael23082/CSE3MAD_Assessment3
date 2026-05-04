import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import ActivityDetailsContents from "@/components/activityDetailsContents";
import Button from "@/components/button";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { activities } from "@/assets/data/activities";

export default function ActivityDetailsScreen(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const router = useRouter();
    const context = useContext(ActivityContext);
    const {t} = useTranslation();

    if (!context) {
    throw new Error("ActivityContext must be used inside ActivityProvider");
    }

    const { key, setActivityKey } = context;
    const activity = activities[key as ActivityName];

    return(
        <SafeAreaView style={styles.outerContainer} edges={["top"]}>
            <ScrollView contentContainerStyle={styles.container}>
                <ActivityDetailsContents activity={activity} activityName={key as ActivityName} />
                <Button 
                    text={t("buttons.begin")}
                    action={()=>{
                        router.push("/activity");
                    }} 
                    marginVertical={false} 
                />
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